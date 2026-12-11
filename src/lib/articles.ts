import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../config';

export type Article = CollectionEntry<'articulos'>;

export const urlOf = (a: Article): string => {
  const { type, seo, brand } = a.data;
  return type === 'marca' ? `/marcas/${brand}/${seo.slug}/` : `/${CATEGORIES[type].path}/${seo.slug}/`;
};

export async function allArticles(): Promise<Article[]> {
  const list = await getCollection('articulos');
  return list.sort((a, b) => a.data.seo.slug.localeCompare(b.data.seo.slug, 'es', { numeric: true }));
}

export const byType = (list: Article[], t: Article['data']['type']) => list.filter((a) => a.data.type === t);

export const brands = (list: Article[]) => {
  const m = new Map<string, { slug: string; name: string; items: Article[] }>();
  for (const a of byType(list, 'marca')) {
    const e = m.get(a.data.brand!) ?? { slug: a.data.brand!, name: a.data.brand_name!, items: [] };
    e.items.push(a);
    m.set(a.data.brand!, e);
  }
  return [...m.values()];
};

/** Resuelve slugs de `related` a artículos no-marca. */
export const resolveRelated = (list: Article[], slugs: string[]) =>
  slugs.map((s) => list.find((a) => a.data.type !== 'marca' && a.data.seo.slug === s)).filter(Boolean) as Article[];

export const amazonUrl = (domain: string, tag: string, q: string) =>
  `https://${domain}/s?k=${encodeURIComponent(q)}${tag ? `&tag=${encodeURIComponent(tag)}` : ''}`;

// ── Enlazado interno automático: artículos afines por vocabulario compartido (ponderado por rareza) ──
const STOP = new Set('de del la las los el un una unos unas y o a en con por para que como cual cuales cuando donde se su sus al lo es son no si mas muy sin sobre entre desde hasta este esta estos estas guia guias causas causa sintomas sintoma solucion soluciones coche coches codigo codigos averia averias testigo testigos tablero mantenimiento significado diagnostico reparar arreglar tu tus mi nuestro'.split(' '));
const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const tokens = (a: Article) => {
  const words = norm(`${a.data.name} ${a.data.name} ${a.data.seo.slug.replace(/-/g, ' ')} ${a.data.seo.meta_description}`).match(/[a-z0-9]{4,}/g) ?? [];
  return new Set(words.filter((w) => !STOP.has(w) && !/^p\d{4}$/.test(w) && !/^[pbcu]\d{4}$/.test(w)));
};
let cache: { toks: Map<string, Set<string>>; idf: Map<string, number>; rev: Map<string, Set<string>> } | null = null;
const build = (all: Article[]) => {
  if (cache) return cache;
  const toks = new Map<string, Set<string>>();
  const df = new Map<string, number>();
  for (const a of all) { const t = tokens(a); toks.set(a.id, t); for (const w of t) df.set(w, (df.get(w) ?? 0) + 1); }
  const idf = new Map<string, number>();
  for (const [w, n] of df) idf.set(w, Math.log(1 + all.length / n));
  // Grafo manual: quién enlaza a quién mediante `related` (señal editorial fuerte).
  const bySlug = new Map(all.map((a) => [a.data.seo.slug, a.id]));
  const rev = new Map<string, Set<string>>();
  const link = (x: string, y: string) => { (rev.get(x) ?? rev.set(x, new Set()).get(x)!).add(y); };
  for (const a of all) for (const r of a.data.related ?? []) { const t = bySlug.get(r); if (t) { link(t, a.id); link(a.id, t); } }
  return (cache = { toks, idf, rev });
};
/** Artículos más afines a `article` (distintos de `exclude`), mezclando tipos; solo indexables. */
export const similarArticles = (all: Article[], article: Article, exclude: Set<string>, n = 6): Article[] => {
  const { toks, idf, rev } = build(all);
  const linked = rev.get(article.id) ?? new Set<string>();
  const mine = toks.get(article.id)!;
  const ok = (a: Article) => !!a.data.reviewed_by || !(a.data.needs_review);
  const scored = all
    .filter((a) => a.id !== article.id && !exclude.has(a.id) && a.data.type !== 'marca' && ok(a))
    .map((a) => {
      let s = 0;
      let shared = 0;
      for (const w of toks.get(a.id)!) if (mine.has(w)) { s += idf.get(w) ?? 0; shared++; }
      if (a.data.type === article.data.type) s *= 1.25;
      s = shared >= 2 ? s : s * 0.5;
      if (linked.has(a.id)) s += 6;
      return { a, s };
    })
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s || x.a.data.seo.slug.localeCompare(y.a.data.seo.slug));
  const top = scored[0]?.s ?? 0;
  const out: Article[] = [];
  const perType = new Map<string, number>();
  for (const { a, s } of scored) {
    if (s < top * 0.45) break;
    const c = perType.get(a.data.type) ?? 0;
    if (c >= 3) continue; // mezcla de tipos: máximo 3 por tipo
    perType.set(a.data.type, c + 1);
    out.push(a);
    if (out.length >= n) break;
  }
  return out;
};
/** Anterior y siguiente del mismo tipo (cadena de rastreo estable). */
export const neighbours = (all: Article[], article: Article) => {
  const same = all.filter((a) => a.data.type === article.data.type && (!!a.data.reviewed_by || !a.data.needs_review));
  const i = same.findIndex((a) => a.id === article.id);
  return { prev: i > 0 ? same[i - 1] : null, next: i >= 0 && i < same.length - 1 ? same[i + 1] : null };
};
