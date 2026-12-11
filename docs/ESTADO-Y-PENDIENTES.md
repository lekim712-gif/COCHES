# Estado del proyecto y pendientes

_Actualizado: 13 de octubre de 2026._

## Publicada
**https://obdcodigos.com publicada el 13/10/2026** en Hostinger (subida manual inicial; después, despliegue automático). Auditoría del mismo día: 35 URLs rastreadas, 32 indexables, sitemap con 32 URLs, redirecciones, 404, cabeceras de seguridad, compresión (brotli), caché y `og:image` correctos. Único hallazgo, menor: `http://www…` tarda 2 saltos en llegar al dominio final (lo fuerza Hostinger antes que nuestro `.htaccess`).
Pendiente de medir: velocidad (PageSpeed Insights; los datos de campo tardan semanas en existir).

## Automatización de contenido (preparada, pendiente de la clave de la API)
Ver `docs/AUTOMATIZACION.md`. Falta el secreto `ANTHROPIC_API_KEY` en GitHub y una primera ejecución manual de una sola ficha para verificar el flujo con la API real (todo lo demás está probado en modo simulado, no la llamada real).

## Despliegue automático (activo desde el 13/10/2026)
Cada cambio subido a la rama `claude/happy-lovelace-3ojo5t` ejecuta `.github/workflows/deploy-hostinger.yml`: construye con `npm run build:prod` (usando el secreto `DOTENV`) y sube `dist/` por FTP a `public_html`. Primer despliegue real verificado: 55 s de subida y `.htaccess` nuevo activo (comprobación: `/.ftp-deploy-sync-state.json` devuelve 403). Secretos en GitHub: `DOTENV`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`.
Las fichas nuevas se publican con `noindex` hasta que se marcan como revisadas.

## Hecho
- **Web completa en local** (Astro estático): portada, índices, 10 fichas de códigos, 4 testigos, 2 guías, 5 fichas por marca, páginas legales, metodología, 404, robots.txt, sitemap y `ads.txt`.
- **Contenido** en JSON con el esquema `seo / content_html / featured_image_prompt / schema_faq`, validado en cada build (`npm run validate`).
- **Imágenes:** 21 ilustraciones generadas con IA enlazadas, y generador propio gratuito para las fichas nuevas (`npm run image`).
- **SEO técnico:** canonical, Open Graph, datos estructurados (Organization, WebSite, Article, BreadcrumbList, FAQPage), sitemap con `lastmod` real, 0 enlaces internos rotos.
- **Cumplimiento:** Consent Mode v2 por defecto denegado, aviso legal, privacidad y cookies con datos del titular, transparencia sobre el uso de IA.
- **Monetización preparada y apagada:** bloques AdSense y enlaces Amazon se activan con variables de entorno.
- **Control de lanzamiento:** `npm run build:prod` falla si falta algo obligatorio.

## Pendiente (en este orden)
1. **Search Console:** añadir `obdcodigos.com` como propiedad de dominio (verificación con registro TXT en la zona DNS de Hostinger) y enviar `sitemap-index.xml`. Solicitar indexación de la portada y de 3-5 fichas.
2. **Bing Webmaster Tools:** importar el sitio desde Search Console. Activar IndexNow cuando estén las automatizaciones.
3. **Correo `contacto@obdcodigos.com`:** reclamar el email gratuito de Hostinger y crear exactamente esa cuenta.
4. **Automatizaciones:** generar fichas desde `content-plan/backlog.json` con la API de Claude y el esquema JSON (cada una pasa por `validate-content.mjs`), imagen con el generador propio, publicación escalonada (5-10 por semana), revisión de Carlos con `npm run reviewed`.
5. **Medir velocidad** en PageSpeed Insights (móvil) y revisar Search Console a la semana.
6. **AdSense:** solicitarlo con 20-30 fichas indexadas y algo de tráfico. Después rellenar `PUBLIC_ADSENSE_CLIENT` y los slots, y configurar el mensaje de consentimiento (Privacidad y mensajes).
7. **Amazon Afiliados (amazon.es):** solicitarlo con la web en línea; rellenar `PUBLIC_AMAZON_TAG`.

## Estrategia de indexación (decidida el 13/10/2026: «opción B»)
- **Las fichas sin revisar SÍ se indexan**, mostrando «elaborada con IA, pendiente de revisión técnica» y sin nombre de revisor. «Revisada por Carlos Peláez» solo aparece en las que él ha revisado de verdad.
- **Excepción:** los testigos de seguridad (ABS, frenos, airbag, dirección asistida; `requieren_revision_humana` en el backlog) llevan `noindex` y quedan fuera del sitemap hasta que los revise una persona.
- **Ritmo:** 3 fichas lunes y jueves (6 por semana). Punto de control: con 40 fichas sin revisar la generación se pausa.
- **Control semanal en Search Console:** si la mayoría de las fichas sale como «Rastreada, sin indexar» o «Descubierta, sin indexar», pausar y mejorar la plantilla antes de añadir más.
- **Escalar solo las familias que reciben impresiones.** Fichas por marca solo con particularidades reales y a mano.
- Para volver al modo estricto: `PUBLIC_INDEX_UNREVIEWED=0` en el secreto `DOTENV` de GitHub.
- `npm run build:prod` avisa de cuántas fichas son indexables.

## Decisiones tomadas
- Nicho OBD2 en español, España primero; electrodomésticos queda como posible segundo sitio si este funciona.
- Fichas por marca solo con particularidades reales de la plataforma (el validador lo exige).
- Imágenes: generador propio para lo nuevo; sin gastar créditos de servicios externos.
- El contenido es portable (JSON); cambiar de stack costaría solo maquetación.

## Actualización 15/10/2026
- 35 fichas publicadas. Lote 3 (15/10): P0234, P0101, P0238, P0113, P0341 — pendientes de revisión técnica por Carlos.
- Search Console conectado (workflow `fetch-gsc`, lunes y jueves); aún sin impresiones.
- AdSense: script en el head, `ads.txt` activo, revisión solicitada.
- Backlog reordenado con Semrush (ES y MX). Las 4 fichas de seguridad (ABS, freno, airbag, dirección asistida) siguen sin escribir: esperan decisión del usuario.

## Actualización 19/10/2026
- 40 fichas publicadas. Lote 4 (19/10): P0089, P0402, P0100, P0016, P0400 — pendientes de revisión técnica por Carlos.
- Search Console: primeras impresiones (22 consultas, 24 páginas; P0420 en posición ~4). Aún casi sin clics.

## Actualización 20/10/2026
- 50 fichas publicadas. Lote del día: P0243, P0236, P0571, P0638, P0500; testigos presión de neumáticos, precalentamiento diésel y AdBlue; guías borrar códigos OBD2 y cambio del filtro de aire — pendientes de revisión técnica por Carlos.
- Search Console: el testigo del filtro de partículas es la página con más impresiones (23); los testigos tienen demanda.
- Rutina diaria: 10 fichas con mezcla de tipos (códigos, testigos, guías, marca).

## Actualización 21/10/2026
- 60 fichas publicadas. Lote del día: P0193, P0104, P0441, P0562, P0421; testigos EPC, nivel de aceite y mantenimiento (llave inglesa); guías comprobar refrigerante y cambio de bujías — pendientes de revisión técnica por Carlos.
- Descarga de datos de Search Console ahora diaria. Backlog: 35 códigos, 3 guías y los 4 testigos de seguridad (sin escribir).

## Actualización 22/10/2026
- 70 fichas publicadas. Lote del día: P0141, P0170, P0322, P0134, P0105; guías filtro de habitáculo, limpiar MAF, limpiar EGR, cómo elegir un escáner OBD2 y «el coche pierde potencia».
- Ampliados con secciones nuevas (prevención y cuándo acudir al taller) los testigos de motor, batería, presión de aceite y filtro de partículas (eran los de menos texto y los de más impresiones). Al cambiar el contenido, pasan otra vez a «pendiente de revisión técnica» hasta nueva revisión de Carlos.
- Search Console: 252 impresiones y 1 clic en el periodo; el testigo del filtro de partículas es la página con más impresiones (47, posición ~43).

## Actualización 22/10/2026 (tarde)
- Escritos los 4 testigos de seguridad (ABS, frenos, airbag, dirección asistida) con la confirmación del usuario. Llevan `needs_review: true`: salen con `noindex` y fuera del sitemap hasta que Carlos los revise y se marquen como revisados.

## Actualización 23/10/2026
- 85 fichas publicadas (+4 testigos de seguridad en noindex). Lote del día: P0190, P0230, P0131, P0133, P0325; guías «tironea al acelerar», humo del escape, no arranca, consumo excesivo y chirrido de correa — pendientes de revisión de Carlos.
- Search Console: 289 impresiones y 1 clic; sin problemas de indexación.

## Actualización 24/10/2026
- 95 fichas indexables. Lote del día: P0507, P0730, P0116, P0120, P2263; guías ruidos al frenar (noindex hasta revisión humana, tema de seguridad), vibraciones del volante, calefacción, aire acondicionado y «el coche se cala».
- Search Console: 334 impresiones y 1 clic; sin problemas de indexación.

## Actualización 25/10/2026
- 105 fichas indexables. Lote del día: P0600, U0121 (noindex hasta revisión), P0403, P0201, P0115; guías batería que se descarga sola, olor a quemado (noindex hasta revisión), ruidos de suspensión (noindex hasta revisión), ITV y emisiones, datos en vivo del OBD2.
- Search Console: 374 impresiones, 2 clics; sin problemas de indexación. AdSense: pendiente de pulsar «Solicitar revisión» (el panel muestra «Debe revisarse», sin motivo de rechazo).

## Actualización 27/10/2026
- 115 fichas indexables (+1 en noindex: líquido de frenos). Lote del día: guías colores de testigos, mantenimiento por kilómetros, neumáticos desgastados, líquido de frenos (noindex hasta revisión), arrancar con cables y catalizador obstruido.
- Ampliados con secciones nuevas el testigo del filtro de partículas y los códigos P0420, P0335 y P0300 (páginas con más impresiones y posición 13–44); vuelven a «pendiente de revisión técnica».
- Search Console: 502 impresiones, 3 clics. La rutina del 26/10 no llegó a ejecutarse (sesión inactiva); se retoma el 27.

## Actualización 28/10/2026
- Lote del día (9): códigos P0102/P0103, P0505/P0506, P0443/P0446 y U0155; guías tirones en diésel, cargar la batería, correa de distribución, fugas bajo el coche y cambiar una rueda (esta última en noindex hasta revisión). Las consultas de Search Console ya apuntan a guías: «limpieza egr», «tirones diésel», «correa alternador chirria», «epc coche».
- Search Console: 588 impresiones, 3 clics.

## Actualización 29/10/2026
- 135 fichas indexables. Lote del día: guías anticongelante, bombillas fundidas, escobillas del limpiaparabrisas, filtro de combustible y kit de emergencia. Ampliados (y de nuevo «pendientes de revisión»): testigo EPC (sección SEAT/VW/Audi/Skoda), testigo de presión de aceite, testigo de batería y guía de limpieza de la EGR.
- Search Console: 679 impresiones, 3 clics; las consultas con marca (EPC SEAT, P0335 Nissan, P0402 Ford) empiezan a aparecer.

## Actualización 30/10/2026
- 144 fichas indexables. Lote del día: guías cómo leer un neumático, preparar el coche para un viaje, preparar el coche para el invierno, cuándo cambiar los frenos (noindex hasta revisión) y motor recalentado (noindex hasta revisión).
- Search Console: 807 impresiones, 4 clics, 67 páginas con impresiones. Se probó reescribir los títulos de las fichas de código para mejorar el clic y se descartó: el formato «Código PXXXX: causas, síntomas y solución» conserva mejor las palabras de búsqueda.

## Actualización 31/10/2026
- 148 fichas indexables. Lote del día (ritmo reducido, solo con demanda real): guías comprobar el alternador con multímetro, usar el multímetro en sensores y cableado, códigos pendientes/almacenados/permanentes y mal olor del aire acondicionado.
- Search Console: 920 impresiones, 4 clics, 71 páginas con impresiones.

## Actualización 01/11/2026
- 150 fichas indexables. Lote del día: guías cristales empañados y termostato (ritmo reducido).
- Search Console: 1.138 impresiones, 5 clics, 80 páginas. «testigo de presión de aceite» en posición 7–8.

## Actualización 02/11/2026
- 151 fichas indexables. Lote del día: guía embrague desgastado; ampliado el testigo de batería («se enciende a ratos»).
- Search Console: 1.260 impresiones, 6 clics, 82 páginas. AdSense: revisión solicitada por el usuario el 01/11, en espera de respuesta de Google.

## Actualización 03/11/2026 (tarde)
- El usuario pide volver a 10 piezas diarias basadas en investigación de la competencia. Lote de hoy (10): códigos P0128, P0088, P0121, P0430; testigos de reserva de combustible, freno de mano (noindex), puerta abierta, cinturón (noindex), pastillas de freno (noindex) y bombilla fundida. Lista de ideas pendientes en `content-plan/backlog.json` (`_ideas_competencia`).

## Actualización 03/11/2026 (guías largas)
- A petición del usuario, las guías de mantenimiento pasan a ser artículos largos (900–1.500 palabras): índice automático («En esta guía»), secciones con subtítulos, tablas de coste y comparativas, errores frecuentes, cuándo ir al taller y 6 preguntas frecuentes. El validador avisa de las guías de menos de 800 palabras.
- Reescritas hoy: cambio de aceite, limpieza de la EGR, borrar códigos OBD2, chirrido de la correa de accesorios, coche que se cala y tirones en diésel. El resto de guías (lista en `content-plan/backlog.json`, `_guias_a_profundizar`) se reescribirán a ritmo diario; vuelven a «pendiente de revisión» al cambiar el texto.

## Actualización 03/11/2026 (estándar de calidad)
- Todas las fichas de la web (69 códigos, 49 guías, 22 testigos y 5 marcas, más las ya ampliadas) tienen ahora entre 900 y 1.400 palabras, con secciones propias, tablas, errores frecuentes, costes, cuándo ir al taller y 6–7 preguntas frecuentes. Las guías tienen índice automático.
- Al cambiar los textos, todas vuelven a «pendiente de revisión técnica». La revisión de Carlos debe repartirse por prioridad (primero las páginas con más impresiones en Search Console).
- Estándar para fichas nuevas: 900–1.400 palabras; el validador avisa por debajo de 800.

## Actualización 04/11/2026
- 161 fichas indexables, todas de 900+ palabras. Lote del día (10, mismo estándar): códigos P0191, P0174, P0137 y P0132; guía del líquido limpiaparabrisas; testigos Start-Stop, ángulo muerto, cambio de carril, Auto Hold y ESP OFF.
- Search Console: 1.374 impresiones, 6 clics, 85 páginas. Lista de revisión para Carlos por prioridad: `docs/REVISION-CARLOS.md`.

## Actualización 05/11/2026
- 171 fichas, todas de 900+ palabras. Lote del día (10): códigos P0069, P0352, P0220, P0138 y P0343; testigos de luces automáticas, turbo, cambio automático, control de crucero y agua en el filtro de combustible.

## Actualización 06/11/2026
- 181 fichas, todas de 900+ palabras. Lote del día (10): códigos P0107, P0122, P0192, P0405 y P0237; testigos de emisiones/catalizador, frenada de emergencia automática y modo GLP/GNC; guías «el coche vibra al ralentí» y «el coche tira hacia un lado».
- Search Console: 1.801 impresiones, 7 clics, 86 páginas; P0600 y P0403 ya en primera página de Google.

## Actualización 07/11/2026
- 190 fichas, todas de 900+ palabras. Lote del día (9): códigos P20EE, C0035, P0715, P0700 y P0302; testigo del inmovilizador; guías de consumo de aceite, pedal de freno blando y olor a gasolina.
- Search Console: 1.801 impresiones, 7 clics, 86 páginas (datos con 2–3 días de retraso).

## Actualización 08/11/2026
- 200 fichas, todas de 900+ palabras. Lote del día (10): códigos P0601, P0110, P0183, P0221 y P0328; testigos de temperatura del aceite y sistema híbrido; guías de limpieza de mariposa, cambio de batería y limpieza de inyectores.
- Search Console: 2.032 impresiones, 7 clics, 88 páginas; P0600 (184 impresiones) y P0201 en posición ~10.

## Actualización 09/11/2026
- 210 fichas, todas de 900+ palabras. Lote del día (10): códigos P0303, P0304, P2463, P2452 y P0011; testigos de nivel de refrigerante y cambio de marcha; guías de causas del testigo de motor, averías habituales y revisión rápida.
- Search Console (08/11): 2.032 impresiones, 7 clics, 88 páginas.

- 10/11: +10 fichas (P0305, P0605, P0607, P0603; testigos nivel limpiaparabrisas, reconocimiento de señales, caja DSG; guías limpieza de admisión, humedad/vaho interior, coche parado). 220 fichas, sitemap 219 URLs, todas 200 e index. Pendientes de revisión técnica (Carlos).

- 11/11: +4 códigos (P0404, P0306, P0342, P0444); mejora en profundidad de P0300, P0113, P0420, P0087, testigo EPC y guía limpieza EGR (árbol de decisión, ejemplo ilustrativo, particularidades por motor). 224 fichas. Ritmo reducido a 3-4 nuevas/día. AdSense rechazado: no volver a pedir revisión antes del 01/12.

- 12/11: +4 fichas (P0108, P0136, P0123, guía sonda lambda); mejora en profundidad de P0401, P0341, P2002, P0455, testigo nivel de aceite y guía ruido correa. 228 fichas. Nota: tras reinicio del contenedor se reconstruyó scratchpad/deep/lib.mjs y hay que reinstalar node_modules (npm ci); build:prod local ya no tiene PUBLIC_OWNER_* (solo en CI).

- 12/11: sección Blog creada (/blog/, 21 entradas por página, en el menú, en sitemap) con 21 entradas iniciales de coches (comparativas, compra, costes, mantenimiento, seguridad). Tipo de contenido nuevo: blog (createBlog en scratchpad/deep/lib.mjs). 249 artículos.

- Herramientas de redacción (create/enrich/rewrite/createBlog) guardadas en content-plan/authoring/lib.mjs con sus instrucciones (INSTRUCCIONES.md), para no perderlas si el contenedor se reinicia. Rutina: 3-4 fichas técnicas + 2 entradas de blog al día.

- 13/11: +4 fichas (P0222, P0344, P0411, testigo alerta de fatiga) y +2 blog (autonomía coche eléctrico, ADAS); mejora en profundidad de U0121, P0135, P0238, P0322, P2279, P0089. 255 artículos.

- 14/11: +4 fichas (P0321, P0423, testigo tapón de combustible, guía cuándo cambiar amortiguadores) y +2 blog (vida útil de un coche, mantenimiento eléctrico vs combustión); mejora en profundidad de P0105, P0638, P0104, P0400, P0134 y guía coche se cala. 261 artículos.

- 15/11: +4 fichas (P0407, P0472, testigo alerta de hielo, guía presión correcta de neumáticos) y +2 blog (coche nuevo/seminuevo/km0, conducir con lluvia y niebla); mejora en profundidad de P0100, P0441, P0325, P0500, P0507, P0562. 267 artículos.

- 16/11: +4 fichas (P0117, P0118, P0480, guía sensor de temperatura del refrigerante) y +2 blog (diésel en ciudad y trayectos cortos, accesorios útiles); mejora en profundidad de P0128, testigos presión de neumáticos y freno, P0193, P0183, guía batería se descarga sola. 273 artículos.

- 17/11: +4 fichas (P0098, P2138, P0202, guía líquido de dirección asistida) y +2 blog (luces del coche, cómo elegir taller y entender un presupuesto); mejora en profundidad de P0230, P0121, P0116, testigos AdBlue y temperatura refrigerante, guía cambio de bujías. 279 artículos.

- 18/11: +4 fichas (P0112, P0125, P0446, guía tipos y colores de refrigerante) y +2 blog (vender tu coche, lavar y proteger la pintura); mejora en profundidad de P0131, P0170, P0234, P0120, P0421 y guía tirones al acelerar. 285 artículos.

- 19/11: +4 fichas (P0010, P0014, P0351, guía distribución variable VVT) y +2 blog (AdBlue, primer coche para conductor novel); mejora en profundidad de P0133, P0190, P0505, P0141, testigo ABS y guía ITV y emisiones. 291 artículos.

- 20/11: +4 fichas (P0720, P0741, P0463, guía aceite ATF del cambio automático) y +2 blog (conducir con cambio automático, conducir en invierno); mejora en profundidad de guías caudalímetro MAF y nivel de refrigerante, P0236, P0571, P0606, P0299. 297 artículos.

- 21/11: +4 fichas (P0560, P0563, P0652, guía relés del coche) y +2 blog (sillas infantiles, llantas y medidas); mejora en profundidad de P0402, P0605, P0730 y guías olor a quemado, pérdida de potencia y ruidos al frenar. 303 artículos.

- 22/11: +4 fichas (P0017, P0457, testigos nivel líquido de frenos y faros adaptativos) y +2 blog (viaje largo y fatiga, batería de coche eléctrico); mejora en profundidad de P0171, P0172, P0174, P0301, P0340, P0430. 309 artículos.

- 23/11: +4 fichas (P0030, P0036, P0245, guía correa poli-V y tensor) y +2 blog (pinchazo, señales de aviso para ir al taller); mejora en profundidad de P0302, P0303, P0304, P0132, P0102, P0442. 315 artículos.

- 24/11: +4 fichas (P0501, P0521, P0524, guía datos congelados freeze frame) y +2 blog (mild hybrid, sensores de aparcamiento y cámara); mejora en profundidad de testigos motor, ESP, airbag, pastillas de freno, dirección asistida y emisiones. 321 artículos.

- 25/11: +4 fichas (U0001, U0101, U0140, guía red CAN bus) y +2 blog (gasolina 95/98/E10, calefacción y A/C eficiente); mejora en profundidad de testigos precalentamiento, turbo, inmovilizador y guías cambio de aceite, coche no arranca, cambiar batería. 327 artículos.

- 25/11: rediseño visual: logo nuevo (cuentarrevoluciones), portada con hero, buscador y chips, tarjetas con imagen (blog, testigos, guías), bloques de enlaces internos en la home (blog, códigos recientes, testigos, guías), bloque de confianza del revisor.

- 25/11: sección Calculadoras (/calculadoras/): consumo de combustible y coste de viaje, coste anual de un coche, medidas de neumáticos, mezcla de refrigerante, coste de recarga eléctrico y conversor de presión. En el menú y en la portada.

- 25/11: 13 páginas por familia de códigos (/codigos/sistema/...), índice de familias y página /lista-codigos-obd2/ (rangos y lista de fichas). Enlace «Más sobre este sistema» en cada ficha de código.

- 25/11: asistente de averías (/asistente-de-averias/): árbol de síntomas con causas, urgencia y enlaces a fichas. Corregido bug de CSS que colapsaba la cabecera (clase .bar compartida con las calculadoras; ahora .meter); menú móvil con scroll horizontal.

- 25/11: análisis de competidor (sitemap público): su fuerte son guías de piezas y síntomas. Temas en content-plan/backlog.json (`_ideas_competencia_25_11`); la rutina diaria los toma de ahí. Semrush sin unidades de API.

- 26/11: +4 guías de piezas (síntomas de turbo averiado, volante bimasa, junta de culata quemada, bomba de agua) y +2 blog (hábitos que dañan el coche, alargar la vida de un diésel); mejora en profundidad de testigos start-stop, reserva, cinturón, freno de mano, ESP OFF y temperatura del aceite. 333 artículos.

- 27/11: +4 guías de piezas (alternador, motor de arranque, rótulas de dirección, electroventilador) y +2 blog (tracción delantera/trasera/4x4, SUV o berlina); mejora en profundidad de testigos nivel de refrigerante, bombilla fundida, control de crucero, Auto Hold, GLP/GNC y agua en el combustible. 339 artículos.

- 28/11: +4 guías de piezas (rodamiento de rueda, bieletas y silentblocks, calentadores diésel, ruidos de la caja de cambios), +2 blog (reparar o cambiar coche viejo, frenada regenerativa) y mejora en profundidad de P0087 VAG, P0115, borrar códigos OBD2, P2002 PSA, P0401 Renault y P2263. 345 artículos.

- 29/11: +4 guías (soportes de motor, regeneración fallida del FAP, ruido de taqués, ruido/fuga del escape), +2 blog (combustible equivocado, cadenas de nieve) y mejora de P0243, P0237, datos en vivo OBD2, P0106, P0110 y P0299 VAG. 351 artículos.

- 30/11: +4 guías (ruido al girar el volante, bornes sulfatados, válvula PCV, alineación y equilibrado), +2 blog (accidente leve y parte amistoso, conducir en autopista) y mejora de P0107, P0122, P2463, C0035, P0088 y P0130. 357 artículos. Resumen AdSense en docs/ADSENSE-RESUMEN-30-11.md.

- 01/12: +4 guías (valvulina de la caja manual, pedal de embrague, servofreno y bomba de vacío, motor gripado), +2 blog (batería start-stop AGM/EFB, coche en zona inundada) y mejora de P0016, P0305, P0069, P0011, guía de fusibles y guía de arrancar con cables. 363 artículos. Desde hoy se puede pedir la revisión de AdSense.

- 02/12: +4 guías (elevalunas eléctrico, cierre centralizado y alarma, caja automática que da tirones, aceite y refrigerante mezclados), +2 blog (neumáticos run-flat, tipos de carga del coche eléctrico) y mejora de P0235 y las guías de ruidos de suspensión, vibraciones del volante, calefacción, escáner OBD2 y consumo excesivo. 369 artículos.

- 03/12: +4 guías (bomba de combustible, sensor del cigüeñal, inyectores averiados, compresor del aire acondicionado), +2 blog (cambios DSG/CVT/convertidor, GLP autogas) y mejora de las guías de catalizador, embrague, motor recalentado, correa de distribución, humo del escape y pedal de freno blando. 375 artículos.

- 04/12: +4 guías (dirección dura, luces de freno e interruptor del pedal, claxon, sensores de aparcamiento), +2 blog (híbrido HEV, cómo ahorrar en el seguro) y mejora de P0137, P0138, P0191, P0192, P0220 y P0221. 381 artículos.
- 05/12: +4 guías (radiador pierde agua, modo protección, intercooler y manguitos, purgar circuito de refrigeración), +2 blog (revisiones oficial vs independiente, viscosidad del aceite) y mejora de P0030, P0328, P0343, P0352, P0405 y P0443. 387 artículos.
- 06/12: +4 guías (cremallera de dirección, bomba del limpiaparabrisas, diésel pierde fuerza en subidas, aceite en bujías), +2 blog (aditivos de combustible y aceite, asistencia en carretera y grúa) y mejora de P0456, P0601, P0603, P0607, P0700 y P0715. 393 artículos.
- 07/12: +4 guías (coche no arranca en frío y hace clic, gasoil que se congela, alarma que salta sola, pierde líquido de frenos), +2 blog (franquicia del seguro, limpieza interior del coche) y mejora de P20EE, P2452, U0100, U0155 y de las guías aire acondicionado mal olor, anticongelante y cargar batería. 399 artículos.
- 08/12: +4 guías (coche se calienta en atascos, turbo tarda en entrar, fuga de aceite del motor, olor a azufre en el escape), +2 blog (viaje largo en eléctrico, cómo calcular el consumo real) y mejora de los testigos caja DSG, cambio automático, sistema híbrido, nivel de líquido de frenos, tapón de combustible y mantenimiento, y de las guías coche consume aceite, coche tira a un lado y A/C no enfría. 405 artículos.
- 09/12: +4 guías (intermitentes que parpadean rápido, coche vibra al frenar, juntas homocinéticas, faros opacos), +2 blog (robo del coche, etiqueta europea de neumáticos) y mejora de las guías cristales empanados, filtro de combustible, comprobar alternador, tirones diésel, vibraciones al ralentí y olor a gasolina. 411 artículos. Experimento de títulos (25/11): CTR ~0,38 % antes y después, sin efecto visible aún.
- 10/12: +4 guías (silbido del motor al acelerar, fugas de vacío, acelerador electrónico que no responde, presión de aceite baja), +2 blog (comprar eléctrico de segunda mano, motores pequeños con turbo) y mejora de las guías cambio filtro de aire, filtro de habitáculo, cuándo cambiar frenos, amortiguadores, líquido de frenos y correa poli-V. 417 artículos.
- 11/12: +4 guías (freno de estacionamiento eléctrico, soplante del habitáculo, embrague que no desembraga, sensor ABS), +2 blog (conducir de noche, remolque y caravana) y mejora de las guías ATF, limpiar mariposa, limpiar inyectores, luces fundidas, termostato y sonda lambda. 423 artículos.
- 11/12 (tarde): nuevo /mapa-del-sitio/ (página HTML con todas las páginas, enlazada desde el pie), pie de página con secciones, y enlazado interno automático en cada artículo (bloque «Sigue leyendo» por afinidad + anterior/siguiente + enlace al hub y al mapa).
