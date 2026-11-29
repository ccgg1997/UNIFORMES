# Criterios de Google para SEO, UX, medición y presencia local

Investigación del 29 de noviembre de 2026 sobre los criterios con los que un auditor de SEO, marketing digital y UX/UI evalúa un comercio local, a partir de la documentación oficial de Google (Search Central, web.dev, Lighthouse, Ads, Analytics, Merchant Center y Perfil de Empresa). Cada criterio trae su especificación, cómo se comprueba y las fuentes.

Total: 148 criterios (10 bloqueantes, 54 altos, 54 medios y 30 bajos).

## Search Essentials

### SE-01 · Search Essentials – requisitos técnicos (bloqueante)

- **Criterio:** Cada URL pública que deba posicionar (inicio, colegios/categorías, fichas) es rastreable por Googlebot: sin login, sin bloqueo en robots.txt y sin noindex. Para sacar algo del índice se usa noindex permitiendo el rastreo, no robots.txt.
- **Especificación:** Tres requisitos: Googlebot no bloqueado, la página funciona (HTTP 200) y tiene contenido indexable. Cumplirlos hace elegible la página, pero no garantiza que se indexe. Una URL bloqueada en robots.txt puede salir en resultados sin contenido.
- **Documento de Google:** Google Search Essentials – Technical requirements
- **Cómo se comprueba:** Search Console: Inspección de URL (prueba en vivo) e informe Indexación de páginas. Lighthouse is-crawlable, que por sí sola hace reprobar la categoría SEO. (Lighthouse: `is-crawlable`)
- **Aplica cuando:** Ambos sitios, todas las plantillas indexables.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials/technical) [2](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

### SE-02 · Search Essentials – requisitos técnicos (bloqueante)

- **Criterio:** Las URL indexables responden HTTP 200. Las inexistentes responden 404/410 y no hay errores 5xx.
- **Especificación:** Google solo indexa respuestas 200. Todos los 4xx (excepto 429) se tratan como contenido inexistente y se retiran del índice. Los 5xx y el 429 reducen el ritmo de rastreo y, si persisten, también sacan las URL del índice.
- **Documento de Google:** Technical requirements; Google crawling: HTTP status codes
- **Cómo se comprueba:** curl -I a cada plantilla; Inspección de URL; Lighthouse http-status-code. (Lighthouse: `http-status-code`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials/technical) [2](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

### SE-03 · Search Essentials – requisitos técnicos (alto)

- **Criterio:** El contenido principal es texto real en el HTML: nombre de la prenda o bolsa, colegio, tallas, precio y descripción. No debe vivir solo en imágenes o en el canvas del diseñador 3D.
- **Especificación:** El texto debe estar en un tipo de archivo que Google admita y cumplir las políticas de spam.
- **Documento de Google:** Technical requirements
- **Cómo se comprueba:** Inspección de URL > ver HTML renderizado; ver código fuente.
- **Aplica cuando:** Ambos. En el Sitio 2 el contenido dibujado en canvas no es indexable.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials/technical)

### SE-07 · Search Essentials – prácticas clave (medio)

- **Criterio:** Contenido útil pensado para personas. Usar las palabras con que busca el comprador (por ejemplo, «uniforme Colegio X Cali» o «bolsas de regalo al por mayor») en el title, el H1, el alt y el texto de los enlaces. Enlaces rastreables y dar a conocer el sitio en comunidades y redes.
- **Especificación:** Lista oficial de prácticas clave: contenido útil y fiable, palabras que usa la gente en lugares prominentes, enlaces rastreables, dar a conocer el sitio, seguir las guías específicas de imágenes, video, datos estructurados y JS, mejorar la apariencia en la Búsqueda y usar los controles adecuados.
- **Documento de Google:** Google Search Essentials – Key best practices
- **Cómo se comprueba:** Revisión manual de plantillas.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials)

## Políticas de spam

### SE-04 · Políticas de spam (bloqueante)

- **Criterio:** El sitio no incurre en ninguna práctica de spam: cloaking, páginas puerta (por ejemplo, páginas casi idénticas por barrio, ciudad o colegio hechas solo para captar búsquedas), texto oculto, relleno de palabras clave, abuso de contenido a escala (con o sin IA), redirecciones engañosas ni funcionalidad engañosa (herramientas o descargas que no funcionan).
- **Especificación:** 16 políticas: cloaking, doorway abuse, expired domain abuse, hacked content, hidden text and link abuse, keyword stuffing, link spam, machine-generated traffic, malicious practices, misleading functionality, scaled content abuse, scraping, site reputation abuse, sneaky redirects, thin affiliation, user-generated spam. Además: retiradas por motivos legales, retiradas de información personal, elusión de políticas, estafa y fraude. Sanciones: degradación automática o acción manual.
- **Documento de Google:** Spam policies for Google web search
- **Cómo se comprueba:** Search Console > Acciones manuales; revisión manual de plantillas repetidas por colegio o ciudad.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials/spam-policies)

### SE-05 · Políticas de spam – prácticas maliciosas (alto)

- **Criterio:** Nada en el sitio inserta o reemplaza entradas del historial de modo que el botón Atrás no regrese a la página anterior (por ejemplo, history.pushState o replaceState en el drawer del carrito, en modales, en redirecciones a WhatsApp o en scripts de terceros).
- **Especificación:** Anunciada el 13 abr 2026, se aplica desde el 15 jun 2026. Sanción: acción manual o degradación automática. Google pide revisar librerías, imports, configuraciones y plataformas publicitarias. El 23 nov 2026 se añadió una FAQ.
- **Documento de Google:** Spam policies: Malicious practices – back button hijacking (nueva)
- **Cómo se comprueba:** Prueba manual: entrar desde Google, abrir el drawer, el carrito, la galería o un modal y pulsar Atrás; debe volver a Google. Revisar los usos de pushState/replaceState en el código.
- **Aplica cuando:** Ambos (drawer del carrito en el Sitio 1; carrito y diseñador 3D en el Sitio 2).
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/blog/2026/04/back-button-hijacking) [2](https://developers.google.com/search/updates)

### SE-06 · Políticas de spam – IA generativa (medio)

- **Criterio:** No crear contenido para manipular AI Overviews o AI Mode: listas autopromocionales del tipo «las mejores tiendas de uniformes de Cali» ni páginas masivas por variante de consulta.
- **Especificación:** Desde el 15 may 2026 las políticas de spam se aplican explícitamente a las respuestas de IA generativa en la Búsqueda. Producir páginas en masa para consultas fan-out es abuso de contenido a escala.
- **Documento de Google:** Spam policies (actualización del 15 may 2026); Optimizing for generative AI features
- **Cómo se comprueba:** Revisión editorial; Search Console > Acciones manuales.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/updates) [2](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Enlaces de título

### TL-01 · Enlaces de título (alto)

- **Criterio:** Cada página tiene un <title> único, descriptivo y conciso, en el mismo idioma que el contenido. La marca va al inicio o al final con un separador (– \| :). Sin relleno de palabras clave ni plantillas que solo cambian un dato. Ejemplo: «Jardinera Colegio X talla 4–16 \| Marca».
- **Especificación:** Google no fija un límite de caracteres: trunca según el ancho del dispositivo y puede reescribir el título usando <title>, el título visible, H1, og:title, texto prominente, anchors y WebSite. La cifra de 50–60 caracteres es una heurística de la industria, no una regla de Google. Desde mar 2026 Google prueba títulos generados con IA.
- **Documento de Google:** Influencing your title links in search results
- **Cómo se comprueba:** Lighthouse document-title (en SEO y en Accesibilidad); un rastreador para detectar duplicados; resultados reales en la SERP. (Lighthouse: `document-title`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/title-link) [2](https://www.seroundtable.com/google-tests-ai-to-create-title-links-on-serp-41088.html)

## Título principal (H1)

### TL-02 · Título principal (H1) (medio)

- **Criterio:** Un único título principal visible (H1), más prominente que el resto y coherente con el <title>.
- **Especificación:** Si varios encabezados se ven igual de prominentes, Google puede tomar el primero como título.
- **Documento de Google:** Influencing your title links
- **Cómo se comprueba:** Inspección visual y del DOM. (Lighthouse: `heading-order`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/title-link)

## Meta descripción y fragmentos

### MD-01 · Meta descripción y fragmentos (medio)

- **Criterio:** Una meta description única por página que resuma su contenido con datos útiles: precio o «desde», tallas, colegio, envío o recogida en tienda, ciudad.
- **Especificación:** No tiene longitud máxima; el fragmento se trunca según el dispositivo. Google la usa solo cuando describe mejor la página que el propio contenido. Generarla por programa es válido si queda legible y variada. Las listas de palabras clave tienen menos probabilidad de mostrarse.
- **Documento de Google:** Control your snippets in search results
- **Cómo se comprueba:** Lighthouse meta-description (solo comprueba que exista y no esté vacía); un rastreador para detectar duplicadas. (Lighthouse: `meta-description`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/snippet)

## Controles de fragmentos

### SN-01 · Controles de fragmentos (bajo)

- **Criterio:** Usar nosnippet, max-snippet o data-nosnippet solo con un motivo concreto; no bloquear los fragmentos de páginas comerciales.
- **Especificación:** data-nosnippet solo es válido en span, div y section. max-snippet:0 equivale a nosnippet. Estas reglas también limitan AI Overviews y AI Mode. Google ignora noarchive, nocache y nositelinkssearchbox.
- **Documento de Google:** Robots meta tag, data-nosnippet and X-Robots-Tag specifications
- **Cómo se comprueba:** Código fuente; curl -I para ver X-Robots-Tag.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Encabezados

### HD-01 · Encabezados (bajo)

- **Criterio:** Jerarquía semántica de encabezados (H1 > H2 > H3) sin saltos y sin encabezados vacíos.
- **Especificación:** Google no exige un orden ni un número de encabezados; el orden importa para los lectores de pantalla. En Lighthouse, heading-order pesa 3 y empty-heading pesa 0.
- **Documento de Google:** SEO Starter Guide (mitos); WCAG 2.2 1.3.1 y 2.4.6
- **Cómo se comprueba:** Lighthouse; extensión HeadingsMap. (Lighthouse: `heading-order`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) [2](https://www.w3.org/TR/WCAG22/)

## Canonicalización

### CA-01 · Canonicalización (alto)

- **Criterio:** Cada página indexable tiene un rel=canonical absoluto y autorreferente en el HTML inicial (SSR), con una sola etiqueta. Debe ser coherente con el sitemap, los enlaces internos y las redirecciones. Las variantes con parámetros (?talla=, ?utm_) apuntan a la URL base.
- **Especificación:** Las redirecciones y rel=canonical son señales fuertes; el sitemap es débil. No canonicalizar con robots.txt ni con noindex, no declarar canónicas distintas por métodos distintos y no cambiar la canónica con JS. Google prefiere HTTPS. Un rel=canonical con hreflang, lang, media o type no se usa para canonicalizar.
- **Documento de Google:** How to specify a canonical URL (consolidate duplicate URLs); JavaScript SEO basics
- **Cómo se comprueba:** Lighthouse canonical; Inspección de URL (canónica declarada vs canónica elegida por Google). (Lighthouse: `canonical`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) [2](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Versión única del sitio y redirecciones

### CA-02 · Versión única del sitio y redirecciones (alto)

- **Criterio:** Una sola versión del sitio: https, con o sin www, y barra final consistente. Las demás variantes redirigen con 301/308 directo a la canónica, sin cadenas.
- **Especificación:** 301/308 son señal fuerte; 302/303/307, débil. Google sigue hasta 10 saltos de redirección.
- **Documento de Google:** Consolidate duplicate URLs; HTTP status codes
- **Cómo se comprueba:** curl -I a http://, http://www. y https://www.; Lighthouse redirects-http (Recomendaciones) y redirects (oculta). (Lighthouse: `redirects-http`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) [2](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

## robots.txt

### RB-01 · robots.txt (alto)

- **Criterio:** /robots.txt en la raíz, en UTF-8 y de 500 KiB como máximo, solo con user-agent, allow, disallow y sitemap. No bloquear CSS, JS ni imágenes. Incluir «Sitemap: https://dominio/sitemap.xml». Bloquear /admin no lo protege ni lo desindexa: para eso, autenticación y noindex.
- **Especificación:** Lo que pasa de 500 KiB se ignora; crawl-delay no se admite. Un 4xx (excepto 429) equivale a no tener restricciones. Con un 5xx Google deja de rastrear 12 h y luego usa la copia en caché hasta 30 días. La caché dura unas 24 h. Las reglas valen por host, protocolo y puerto. Gana la ruta más específica y, en empate, la menos restrictiva. Los comodines admitidos son * y $.
- **Documento de Google:** How Google interprets the robots.txt specification
- **Cómo se comprueba:** Search Console > Configuración > informe robots.txt; Lighthouse robots-txt; curl. (Lighthouse: `robots-txt`)
- **Aplica cuando:** Ambos. En el Sitio 2, /admin lleva X-Robots-Tag: noindex además de la sesión.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)

## Sitemap XML

### SM-01 · Sitemap XML (medio)

- **Criterio:** sitemap.xml solo con URL canónicas que responden 200 y son indexables. lastmod refleja cambios reales de contenido, de precio o stock en los datos estructurados, o de enlaces. Enviarlo en Search Console y declararlo en robots.txt.
- **Especificación:** Máximo 50 MB sin comprimir y 50.000 URL por archivo (si se supera, índice de sitemaps). UTF-8 y URL absolutas. Google ignora priority y changefreq y usa lastmod solo si es consistente y verificable (no por cambios menores como el año del copyright).
- **Documento de Google:** Build and submit a sitemap
- **Cómo se comprueba:** Search Console > Sitemaps (estado y URL descubiertas); verificar que no incluya URL con parámetros, 404 o noindex.
- **Aplica cuando:** Ambos. La sincronización con Odoo debe tocar lastmod solo cuando cambie algo real.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Sitemap de imágenes

### SM-02 · Sitemap de imágenes (bajo)

- **Criterio:** Opcional: añadir la extensión de imágenes al sitemap para las fotos de producto, sobre todo si cargan por JS o en diferido.
- **Especificación:** Namespace http://www.google.com/schemas/sitemap-image/1.1. Etiquetas obligatorias: image:image e image:loc. Hasta 1.000 imágenes por URL. caption, title, geo_location y license ya no se usan (desde 2022). Se admiten imágenes en CDN u otro dominio, sin bloqueo en robots.txt.
- **Documento de Google:** Image sitemaps
- **Cómo se comprueba:** Search Console > Sitemaps; validar el XML.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)

## Imágenes servidas desde otro host (ERP/CDN)

### IMGH-01 · Imágenes servidas desde otro host (ERP/CDN) (medio)

- **Criterio:** Si las fotos se sirven desde el servidor de Odoo u otro dominio, ese host debe permitir a Googlebot-Image en su robots.txt y servir por HTTPS con URL estables y caché.
- **Especificación:** Las imágenes en otro dominio son válidas, pero el robots.txt de ese host no debe bloquear su rastreo. Conviene usar la misma URL de imagen en todas las páginas.
- **Documento de Google:** Image sitemaps; Google Images SEO best practices
- **Cómo se comprueba:** curl a <host-imagen>/robots.txt; Inspección de URL > recursos de la página.
- **Aplica cuando:** Si las imágenes del catálogo no salen del dominio principal.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps) [2](https://developers.google.com/search/docs/appearance/google-images)

## Estructura de URL

### URL-01 · Estructura de URL (medio)

- **Criterio:** URL legibles en español, en minúsculas y con guiones, sin tildes ni ñ sin codificar (preferir slugs ASCII), sin #fragmentos para contenido, con pocos parámetros y sin ID de sesión. Ejemplos: /uniformes/colegio-x/jardinera o /bolsas-de-regalo/kraft-mediana.
- **Especificación:** Seguir IETF STD 66 y codificar con porcentaje los caracteres no ASCII. Guiones mejor que guiones bajos. Google trata las URL como sensibles a mayúsculas. Usar History API en vez de fragmentos y evitar filtros aditivos y espacios infinitos.
- **Documento de Google:** URL structure best practices for Google Search
- **Cómo se comprueba:** Rastreador; revisión de enlaces internos.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/url-structure)

## Enlaces rastreables

### LK-01 · Enlaces rastreables (alto)

- **Criterio:** Navegación, tarjetas de producto y paginación usan <a href> con una URL real; no se navega con onClick, button o span. Cada página importante recibe enlace desde al menos otra, no solo desde el buscador o los filtros.
- **Especificación:** Google sigue los <a> que tienen href; evitar javascript: y routerLink sin href. Cita: «Every page you care about should have a link from at least one other page».
- **Documento de Google:** Link best practices for Google
- **Cómo se comprueba:** Lighthouse crawlable-anchors; rastreo con y sin JS; Inspección de URL. (Lighthouse: `crawlable-anchors`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## Texto de enlace

### LK-02 · Texto de enlace (medio)

- **Criterio:** Texto de anclaje descriptivo, como «Ver uniformes del Colegio X» o «Descargar catálogo PDF (5 MB)». Evitar «aquí», «más», «más información», «este enlace», «enlace» y «empezar».
- **Especificación:** La lista en español de link-text en Lighthouse 13.6 incluye: click aquí, clicka aquí, pincha aquí, aquí, más, más información, este, enlace, este enlace, empezar (con y sin tilde). En imágenes que enlazan, el alt hace de texto de anclaje.
- **Documento de Google:** Link best practices; Lighthouse link-text (lista en español)
- **Cómo se comprueba:** Lighthouse link-text; revisión manual. (Lighthouse: `link-text`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/audits/seo/link-text.js)

## Enlaces a WhatsApp y externos

### LK-03 · Enlaces a WhatsApp y externos (bajo)

- **Criterio:** Los botones de WhatsApp son <a href='https://wa.me/57…?text=…'> con texto visible o aria-label descriptivo. No hace falta nofollow; usar sponsored solo en enlaces pagados.
- **Especificación:** nofollow para fuentes no confiables, sponsored para pagados, ugc para contenido de usuarios.
- **Documento de Google:** Link best practices (atributos rel)
- **Cómo se comprueba:** Inspección del DOM. (Lighthouse: `link-name`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## SEO de JavaScript (Next.js)

### JS-01 · SEO de JavaScript (Next.js) (alto)

- **Criterio:** Contenido, enlaces, title, meta description, canonical y JSON-LD vienen en el HTML servido (SSR/SSG). Las páginas inexistentes devuelven 404 real (notFound()). No servir noindex de inicio para quitarlo luego con JS. Archivos con hash en el nombre.
- **Especificación:** Fases de rastreo, renderizado e indexación. Si Google ve noindex puede no renderizar. Usar History API. Soft 404 en una SPA: redirigir a una URL que dé 404 o añadir noindex. Google cachea mucho y puede ignorar las cabeceras de caché, de ahí el hash en el nombre de archivo.
- **Documento de Google:** Understand the JavaScript SEO basics
- **Cómo se comprueba:** Inspección de URL > HTML renderizado y captura; Prueba de resultados enriquecidos; curl sin ejecutar JS.
- **Aplica cuando:** Ambos (Next.js 16).
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Límite de tamaño de Googlebot

### JS-02 · Límite de tamaño de Googlebot (medio)

- **Criterio:** El HTML, incluido el payload RSC o JSON del catálogo, y cada recurso pesan menos de 2 MB sin comprimir.
- **Especificación:** «Googlebot crawls the first 2MB of a supported file type». Para PDF el límite es 64 MB. Se mide sin compresión y lo que exceda se ignora. Cada CSS o JS tiene su propio límite.
- **Documento de Google:** Googlebot (límites aclarados el 3 feb 2026)
- **Cómo se comprueba:** curl -s URL \| wc -c (sin gzip); DevTools > Network (tamaño sin comprimir).
- **Aplica cuando:** Ambos; sobre todo listados con todo el catálogo y el PDF del Sitio 2.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/googlebot) [2](https://developers.google.com/search/updates)

## Catálogo PDF

### PDF-01 · Catálogo PDF (bajo)

- **Criterio:** Decidir si el PDF se indexa. Si se indexa: texto seleccionable (no solo imágenes), título en los metadatos y precios vigentes. Si duplica el catálogo HTML o queda desactualizado: X-Robots-Tag: noindex. El enlace indica formato y peso.
- **Especificación:** X-Robots-Tag sirve para archivos que no son HTML. Googlebot lee los primeros 64 MB de un PDF.
- **Documento de Google:** Robots meta tag / X-Robots-Tag; Googlebot
- **Cómo se comprueba:** curl -I al PDF; búsqueda site:dominio filetype:pdf.
- **Aplica cuando:** Sitio 2.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) [2](https://developers.google.com/search/docs/crawling-indexing/googlebot)

## Indexación mobile-first

### MF-01 · Indexación mobile-first (alto)

- **Criterio:** Mismo contenido, encabezados, datos estructurados, title, meta description y robots en móvil y escritorio (diseño responsive). El contenido principal no exige clics ni deslizamientos para cargarse, porque Google no interactúa con la página.
- **Especificación:** Google indexa con la versión móvil y recomienda diseño responsive. Desde el 5 jul 2024 todos los sitios se rastrean con Googlebot para smartphone; el contenido inaccesible en móvil deja de indexarse.
- **Documento de Google:** Mobile-first indexing best practices
- **Cómo se comprueba:** Inspección de URL (Googlebot smartphone) > HTML renderizado; comparar móvil y escritorio.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) [2](https://developers.google.com/search/blog/2024/06/mobile-indexing-vlast-final-final)

## HTTPS

### HT-01 · HTTPS (bloqueante)

- **Criterio:** Todo el sitio en HTTPS con certificado válido, sin contenido mixto y con redirección 301 de HTTP a HTTPS.
- **Especificación:** En Recomendaciones, is-on-https pesa 5 y redirects-http pesa 1. Google prefiere la versión HTTPS como canónica.
- **Documento de Google:** Page experience; Canonicalization; Lighthouse Recomendaciones
- **Cómo se comprueba:** Lighthouse; curl -I http://; consola sin avisos de mixed content. (Lighthouse: `is-on-https`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/page-experience) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

## Nombre del sitio en resultados

### SNM-01 · Nombre del sitio en resultados (medio)

- **Criterio:** Datos estructurados WebSite en JSON-LD solo en la página de inicio, con name, url y alternateName. El mismo nombre en el <title> de la home, en og:site_name y en el encabezado.
- **Especificación:** Obligatorias: name y url. Recomendada: alternateName, poniendo el dominio en minúsculas como último respaldo. Un solo nombre por dominio o subdominio; no aplica a subdirectorios.
- **Documento de Google:** Provide a site name to Google Search
- **Cómo se comprueba:** Validador de schema.org; Inspección de URL; ver la SERP.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/site-names)

## Favicon en resultados

### FV-01 · Favicon en resultados (medio)

- **Criterio:** <link rel='icon' href='/favicon.png'> en el head de la home. Imagen cuadrada (1:1), de al menos 8×8 px y preferiblemente más de 48×48 px (por ejemplo, 96×96 o 192×192), con URL estable y rastreable por Googlebot y Googlebot-Image.
- **Especificación:** Formatos admitidos: BMP, GIF, ICO, PNG, JPEG, PPM y TIFF; SVG y WebP no aparecen en la lista. Un favicon por hostname. Valores de rel: icon, apple-touch-icon, apple-touch-icon-precomposed y shortcut icon (este último por razones históricas). Desde el 24 oct 2024 ya no se exige un múltiplo de 48 px.
- **Documento de Google:** Define a favicon to show in search results (actualizado el 27 oct 2026)
- **Cómo se comprueba:** Código fuente; curl al favicon (200 y content-type image/*); revisar la SERP.
- **Aplica cuando:** Ambos. Si Next.js solo publica icon.svg, añadir también PNG o ICO.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/favicon-in-search) [2](https://developers.google.com/search/updates)

## Migas de pan

### BC-01 · Migas de pan (bajo)

- **Criterio:** Migas visibles y BreadcrumbList en fichas y categorías, por ejemplo: Inicio > Colegio X > Jardinera.
- **Especificación:** itemListElement es obligatorio. Cada ListItem lleva position, name e item (item es opcional en el último). Mínimo 2 ListItem. Desde el 22 ene 2025 las migas solo se muestran en escritorio.
- **Documento de Google:** Breadcrumb (BreadcrumbList) structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos (Rutas de navegación); Search Console > Mejoras.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) [2](https://developers.google.com/search/updates)

## 404 y soft 404

### ST-01 · 404 y soft 404 (alto)

- **Criterio:** Las URL inexistentes (producto eliminado, colegio inválido, ruta mal escrita) devuelven 404 o 410 con una página útil: buscador, categorías y WhatsApp. No responder 200 con «no encontrado» ni redirigir todo a la home.
- **Especificación:** Soft 404: la página parece un error o está vacía pero responde 200. Los 4xx se retiran del índice.
- **Documento de Google:** HTTP status codes; JavaScript SEO basics
- **Cómo se comprueba:** curl -I a una URL inventada; Search Console > Indexación de páginas > Soft 404; Lighthouse http-status-code. (Lighthouse: `http-status-code`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) [2](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## Productos agotados o descontinuados

### ST-02 · Productos agotados o descontinuados (medio)

- **Criterio:** Agotado temporal: mantener la URL con 200, mostrar «Agotado» y usar availability OutOfStock o BackOrder en el JSON-LD. Descontinuado: 404/410 o 301 a la categoría o a un sustituto realmente relevante.
- **Especificación:** No mostrar como disponible lo que no se puede entregar.
- **Documento de Google:** Merchant listing (valores de availability); HTTP status codes; Misrepresentation (ofertas no disponibles)
- **Cómo se comprueba:** Comparar la web con el inventario de Odoo; Prueba de resultados enriquecidos.
- **Aplica cuando:** Ambos (stock sincronizado desde Odoo).
- **Confianza:** media · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [2](https://support.google.com/merchants/answer/6150127)

## hreflang

### HL-01 · hreflang (bajo)

- **Criterio:** No hace falta: los sitios están solo en español para Colombia. Si se añade una versión en otro idioma, hreflang recíproco y autorreferente, con canonical del mismo idioma.
- **Especificación:** Google no usa hreflang ni el atributo lang para detectar el idioma. Lighthouse hreflang solo falla si hay un hreflang inválido.
- **Documento de Google:** Tell Google about localized versions of your page
- **Cómo se comprueba:** Lighthouse hreflang. (Lighthouse: `hreflang`)
- **Aplica cuando:** Solo si se crean versiones en otros idiomas.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Contenido útil y E-E-A-T

### HC-01 · Contenido útil y E-E-A-T (alto)

- **Criterio:** Contenido original de primera mano: fotos reales de cada prenda o bolsa, guía de tallas con medidas, telas, colegios atendidos, tiempos de confección y entrega, ejemplos de personalización. Dejar claro quién está detrás (tienda y equipo), cómo se hizo el contenido (si interviene IA, con revisión humana) y para qué.
- **Especificación:** «Of these aspects, trust is most important». E-E-A-T no es un factor de ranking específico. Señales de alarma: contenido hecho para buscadores, automatización masiva, fechas actualizadas sin cambios reales. Inventar identidades de autor es engaño.
- **Documento de Google:** Creating helpful, reliable, people-first content
- **Cómo se comprueba:** Revisión editorial con la autoevaluación oficial (preguntas de contenido, experiencia, página).
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## Contenido generado con IA

### HC-02 · Contenido generado con IA (medio)

- **Criterio:** Revisar a mano descripciones, titles, meta descriptions, alt y JSON-LD generados con IA. Las imágenes generadas con IA que vayan a Merchant Center llevan el metadato IPTC DigitalSourceType TrainedAlgorithmicMedia.
- **Especificación:** «critical to manually factcheck and review all AI-generated content». En Merchant Center, títulos y descripciones generados con IA deben ir etiquetados como tales.
- **Documento de Google:** Google Search's guidance on using generative AI content
- **Cómo se comprueba:** Revisión editorial; metadatos IPTC (exiftool).
- **Aplica cuando:** Ambos. En el Sitio 2, si los mockups se publican como fotos de producto.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)

## Paginación y carga incremental

### PG-01 · Paginación y carga incremental (medio)

- **Criterio:** Si hay paginación, «cargar más» o scroll infinito: cada página con URL única (?page=n), canonical propia (no hacia la página 1) y enlaces <a href> secuenciales, sin #fragmentos.
- **Especificación:** Google ya no usa rel=next/prev e ignora los fragmentos. Puede usarse el mismo título en toda la serie.
- **Documento de Google:** Pagination, incremental page loading, and their impact on Google Search
- **Cómo se comprueba:** Rastreo sin JS; Inspección de URL. (Lighthouse: `crawlable-anchors`)
- **Aplica cuando:** Ambos, si el listado pagina o carga por partes.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)

## Navegación por facetas (filtros)

### FN-01 · Navegación por facetas (filtros) (medio)

- **Criterio:** Los filtros de talla, colegio, color o precio no generan espacios rastreables infinitos: canonical a la URL base, noindex o bloqueo en robots.txt para combinaciones sin valor, y sin enlazar combinaciones aditivas ilimitadas.
- **Especificación:** El filtrado aditivo genera muchas URL casi duplicadas; bloquear con robots.txt los parámetros problemáticos.
- **Documento de Google:** URL structure (filtrado aditivo); guía de navegación por facetas (dic 2024)
- **Cómo se comprueba:** Search Console > Estadísticas de rastreo; rastreador.
- **Aplica cuando:** Ambos, si los filtros generan URL.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/url-structure) [2](https://developers.google.com/search/updates)

## Datos estructurados

### SD-00 · Datos estructurados – pautas generales (alto)

- **Criterio:** JSON-LD que marque solo contenido visible y veraz, puesto en la página que describe, con todas las propiedades obligatorias y sin bloquear esas páginas con robots.txt o noindex.
- **Especificación:** Los elementos sin propiedades obligatorias no son elegibles. Una acción manual por datos estructurados quita los resultados enriquecidos, no el ranking. No hay garantía de que se muestren.
- **Documento de Google:** General structured data guidelines; Intro to structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos: solo tipos que Google admite; un error impide la elegibilidad y una advertencia es una recomendada que falta. Validador de schema.org (validator.schema.org): sintaxis genérica, no dice si es elegible. También Inspección de URL e informes de Mejoras. En Lighthouse, structured-data es manual y no puntúa. (Lighthouse: `structured-data`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) [2](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

### SD-01 · Datos estructurados – Organization (medio)

- **Criterio:** En la home o en «Quiénes somos», Organization con el subtipo más específico (Sitio 1: ClothingStore; Sitio 2: Store o WholesaleStore) y: name (igual al nombre del sitio), url, logo (al menos 112×112 px, rastreable, legible sobre blanco), sameAs (redes y perfil), telephone con +57, email, address (PostalAddress con addressCountry CO), contactPoint (contactType customer service), y legalName y taxID (NIT) si aplica.
- **Especificación:** «There are no required properties»: todas son recomendadas. taxID debe corresponder al país de address. Usar el subtipo más específico: OnlineStore para comercio online y el subtipo de LocalBusiness para locales físicos.
- **Documento de Google:** Organization structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos (Organization/Logo); Validador de schema.org.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/organization)

### SD-02 · Datos estructurados – MerchantReturnPolicy de la organización (medio)

- **Criterio:** En la página de cambios y devoluciones: Organization.hasMerchantReturnPolicy con applicableCountry CO y returnPolicyCategory (MerchantReturnFiniteReturnWindow con merchantReturnDays, o MerchantReturnNotPermitted), más returnMethod (ReturnInStore o ReturnByMail), returnFees (FreeReturn, ReturnFeesCustomerResponsibility o ReturnShippingFees con returnShippingFeesAmount) y refundType. Como mínimo, merchantReturnLink.
- **Especificación:** Obligatorio: (applicableCountry + returnPolicyCategory, y merchantReturnDays si la ventana es finita) o merchantReturnLink. Precedencia: Content API > ajustes de Merchant Center o Search Console > marcado de producto > marcado de Organization. A nivel de organización se admite desde el 11 jun 2024.
- **Documento de Google:** Merchant return policy (MerchantReturnPolicy) structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos.
- **Aplica cuando:** Ambos, después de publicar la política visible.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/return-policy) [2](https://developers.google.com/search/blog/2024/06/structured-data-return-policies)

### SD-03 · Datos estructurados – ShippingService de la organización (medio)

- **Criterio:** En la página de envíos: Organization.hasShippingService > ShippingService con shippingConditions (shippingDestination.addressCountry CO, shippingRate en COP con value o maxValue, transitTime), fulfillmentType (FulfillmentTypeDelivery; para recogida, FulfillmentTypeCollectionPoint) y handlingTime.
- **Especificación:** Obligatorios: shippingConditions y shippingDestination.addressCountry. addressRegion solo funciona en US, AU y JP, y postalCode en AU, CA y US: para Colombia, solo el país. Los ajustes de envíos y devoluciones en Search Console prevalecen sobre el marcado.
- **Documento de Google:** Merchant shipping policy structured data (publicado el 12 nov 2025)
- **Cómo se comprueba:** Prueba de resultados enriquecidos; Search Console > Configuración > Envíos y devoluciones (si el sitio está clasificado como comercio online).
- **Aplica cuando:** Ambos (envío a domicilio).
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/shipping-policy) [2](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping)

### SD-04 · Datos estructurados – LocalBusiness (alto)

- **Criterio:** En la página de la tienda o de contacto: ClothingStore o Store con name, address (streetAddress, addressLocality Cali, addressRegion, addressCountry CO), geo (latitud y longitud con 5 decimales o más), openingHoursSpecification (días, opens, closes; 00:00–00:00 significa cerrado; validFrom y validThrough para el horario de temporada escolar), telephone +57, url y priceRange de menos de 100 caracteres. Todo idéntico al Perfil de Empresa.
- **Especificación:** Obligatorios: address y name. Recomendados: geo, openingHoursSpecification, priceRange, telephone, url, department. aggregateRating y review solo para sitios que reseñan otros negocios. Para 24 h: 00:00–23:59.
- **Documento de Google:** Local business (LocalBusiness) structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos (Empresa local); Validador de schema.org; comparar con el Perfil de Empresa.
- **Aplica cuando:** Sitio 1 (tienda física, Calle 89 # 24J-54); Sitio 2 si atiende al público.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/local-business)

### SD-05 · Datos estructurados – reseñas (alto)

- **Criterio:** No marcar aggregateRating ni review del propio negocio en LocalBusiness u Organization, ni siquiera desde un widget de reseñas de Google o Facebook. Nada de reseñas falsas, incentivadas sin divulgar o filtradas.
- **Especificación:** «If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature». Desde el 15 ene 2025 se recomienda aceptar solo calificaciones con comentario y nombre del autor; el 24 jul 2026 se añadió una pauta contra reseñas falsas o incentivadas no divulgadas. El nombre del autor debe tener menos de 100 caracteres.
- **Documento de Google:** Review snippet structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos; Search Console > Acciones manuales.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) [2](https://developers.google.com/search/updates)

### SD-06 · Datos estructurados – fragmento de producto vs ficha de comerciante (medio)

- **Criterio:** Marcar Product + Offer en cada ficha contando con los fragmentos de producto. Las fichas de comerciante exigen que el comprador pueda comprar en la página; con el cierre por WhatsApp la elegibilidad no está garantizada y Google puede verificarla.
- **Especificación:** «Only pages where a shopper can purchase a product are eligible for merchant listing experiences, not pages with links to other sites that sell the product. Google may attempt to verify merchant listing product data». Los fragmentos de producto son para otras páginas de producto.
- **Documento de Google:** Merchant listing structured data; Product snippet structured data
- **Cómo se comprueba:** Search Console > Mejoras > Fichas de comerciante y Fragmentos de productos; Prueba de resultados enriquecidos (evalúa ambos).
- **Aplica cuando:** Ambos (sin checkout propio).
- **Confianza:** media · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [2](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)

### SD-07 · Datos estructurados – Product (ficha de comerciante) (alto)

- **Criterio:** Obligatorio: name; image (varias, rastreables, que muestren el producto); offers como Offer con price mayor que 0 y priceCurrency COP. Recomendadas: availability, itemCondition NewCondition, brand.name, sku, gtin o mpn si existen, color, size, material, audience (PeopleAudience), description, url, priceValidUntil no vencido, hasMerchantReturnPolicy y shippingDetails (OfferShippingDetails con deliveryTime, shippingDestination y shippingRate).
- **Especificación:** El precio debe ser «greater than zero». Imágenes recomendadas de al menos 50.000 px de área (ancho × alto) en 16:9, 4:3 y 1:1. AggregateOffer no se admite en fichas de comerciante. Un priceValidUntil pasado puede impedir que se muestre. Valores de availability: BackOrder, Discontinued, InStock, InStoreOnly, LimitedAvailability, OnlineOnly, OutOfStock, PreOrder, PreSale, SoldOut.
- **Documento de Google:** Merchant listing structured data (actualizado el 8 sep 2026)
- **Cómo se comprueba:** Prueba de resultados enriquecidos. Las advertencias por hasMerchantReturnPolicy o shippingDetails son recomendaciones, no errores.
- **Aplica cuando:** Ambos: el Sitio 1 por talla, el Sitio 2 por referencia.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)

### SD-08 · Datos estructurados – fragmento de producto y AggregateOffer (medio)

- **Criterio:** Para «precio desde» (Sitio 2) o rangos por talla (Sitio 1): AggregateOffer con lowPrice y priceCurrency (recomendadas highPrice y offerCount). Solo es válido para fragmentos de producto. El fragmento de producto exige name y al menos uno de review, aggregateRating u offers.
- **Especificación:** Con solo offers la Prueba puede mostrar una advertencia; no inventar reseñas para quitarla.
- **Documento de Google:** Product snippet structured data
- **Cómo se comprueba:** Prueba de resultados enriquecidos.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)

### SD-09 · Datos estructurados – variantes (tallas y colores) (medio)

- **Criterio:** ProductGroup con name, productGroupID, variesBy (https://schema.org/size y/o https://schema.org/color) y hasVariant: cada variante es un Product con sku único, size, color y offers. En una sola página, cada variante se preselecciona con un parámetro (?talla=8) y la canonical apunta a la URL base.
- **Especificación:** variesBy admite color, size, suggestedAge, suggestedGender, material y pattern. «there must be only one distinct canonical URL for the overall ProductGroup». En sitios multipágina, la definición completa del ProductGroup se repite en cada página.
- **Documento de Google:** Product variant structured data (feb 2024)
- **Cómo se comprueba:** Prueba de resultados enriquecidos (variantes de producto).
- **Aplica cuando:** Sitio 1 (tallas); Sitio 2 (tamaños y colores).
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/product-variants)

### SD-10 · Datos estructurados – coherencia de precio y stock (alto)

- **Criterio:** Precio, moneda y disponibilidad idénticos en la página visible, en el JSON-LD y, si se usa, en el feed de Merchant Center. Se actualizan con cada sincronización con Odoo.
- **Especificación:** Google puede verificar los datos de la ficha. Listar como disponible lo que no se puede entregar es una oferta no disponible.
- **Documento de Google:** SD guidelines («true representation»); Merchant listing; Misrepresentation
- **Cómo se comprueba:** Comparar el DOM con el JSON-LD; diagnósticos de Merchant Center.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) [2](https://support.google.com/merchants/answer/6150127)

### SD-11 · Datos estructurados – ItemList en categorías (bajo)

- **Criterio:** No esperar un resultado enriquecido por marcar ItemList en las categorías. Priorizar el marcado de Product en las fichas.
- **Especificación:** Los carruseles de datos estructurados (beta) solo existen en el EEE, Türkiye y Sudáfrica. Google recomienda «adding markup to product pages instead of pages that list products».
- **Documento de Google:** Structured data carousels (beta); Merchant listing (pautas técnicas)
- **Cómo se comprueba:** Prueba de resultados enriquecidos.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/carousels-beta) [2](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)

### SD-12 · Datos estructurados – licencia de imágenes (bajo)

- **Criterio:** Opcional, en fotos propias: ImageObject con contentUrl y license, acquireLicensePage, creditText, creator o copyrightNotice, o bien los campos IPTC equivalentes.
- **Especificación:** Obligatorios: contentUrl y uno de creator, creditText, copyrightNotice o license. license (o Web Statement of Rights en IPTC) es necesario para la insignia «Con licencia». Si hay conflicto, prevalecen los datos estructurados sobre IPTC.
- **Documento de Google:** Image license metadata
- **Cómo se comprueba:** Prueba de resultados enriquecidos (metadatos de imagen).
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata)

### SD-13 · Datos estructurados – FAQPage y HowTo (bajo)

- **Criterio:** No añadir FAQPage ni HowTo esperando resultados enriquecidos. Conservar el marcado existente no hace daño, pero ya no produce resultado visual.
- **Especificación:** Los resultados de preguntas frecuentes dejaron de mostrarse el 7 may 2026 (aviso publicado el 8 may 2026; documentación retirada el 15 jun 2026). Antes, desde ago 2023, solo los mostraban sitios gubernamentales y de salud. HowTo dejó de mostrarse en móvil en ago 2023 y en escritorio el 13 sep 2023.
- **Documento de Google:** Changelog de Search Central; documentación de FAQ; blog «Changes to HowTo and FAQ rich results»
- **Cómo se comprueba:** La Prueba de resultados enriquecidos ya no los reporta.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [2](https://developers.google.com/search/updates) [3](https://developers.google.com/search/blog/2023/08/howto-faq-changes)

## SEO de imágenes

### IMG-01 · SEO de imágenes (medio)

- **Criterio:** Fotos de producto en <img> (o en <picture> con <img src>), nunca como fondo CSS. Nombres de archivo descriptivos (jardinera-colegio-x-frente.webp) en lugar de IMG_0001.jpg. La misma URL de imagen en todas las páginas.
- **Especificación:** «Google doesn't index CSS images». Formatos admitidos: BMP, GIF, JPEG, PNG, WebP, SVG y AVIF, con la extensión correspondiente al formato real.
- **Documento de Google:** Google Images SEO best practices
- **Cómo se comprueba:** DOM; Inspección de URL.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/google-images)

## Texto alternativo

### IMG-02 · Texto alternativo (alto)

- **Criterio:** alt descriptivo y contextual en toda imagen informativa (prenda, colegio, color, vista) y alt vacío en las decorativas, sin listas de palabras clave.
- **Especificación:** Ejemplo oficial: alt='Dalmatian puppy playing fetch' es lo mejor y el relleno de keywords es malo. Lighthouse image-alt pesa 1 en SEO y 10 en Accesibilidad.
- **Documento de Google:** Google Images SEO; WCAG 2.2 1.1.1
- **Cómo se comprueba:** Lighthouse image-alt e image-redundant-alt; revisión manual. (Lighthouse: `image-alt`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/google-images) [2](https://www.w3.org/TR/WCAG22/)

## Imágenes adaptables y formatos modernos

### IMG-03 · Imágenes adaptables y formatos modernos (medio)

- **Criterio:** srcset y sizes (next/image), formatos WebP o AVIF, width y height explícitos, resolución acorde al tamaño mostrado y relación de aspecto correcta.
- **Especificación:** En Lighthouse: image-delivery-insight no puntúa; image-size-responsive e image-aspect-ratio pesan 1 cada una en Recomendaciones; unsized-images es diagnóstico.
- **Documento de Google:** Google Images SEO; Lighthouse
- **Cómo se comprueba:** PageSpeed Insights / Lighthouse. (Lighthouse: `image-size-responsive`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/google-images) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

## Imagen LCP

### IMG-04 · Imagen LCP (alto)

- **Criterio:** La imagen principal (portada o foto de producto) no lleva loading='lazy', sí fetchpriority='high' (priority o preload en next/image), y aparece en el HTML inicial.
- **Especificación:** El insight comprueba que no se use carga diferida, que se aplique fetchpriority=high y que la solicitud se descubra en el documento inicial.
- **Documento de Google:** Lighthouse insight «Descubrimiento de solicitudes de LCP»; web.dev LCP
- **Cómo se comprueba:** PSI > Insights > Descubrimiento de solicitudes de LCP. (Lighthouse: `lcp-discovery-insight`)
- **Aplica cuando:** Ambos (en el Sitio 1, la foto de estudiantes de la portada).
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/shared/localization/locales/es-419.json) [2](https://web.dev/articles/lcp)

## Vista previa de imagen

### IMG-05 · Vista previa de imagen (bajo)

- **Criterio:** Permitir vistas previas grandes con <meta name='robots' content='max-image-preview:large'>, o simplemente no restringirlas.
- **Especificación:** max-image-preview acepta none, standard o large (hasta el ancho de la ventana).
- **Documento de Google:** Robots meta tag specifications
- **Cómo se comprueba:** Código fuente.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Imagen preferida en resultados

### IMG-06 · Imagen preferida en resultados (bajo)

- **Criterio:** Influir en la miniatura con og:image, primaryImageOfPage o la imagen del mainEntity. Evitar logos genéricos, imágenes con texto y proporciones extremas.
- **Especificación:** Google elige la imagen automáticamente; estas señales solo influyen.
- **Documento de Google:** Google Images SEO (preferred image)
- **Cómo se comprueba:** Resultados de búsqueda; código fuente.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/google-images)

## Core Web Vitals

### CWV-01 · Core Web Vitals – LCP (alto)

- **Criterio:** LCP de 2,5 s o menos en el percentil 75, medido por separado en móvil y en escritorio.
- **Especificación:** Bueno: hasta 2,5 s. Mejorable: 2,5–4,0 s. Malo: más de 4,0 s.
- **Documento de Google:** web.dev Web Vitals; About PageSpeed Insights
- **Cómo se comprueba:** PSI (datos de campo CrUX de 28 días) y Search Console > Core Web Vitals; en laboratorio, Lighthouse largest-contentful-paint (peso 25). (Lighthouse: `largest-contentful-paint`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://web.dev/articles/vitals) [2](https://web.dev/articles/lcp) [3](https://developers.google.com/speed/docs/insights/v5/about)

### CWV-02 · Core Web Vitals – INP (alto)

- **Criterio:** INP de 200 ms o menos en el percentil 75. Cargar GTM, Ads y el motor 3D de forma diferida y solo donde se usen.
- **Especificación:** Bueno: hasta 200 ms. Mejorable: 200–500 ms. Malo: más de 500 ms. INP reemplazó a FID el 12 mar 2024 y FID salió de las herramientas el 9 sep 2024. Lighthouse no mide INP al cargar la página: usa TBT (peso 30) como proxy.
- **Documento de Google:** web.dev INP; «INP is officially a Core Web Vital»
- **Cómo se comprueba:** Datos de campo en PSI; TBT en laboratorio; DevTools > Performance; insights inp-breakdown y third-parties. Probar el drawer, el selector de tallas y el diseñador 3D. (Lighthouse: `total-blocking-time`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://web.dev/articles/inp) [2](https://web.dev/blog/inp-cwv-launch)

### CWV-03 · Core Web Vitals – CLS (alto)

- **Criterio:** CLS de 0,1 o menos en el percentil 75. Reservar espacio para imágenes, banners, el contador del carrito y las fuentes.
- **Especificación:** Bueno: hasta 0,1. Mejorable: 0,1–0,25. Malo: más de 0,25.
- **Documento de Google:** web.dev CLS
- **Cómo se comprueba:** PSI; Lighthouse cumulative-layout-shift (peso 25); insight cls-culprits; DevTools. (Lighthouse: `cumulative-layout-shift`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://web.dev/articles/cls)

## Métricas de diagnóstico

### CWV-04 · Métricas de diagnóstico – TTFB y FCP (medio)

- **Criterio:** TTFB de 0,8 s o menos y FCP de 1,8 s o menos. Con servidores fuera de Colombia, apoyarse en caché, CDN o ISR para bajar el TTFB.
- **Especificación:** TTFB: malo por encima de 1,8 s; es experimental en PSI. FCP: malo por encima de 3,0 s; pesa 10 en Lighthouse. Ninguna de las dos es Core Web Vital. Ver el insight document-latency.
- **Documento de Google:** web.dev TTFB y FCP; About PageSpeed Insights
- **Cómo se comprueba:** PSI (campo y laboratorio). (Lighthouse: `first-contentful-paint`)
- **Aplica cuando:** Ambos (Vercel).
- **Confianza:** alta · **Fuentes:** [1](https://web.dev/articles/ttfb) [2](https://web.dev/articles/fcp) [3](https://developers.google.com/speed/docs/insights/v5/about)

## Datos de campo vs laboratorio

### CWV-05 · Datos de campo vs laboratorio (medio)

- **Criterio:** Interpretar bien los informes: la evaluación de CWV sale de los datos de campo de CrUX (28 días, percentil 75). Si la URL no tiene datos, PSI usa el origen completo; si el origen tampoco tiene, no muestra datos reales y solo queda el laboratorio (Lighthouse).
- **Especificación:** Aprueba si LCP, INP y CLS son buenos; si INP no tiene datos, bastan LCP y CLS. CrUX exige que la página u origen sea públicamente descubrible y «suficientemente popular» (umbral no publicado).
- **Documento de Google:** About PageSpeed Insights; CrUX methodology
- **Cómo se comprueba:** PSI.
- **Aplica cuando:** Ambos; con poco tráfico es probable que no haya datos de campo.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/speed/docs/insights/v5/about) [2](https://developer.chrome.com/docs/crux/methodology)

## Peso real de la experiencia de página

### CWV-06 · Peso real de la experiencia de página (medio)

- **Criterio:** Tratar CWV como una mejora, no como una garantía de posición.
- **Especificación:** «Core Web Vitals are used by our ranking systems». No existe una señal única de experiencia de página. «Google Search always seeks to show the most relevant content, even if the page experience is sub-par». La evaluación es principalmente por página, con algunas evaluaciones a nivel de sitio.
- **Documento de Google:** Understanding page experience in Google Search results
- **Cómo se comprueba:** No aplica (criterio de interpretación).
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/page-experience)

## Intersticiales intrusivos

### PX-01 · Intersticiales intrusivos (alto)

- **Criterio:** Ningún popup tapa el contenido al cargar (promociones, «escríbenos por WhatsApp», boletín); usar banners pequeños. Los avisos legalmente obligatorios están exentos.
- **Especificación:** «Don't obscure the entire page with interstitials». No redirigir a otra página para pedir consentimiento o datos.
- **Documento de Google:** Avoid intrusive interstitials and dialogs
- **Cómo se comprueba:** Prueba en móvil, emulado y real, al cargar y al navegar.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)

## Contenido principal distinguible

### PX-02 · Contenido principal distinguible (bajo)

- **Criterio:** Las promociones no interfieren con el contenido y el usuario distingue con facilidad el contenido principal.
- **Especificación:** Preguntas: anuncios que no distraen y contenido principal fácil de distinguir.
- **Documento de Google:** Page experience (preguntas de autoevaluación)
- **Cómo se comprueba:** Revisión visual.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/page-experience)

## Lighthouse

### LH-01 · Lighthouse – versión y categorías (medio)

- **Criterio:** Auditar con la versión vigente de Lighthouse e indicarla en el informe.
- **Especificación:** La versión 13.6.0 salió el 27 oct 2026 y, según sus notas, llegaría a PageSpeed Insights en una semana. PSI muestra Rendimiento, Accesibilidad, Recomendaciones (antes «Prácticas recomendadas») y SEO; desde la 13.3 (7 may 2026) también «Navegación con agentes», como fracción. La 13.0 (10 oct 2025) migró a insights y la 12.0 (22 abr 2024) quitó la categoría PWA.
- **Documento de Google:** Notas de versión de Lighthouse
- **Cómo se comprueba:** Pie del informe de PSI (versión de Lighthouse y de Chromium).
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.6.0) [2](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.3.0) [3](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.0.0) [4](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0)

### LH-02 · Lighthouse – categoría SEO (alto)

- **Criterio:** SEO en 100 en móvil y escritorio.
- **Especificación:** is-crawlable pesa 93/23 (≈4,04, al menos el 31 % de la categoría): si falla, reprueba la categoría. Pesan 1 cada una: document-title, meta-description, http-status-code, link-text, crawlable-anchors, robots-txt, image-alt, hreflang y canonical. structured-data es manual y no puntúa.
- **Documento de Google:** Lighthouse default-config v13.6.0
- **Cómo se comprueba:** PSI / Lighthouse. (Lighthouse: `is-crawlable`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### LH-03 · Lighthouse – Recomendaciones (medio)

- **Criterio:** Recomendaciones en 100 o cerca: sin errores de consola, sin API obsoletas y sin problemas en el panel Issues. Las etiquetas de Google Ads y GTM pueden generar errores o cookies de terceros.
- **Especificación:** Pesos: is-on-https 5, deprecations 5, third-party-cookies 5, paste-preventing-inputs 3; con peso 1, errors-in-console, inspector-issues, image-aspect-ratio, image-size-responsive, doctype, charset, redirects-http, geolocation-on-start y notification-on-start. Informativas (peso 0): csp-xss, has-hsts, origin-isolation, clickjacking-mitigation, trusted-types-xss, baseline, js-libraries y valid-source-maps.
- **Documento de Google:** Lighthouse default-config v13.6.0
- **Cómo se comprueba:** PSI / Lighthouse; consola de DevTools. (Lighthouse: `third-party-cookies`)
- **Aplica cuando:** Ambos; el Sitio 1 lleva GTM y la etiqueta de Google Ads.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### LH-04 · Lighthouse – Rendimiento (medio)

- **Criterio:** Rendimiento de 90 o más en móvil como meta.
- **Especificación:** Puntaje = FCP 10 % + SI 10 % + LCP 25 % + TBT 30 % + CLS 25 %. INP pesa 0 (solo en modo timespan). Insights y diagnósticos no puntúan. De 90 a 100 es bueno, de 50 a 89 mejorable y menos de 50 malo.
- **Documento de Google:** Lighthouse default-config v13.6.0; About PSI
- **Cómo se comprueba:** PSI (mediana de varias ejecuciones).
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js) [2](https://developers.google.com/speed/docs/insights/v5/about)

### LH-05 · Lighthouse – Navegación con agentes (bajo)

- **Criterio:** Opcional: revisar esta categoría experimental sin sacrificar nada por ella.
- **Especificación:** Categoría en desarrollo que se muestra como fracción. Auditorías: agent-accessibility-tree, webmcp-form-coverage, webmcp-registered-tools, webmcp-schema-validity, cumulative-layout-shift, llms-txt y ard-schema. Para llms.txt, un 404 cuenta como «no aplica»; un error de servidor o una respuesta de más de 2 s cuenta como fallo. No influye en Google Search.
- **Documento de Google:** Lighthouse 13.3; documentación de llms-txt; issue 17082
- **Cómo se comprueba:** PSI. (Lighthouse: `llms-txt`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.3.0) [2](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt) [3](https://github.com/GoogleChrome/lighthouse/issues/17082)

## UX retail

### UX-01 · UX retail – llamada a la acción (alto)

- **Criterio:** El CTA principal se ve en móvil sin desplazarse, es descriptivo y se distingue de las promociones: «Ver uniformes por colegio», «Pedir por WhatsApp», «Cotizar».
- **Especificación:** «Feature your primary calls-to-action in your most prominent site space».
- **Documento de Google:** Principles of Mobile Site Design #1 y #4; Ecommerce playbook (home)
- **Cómo se comprueba:** Revisión en móvil de 360 a 412 px.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) [2](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf)

### UX-02 · UX retail – navegación (medio)

- **Criterio:** Menú corto y consolidado (hamburguesa y carrito), con categorías por colegio o tipo ordenadas por demanda. El logo lleva al inicio. Botón de llamada y localizador de tienda si las llamadas o las visitas importan.
- **Especificación:** Opciones del menú en una sola pantalla; subcategorías en orden alfabético.
- **Documento de Google:** Principles #2 y #3; Ecommerce playbook (menú)
- **Cómo se comprueba:** Revisión manual.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) [2](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf)

### UX-03 · UX retail – búsqueda y filtros (medio)

- **Criterio:** Búsqueda visible arriba, con autosugerencias y corrección ortográfica, que nunca devuelva cero resultados. Filtros por colegio, talla, tamaño y precio.
- **Especificación:** «make sure users can't filter a search to return zero results».
- **Documento de Google:** Principles #5 a #8; Mobile Retail Principles #4; Ecommerce playbook (búsqueda)
- **Cómo se comprueba:** Probar búsquedas con errores de escritura.
- **Aplica cuando:** Ambos, según el tamaño del catálogo.
- **Confianza:** alta · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) [2](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf)

### UX-04 · UX retail – ficha de producto (alto)

- **Criterio:** Precio visible sin desplazarse; tallas disponibles y agotadas bien diferenciadas; guía de tallas; fotos ampliables con zoom que controla el usuario; costo y plazo de envío en la propia ficha; disponibilidad en tienda; propuesta de valor (cambios, envío, tienda física).
- **Especificación:** Ejemplo oficial: que se vea que la talla M está agotada ahora, no que nunca existió.
- **Documento de Google:** Mobile Retail Principles #6, #7, #9, #10 y #25; Principles #21; Ecommerce playbook
- **Cómo se comprueba:** Revisión manual en móvil.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) [2](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf)

### UX-05 · UX retail – carrito y pedido (alto)

- **Criterio:** Al agregar, confirmación visible sin sacar al usuario de la página. Carrito editable (cantidad, talla, eliminar). Resumen completo antes de abrir WhatsApp: prendas, tallas, precios, total, entrega y pago. El mensaje de WhatsApp coincide con ese resumen.
- **Especificación:** «Don't redirect into checkout after adding to cart».
- **Documento de Google:** Mobile Retail Principles #14, #15 y #20; Ecommerce playbook (conversión)
- **Cómo se comprueba:** Recorrer el flujo completo en móvil.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) [2](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf)

### UX-06 · UX retail – atención al cliente (alto)

- **Criterio:** Teléfono (enlace tel:), WhatsApp, correo, dirección y horario visibles en el encabezado o el pie y en la página de contacto, en el mismo orden en todas las páginas.
- **Especificación:** Los usuarios buscan ayuda primero al pie de la página.
- **Documento de Google:** Mobile Retail Principles #24; Directrices para evaluadores 2.5.3; WCAG 3.2.6
- **Cómo se comprueba:** Revisión manual en varias plantillas.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) [2](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf)

### UX-08 · UX retail – sin carruseles automáticos ni intersticiales (medio)

- **Criterio:** Quitar los carruseles que rotan solos en la home y usar banners descartables en lugar de intersticiales de página completa.
- **Especificación:** «Remove automatic carousels»; «Don't use full page interstitials».
- **Documento de Google:** Ecommerce playbook (home)
- **Cómo se comprueba:** Revisión manual.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf)

### UX-09 · UX retail – permisos (bajo)

- **Criterio:** No pedir ubicación ni notificaciones al cargar la página; pedirlos en contexto y explicando para qué.
- **Especificación:** En Recomendaciones, geolocation-on-start y notification-on-start pesan 1 cada una.
- **Documento de Google:** Principles #25; Mobile Retail Principles #23; Lighthouse
- **Cómo se comprueba:** Lighthouse. (Lighthouse: `geolocation-on-start`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf)

### UX-10 · UX retail – una sola ventana y explorar sin registro (bajo)

- **Criterio:** Explorar, ver precios y armar el pedido sin cuenta (ya se cumple). Los CTA se quedan en la misma ventana; como WhatsApp abre otra app o pestaña, avisarlo con un ícono o texto.
- **Especificación:** «Ensure your calls-to-action stay in the same browser window».
- **Documento de Google:** Principles #9, #10 y #23
- **Cómo se comprueba:** Revisión manual.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf)

## UX móvil

### UX-07 · UX móvil – sin zoom (alto)

- **Criterio:** Diseño móvil completo y texto legible sin pellizcar. Meta viewport width=device-width, initial-scale=1, sin user-scalable=no ni maximum-scale menor que 5.
- **Especificación:** En Accesibilidad, meta-viewport pesa 10.
- **Documento de Google:** Principles #19 y #20; Lighthouse meta-viewport y viewport-insight
- **Cómo se comprueba:** Lighthouse meta-viewport y viewport-insight. (Lighthouse: `meta-viewport`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

## Accesibilidad

### A11Y-01 · Accesibilidad – contraste de texto (alto)

- **Criterio:** Texto normal con contraste de 4,5:1 o más; texto grande (18 pt, unos 24 px, o 14 pt en negrita, unos 18,66 px) con 3:1 o más. Revisar texto blanco sobre fotos, colores de marca y precios en gris.
- **Especificación:** «a contrast ratio of at least 4.5:1»; 3:1 para texto grande. En Lighthouse, color-contrast pesa 7.
- **Documento de Google:** WCAG 2.2, 1.4.3 Contraste (mínimo), nivel AA
- **Cómo se comprueba:** Lighthouse color-contrast; selector de contraste de DevTools; axe. (Lighthouse: `color-contrast`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-02 · Accesibilidad – contraste no textual (medio)

- **Criterio:** Bordes de campos, íconos (carrito, menú, +/−) e indicadores de foco con contraste de 3:1 o más frente a lo que los rodea.
- **Especificación:** «at least 3:1 against adjacent color(s)».
- **Documento de Google:** WCAG 2.2, 1.4.11, nivel AA
- **Cómo se comprueba:** Herramienta de contraste manual.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-03 · Accesibilidad – tamaño de objetivos táctiles (alto)

- **Criterio:** Mínimo de 24×24 CSS px o espaciado equivalente (WCAG 2.5.8 AA). Recomendado por Material 3 y Android: 48×48 dp con 8 dp o más de separación. Aplica a selectores de talla, botones +/−, cerrar el drawer e íconos de redes.
- **Especificación:** Excepciones de WCAG: espaciado (un círculo de 24 px que no toque otro objetivo), control equivalente, objetivo dentro de un texto, control del navegador y presentación esencial. M3: 48×48 dp equivalen a unos 9 mm. Lighthouse target-size (peso 7) aplica el criterio de 24 px; la antigua auditoría tap-targets de 48 px desapareció en la 12.0.
- **Documento de Google:** WCAG 2.2, 2.5.8 Tamaño del objetivo (mínimo); Material Design 3 Accessibility basics
- **Cómo se comprueba:** Lighthouse target-size; medir en DevTools. (Lighthouse: `target-size`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/) [2](https://m3.material.io/foundations/accessible-design/accessibility-basics) [3](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0)

### A11Y-04 · Accesibilidad – foco visible y no oculto (alto)

- **Criterio:** Indicador de foco visible en todos los controles (2.4.7 AA). El elemento con foco nunca queda tapado por completo por el encabezado fijo, la barra del carrito o un banner (2.4.11 AA). Buena práctica adicional: 2.4.13 AAA.
- **Especificación:** 2.4.11: el componente con foco «is not entirely hidden due to author-created content». 2.4.13 (AAA): un indicador al menos tan grande como un perímetro de 2 CSS px y con contraste de 3:1.
- **Documento de Google:** WCAG 2.2, 2.4.7, 2.4.11 y 2.4.13
- **Cómo se comprueba:** Navegar con Tab en móvil y en escritorio.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-05 · Accesibilidad – teclado y foco (alto)

- **Criterio:** Todo se puede operar con teclado (2.1.1 A): menú, drawer, selector de talla, carrito, diseñador 3D y galería. Sin trampas de foco y con un orden lógico (2.4.3 A). Al abrir el drawer el foco entra en él y al cerrarlo vuelve a donde estaba.
- **Especificación:** focus-traps, logical-tab-order y managed-focus son manuales y no puntúan. tabindex mayor que 0 sí penaliza (peso 7).
- **Documento de Google:** WCAG 2.2; auditorías manuales de Lighthouse
- **Cómo se comprueba:** Prueba usando solo el teclado. (Lighthouse: `tabindex`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### A11Y-06 · Accesibilidad – movimientos de arrastre (alto)

- **Criterio:** Diseñador 3D: mover, rotar o escalar el logo también se puede hacer con un solo puntero y sin arrastrar (botones o campos numéricos).
- **Especificación:** Toda función de arrastre «can be achieved by a single pointer without dragging», salvo que el arrastre sea esencial.
- **Documento de Google:** WCAG 2.2, 2.5.7 Movimientos de arrastre, nivel AA
- **Cómo se comprueba:** Usar el diseñador solo con toques, clics y teclado.
- **Aplica cuando:** Sitio 2.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-07 · Accesibilidad – ayuda consistente (medio)

- **Criterio:** Los mecanismos de ayuda (WhatsApp, teléfono, contacto) aparecen en el mismo orden relativo en todas las páginas.
- **Especificación:** Cubre datos de contacto humano, mecanismos de contacto humano, opciones de autoayuda y contactos automatizados.
- **Documento de Google:** WCAG 2.2, 3.2.6 Ayuda consistente, nivel A
- **Cómo se comprueba:** Comparar plantillas.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-08 · Accesibilidad – entrada redundante (bajo)

- **Criterio:** No pedir dos veces el mismo dato en un mismo proceso (por ejemplo, nombre o colegio en el carrito y otra vez en el mensaje); autocompletarlo u ofrecerlo para seleccionar.
- **Especificación:** La información ya ingresada debe llenarse sola o estar disponible para seleccionarla.
- **Documento de Google:** WCAG 2.2, 3.3.7 Entrada redundante, nivel A
- **Cómo se comprueba:** Revisión del flujo.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-09 · Accesibilidad – autenticación accesible (medio)

- **Criterio:** El login de /admin no exige pruebas cognitivas sin alternativa y permite gestores de contraseñas y pegar.
- **Especificación:** Las pruebas cognitivas solo valen con alternativa, mecanismo de ayuda, reconocimiento de objetos o contenido personal. paste-preventing-inputs pesa 3 en Recomendaciones.
- **Documento de Google:** WCAG 2.2, 3.3.8 nivel AA; Lighthouse paste-preventing-inputs
- **Cómo se comprueba:** Pegar la contraseña y usar el autocompletado. (Lighthouse: `paste-preventing-inputs`)
- **Aplica cuando:** Sitio 2 (/admin).
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-10 · Accesibilidad – idioma de la página (alto)

- **Criterio:** <html lang='es-CO'> (o 'es'); los fragmentos en otro idioma llevan su propio lang.
- **Especificación:** html-has-lang y html-lang-valid pesan 7 cada una. Google no usa lang para detectar el idioma, pero WCAG lo exige.
- **Documento de Google:** WCAG 2.2, 3.1.1 (A) y 3.1.2 (AA)
- **Cómo se comprueba:** Lighthouse. (Lighthouse: `html-has-lang`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/) [2](https://developers.google.com/search/docs/specialty/international/localized-versions)

### A11Y-11 · Accesibilidad – nombres accesibles (alto)

- **Criterio:** Los botones que solo tienen ícono (carrito, menú, cerrar, +/−, compartir), los enlaces, los campos (buscador, cantidad) y los select tienen nombre accesible (texto visible, label o aria-label), y ese nombre contiene el texto visible.
- **Especificación:** button-name, label y select-name pesan 10; link-name pesa 7.
- **Documento de Google:** WCAG 2.2, 4.1.2 y 2.5.3 (A); Lighthouse
- **Cómo se comprueba:** Lighthouse; lector de pantalla (TalkBack o VoiceOver). (Lighthouse: `button-name`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/) [2](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### A11Y-12 · Accesibilidad – estructura (medio)

- **Criterio:** Encabezados y etiquetas descriptivos (2.4.6 AA), estructura determinable por programa (1.3.1 A), un landmark main y listas bien formadas.
- **Especificación:** heading-order pesa 3, landmark-one-main 3, y list y listitem 7.
- **Documento de Google:** WCAG 2.2; Lighthouse
- **Cómo se comprueba:** Lighthouse; HeadingsMap. (Lighthouse: `landmark-one-main`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-13 · Accesibilidad – saltar al contenido (medio)

- **Criterio:** Enlace «Saltar al contenido» enfocable al comienzo de la página.
- **Especificación:** bypass (peso 7) pasa si hay un encabezado, un enlace de salto o un landmark; skip-link (peso 3) exige que el enlace se pueda enfocar.
- **Documento de Google:** WCAG 2.2, 2.4.1 Evitar bloques, nivel A; Lighthouse
- **Cómo se comprueba:** Pulsar Tab desde la barra de direcciones. (Lighthouse: `bypass`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-14 · Accesibilidad – reflow (alto)

- **Criterio:** Sin scroll horizontal a 320 CSS px de ancho: tablas de tallas, carruseles, drawer.
- **Especificación:** Ancho equivalente a 320 CSS px; alto de 256 CSS px para contenido con scroll horizontal.
- **Documento de Google:** WCAG 2.2, 1.4.10 Reflow, nivel AA
- **Cómo se comprueba:** DevTools a 320 px, o zoom al 400 % en una ventana de 1280 px.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-15 · Accesibilidad – redimensionar texto (alto)

- **Criterio:** El texto se amplía al 200 % sin perder contenido ni funciones, y el zoom no está bloqueado.
- **Especificación:** «up to 200 percent without loss of content or functionality».
- **Documento de Google:** WCAG 2.2, 1.4.4, nivel AA
- **Cómo se comprueba:** Zoom del navegador al 200 %; Lighthouse meta-viewport. (Lighthouse: `meta-viewport`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-16 · Accesibilidad – mensajes de estado (medio)

- **Criterio:** Mensajes como «Producto agregado», «Talla agotada» o un error al cargar el logo se anuncian con role='status' o aria-live sin mover el foco.
- **Especificación:** Los mensajes de estado deben poder presentarse sin recibir el foco.
- **Documento de Google:** WCAG 2.2, 4.1.3, nivel AA
- **Cómo se comprueba:** Lector de pantalla.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-17 · Accesibilidad – propósito de los enlaces (medio)

- **Criterio:** Cada enlace se entiende por su texto o su contexto. Evitar varios «Ver más» idénticos que van a destinos distintos.
- **Especificación:** identical-links-same-purpose pesa 0; link-text pertenece a SEO.
- **Documento de Google:** WCAG 2.2, 2.4.4 (A); Lighthouse
- **Cómo se comprueba:** Lighthouse; lista de enlaces del lector de pantalla. (Lighthouse: `link-text`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-18 · Accesibilidad – espaciado de texto (bajo)

- **Criterio:** No se pierde nada al aplicar interlineado de 1,5, espacio entre párrafos de 2×, entre letras de 0,12× y entre palabras de 0,16×.
- **Especificación:** Valores normativos de 1.4.12.
- **Documento de Google:** WCAG 2.2, 1.4.12, nivel AA
- **Cómo se comprueba:** Bookmarklet de espaciado de texto.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://www.w3.org/TR/WCAG22/)

### A11Y-19 · Accesibilidad – iframes (medio)

- **Criterio:** El iframe del mapa de Google o de un video tiene un title descriptivo.
- **Especificación:** Peso 7.
- **Documento de Google:** Lighthouse frame-title
- **Cómo se comprueba:** Lighthouse. (Lighthouse: `frame-title`)
- **Aplica cuando:** Donde haya un mapa o video embebido.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### A11Y-20 · Accesibilidad – tipografía legible (bajo)

- **Criterio:** Tamaños de letra legibles en móvil; como referencia práctica, cuerpo de texto de unos 16 px.
- **Especificación:** Lighthouse ya no tiene la auditoría font-size (se eliminó en la 13.0, oct 2025). Los 16 px son una práctica habitual, no un umbral de Google.
- **Documento de Google:** Ecommerce playbook («Use legible font sizes»); notas de Lighthouse 13.0
- **Cómo se comprueba:** Revisión visual.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) [2](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.0.0)

## Señales de confianza

### TR-01 · Señales de confianza – quién es responsable (alto)

- **Criterio:** Página «Quiénes somos / Contacto» con nombre comercial y razón social, NIT, dirección física, teléfono, WhatsApp, correo, horario y mapa, enlazada desde el pie de todas las páginas.
- **Especificación:** «Contact information and customer service information are extremely important for websites that handle money, such as stores». «Pages that offer payment functionality or process other types of financial transactions should receive a Low rating if there is an unsatisfying amount of customer service information or contact information».
- **Documento de Google:** Directrices para evaluadores de calidad (11 sep 2025), 2.5.2 y 2.5.3
- **Cómo se comprueba:** Revisión como lo haría un evaluador: desde la home, buscar «Contacto» o «Atención al cliente».
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf)

### TR-02 · Señales de confianza – políticas de la tienda (bloqueante)

- **Criterio:** Páginas visibles sobre formas y momento de pago (transferencia, pago en tienda), cambios y devoluciones (plazo, condiciones, quién paga el envío, reembolso), envíos (cobertura, costo, plazos) y garantía. Enlazadas desde el pie, la ficha y el carrito.
- **Especificación:** El evaluador busca «the store's policies on payment, exchanges, and returns». Merchant Center: «Even if you don't offer returns or refunds, still state your policy explicitly».
- **Documento de Google:** Directrices para evaluadores 2.5.3; Merchant Center guidelines; Misrepresentation
- **Cómo se comprueba:** Revisión manual; diagnóstico de Merchant Center por falta de política de devoluciones.
- **Aplica cuando:** Ambos (venta a distancia con envío a domicilio).
- **Confianza:** alta · **Fuentes:** [1](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf) [2](https://support.google.com/merchants/answer/6363310)

### TR-03 · Señales de confianza – precio total (alto)

- **Criterio:** Antes de enviar el pedido se muestra el precio final en COP (con IVA incluido o aclarado), el costo de envío y de devolución, los cargos de personalización y los mínimos de compra al por mayor.
- **Especificación:** Prohibido: «Not disclosing the total price, including all taxes, fees, and surcharges» y «Not disclosing all applicable shipping costs, including those for returns». Es una falta grave: suspensión sin aviso previo.
- **Documento de Google:** Merchant Center Misrepresentation (dishonest pricing); Google Ads Misrepresentation
- **Cómo se comprueba:** Revisar fichas, carrito y el mensaje de WhatsApp generado.
- **Aplica cuando:** Ambos; mínimos al por mayor en el Sitio 2.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/merchants/answer/6150127) [2](https://support.google.com/adspolicy/answer/6020955)

### TR-04 · Señales de confianza – ofertas disponibles (alto)

- **Criterio:** No mostrar como disponibles prendas sin stock ni precios desactualizados (sincronización con Odoo). Todo «precio desde» corresponde a una variante real.
- **Especificación:** «Listing items as available when you lack the capability to fulfill the orders». Primero hay una advertencia con al menos 7 días antes de suspender.
- **Documento de Google:** Misrepresentation (unavailable offers)
- **Cómo se comprueba:** Comparar la web con el inventario.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/merchants/answer/6150127)

### TR-05 · Señales de confianza – ubicación real (alto)

- **Criterio:** Declarar la ubicación real del negocio y desde dónde se despacha.
- **Especificación:** «Hiding, omitting, or misrepresenting material details about your actual business location»; «Intentionally hiding the actual location from which your products are shipped».
- **Documento de Google:** Misrepresentation (unacceptable business practices)
- **Cómo se comprueba:** Revisión de las páginas de contacto y envíos.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/merchants/answer/6150127)

### TR-06 · Señales de confianza – reputación (medio)

- **Criterio:** Reseñas reales en el Perfil de Empresa y en redes, con respuestas del negocio. Enlazar al perfil (sameAs y botón «Escribir una reseña»).
- **Especificación:** La reputación se basa en la experiencia de usuarios reales y en la opinión de expertos.
- **Documento de Google:** Directrices para evaluadores 3.3 (la investigación de reputación es obligatoria en toda tarea de calidad de página); How to improve local ranking
- **Cómo se comprueba:** Buscar la marca seguida de «opiniones» o «reseñas».
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf) [2](https://support.google.com/business/answer/7091)

### TR-07 · Señales de confianza – YMYL y menores (medio)

- **Criterio:** Clasificar bien: comprar uniformes o bolsas no es YMYL (es equiparable al ejemplo «Purchasing pencils»), pero manejar dinero exige estándares de confianza de tienda. La publicidad personalizada no llega a menores de 18. La autorización para publicar fotos de estudiantes es un asunto legal local que no se evaluó aquí.
- **Especificación:** «Users under the age of 18 are not eligible for personalized advertising of any kind».
- **Documento de Google:** Directrices para evaluadores 2.3; Google Ads personalized advertising policy
- **Cómo se comprueba:** No aplica (criterio de clasificación).
- **Aplica cuando:** Ambos; el Sitio 1 vende prendas para menores.
- **Confianza:** alta · **Fuentes:** [1](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf) [2](https://support.google.com/adspolicy/answer/143465)

## Merchant Center

### MC-01 · Merchant Center – compra directa (bloqueante)

- **Criterio:** Los listados gratuitos y Shopping online exigen que el producto se pueda comprar en la tienda online y que el usuario agregue al carrito y complete el checkout. Si el pedido solo se cierra por WhatsApp, lo más probable es que se marque «Users cannot complete purchase». Alternativas: listados locales gratuitos con inventario de la tienda física (Colombia es elegible) o no usar Merchant Center hasta tener checkout.
- **Especificación:** «The products that you promote in Shopping need to be available for purchase through your online store». «Make sure users can successfully add products to the cart and fully complete the checkout process».
- **Documento de Google:** Merchant Center guidelines; Editorial & professional requirements; Local inventory ads and free local listings
- **Cómo se comprueba:** Merchant Center > Diagnósticos; revisión de la página de destino.
- **Aplica cuando:** Si se conecta Merchant Center (ninguno de los dos tiene checkout).
- **Confianza:** media · **Fuentes:** [1](https://support.google.com/merchants/answer/6363310) [2](https://support.google.com/merchants/answer/6150244) [3](https://support.google.com/merchants/answer/3057972)

### MC-02 · Merchant Center – requisitos del sitio (alto)

- **Criterio:** Contacto claro (correo o teléfono que coincida con la cuenta), política de devoluciones explícita, datos personales solo en páginas HTTPS, al menos un medio de pago convencional, nada de texto o imágenes de relleno, enlaces que funcionan, productos visibles sin login e idioma admitido.
- **Especificación:** Problemas típicos: «Website needs improvement», «Insufficient contact information», «Missing return and refund policy», «Login required».
- **Documento de Google:** Merchant Center guidelines; Editorial & professional requirements
- **Cómo se comprueba:** Merchant Center.
- **Aplica cuando:** Si se usa Merchant Center.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/merchants/answer/6363310) [2](https://support.google.com/merchants/answer/6150244)

## Google Ads

### ADS-01 · Google Ads – página de destino (alto)

- **Criterio:** La página de destino carga sin errores HTTP para AdsBot en móvil y escritorio y es rastreable por AdsBot: AdsBot ignora el user-agent * de robots.txt, así que no bloquear AdsBot-Google de forma explícita. Mismo dominio que la URL visible, sin redirigir a otro dominio, con contenido original y navegación fácil.
- **Especificación:** Tipos de incumplimiento: Destination not working, mismatch, not crawlable, not accessible, experience e insufficient original content. Advertencia con al menos 7 días antes de suspender.
- **Documento de Google:** Google Ads Destination requirements; Google special-case crawlers
- **Cómo se comprueba:** Google Ads > Políticas; prueba en móvil; robots.txt.
- **Aplica cuando:** Sitio 1 (Google Ads activo); Sitio 2 si anuncia.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/adspolicy/answer/6368661) [2](https://developers.google.com/crawling/docs/crawlers-fetchers/google-special-case-crawlers)

### ADS-02 · Google Ads – tergiversación (alto)

- **Criterio:** El nombre del negocio coincide con el anunciado, los precios y costos están claros, las ofertas existen en la página de destino y no hay diseño engañoso.
- **Especificación:** Unacceptable business practices y coordinated deceptive practices son faltas graves: suspensión sin aviso. También cubre dishonest pricing, unavailable offers, misleading representation y clickbait.
- **Documento de Google:** Google Ads Misrepresentation policy
- **Cómo se comprueba:** Comparar anuncio y página de destino.
- **Aplica cuando:** Sitio 1 (y el Sitio 2 si anuncia).
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/adspolicy/answer/6020955)

## Política de privacidad para remarketing (Google Ads)

### PRV-01 · Política de privacidad para remarketing (Google Ads) (bloqueante)

- **Criterio:** Publicar una política de privacidad, enlazada desde el pie, que explique: el uso de datos para publicidad en línea; que terceros, incluido Google, muestran anuncios en otros sitios; que usan cookies o identificadores para mostrar anuncios según visitas anteriores; y cómo excluirse (Configuración de anuncios de Google, página de exclusión de la NAI o ajustes del dispositivo).
- **Especificación:** Contenidos obligatorios citados por Google. Las listas de remarketing que no cumplen se desactivan.
- **Documento de Google:** Google Ads Help: What to include in your privacy policy for your data segments; Personalized advertising policy; Data collection and use
- **Cómo se comprueba:** Revisar /privacidad y su enlace en el pie; Google Ads > Políticas; Tag Assistant para confirmar el remarketing.
- **Aplica cuando:** Sitio 1 (gtag de Google Ads con remarketing). Hoy no tiene política de privacidad.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/google-ads/answer/2549063) [2](https://support.google.com/adspolicy/answer/143465) [3](https://support.google.com/adspolicy/answer/6020956)

## Términos de Google Analytics

### PRV-02 · Términos de Google Analytics – privacidad (alto)

- **Criterio:** Con GA4 activo: política de privacidad publicada que avise del uso de cookies o identificadores, divulgue el uso de Google Analytics y cómo recopila y procesa datos (por ejemplo, con un enlace a «Cómo usa Google la información de sitios o apps que usan sus servicios»). No enviar datos personales identificables. Pedir consentimiento donde la ley lo exija.
- **Especificación:** «You must post a Privacy Policy and that Privacy Policy must provide notice of Your use of cookies»; «You must disclose the use of Google Analytics, and how it collects and processes data».
- **Documento de Google:** Términos de servicio de Google Analytics, sección 7 Privacy (actualizados el 15 may 2023)
- **Cómo se comprueba:** Revisar la política; Tag Assistant o Network para saber si GA carga.
- **Aplica cuando:** Sitio 2 cuando la variable de GA4 esté activa; Sitio 1 si GTM carga GA4.
- **Confianza:** alta · **Fuentes:** [1](https://marketingplatform.google.com/about/analytics/terms/us/)

## Funciones publicitarias de Analytics

### PRV-03 · Funciones publicitarias de Analytics (alto)

- **Criterio:** Si se activan (remarketing con GA, informes demográficos e intereses, servicios integrados): divulgar qué funciones se usan, el uso de cookies propias y de terceros y cómo excluirse.
- **Especificación:** En el EEE, Reino Unido y Suiza además aplica la política de consentimiento de usuarios de la UE. No identificar usuarios ni cruzar datos personales sin un consentimiento previo y explícito.
- **Documento de Google:** Policy requirements for Google Analytics Advertising Features
- **Cómo se comprueba:** GA4 > Administrar > Recopilación de datos; revisar la política.
- **Aplica cuando:** Ambos, si se activan.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/analytics/answer/2700409)

## Modo de consentimiento v2

### CM-01 · Modo de consentimiento v2 (medio)

- **Criterio:** Google lo exige por política solo para usuarios del EEE, Reino Unido y Suiza (política de consentimiento de la UE, con CMP certificada para anuncios). Para tráfico colombiano no es requisito de Google, aunque la ley local puede pedir autorización (no evaluado aquí). Si se implementa, usar ad_storage, analytics_storage, ad_user_data y ad_personalization.
- **Especificación:** Desde el 15 jun 2026, en propiedades de GA vinculadas a Ads, Consent Mode es el único control de los datos que van a Ads y Google Signals deja de controlarlos. ad_personalization pasará a ser el control exclusivo de personalización «later in 2026».
- **Documento de Google:** EU user consent policy; Consent mode (Google Ads Help); Updates to Google Analytics Data Controls
- **Cómo se comprueba:** Tag Assistant > Consent; parámetros gcs y gcd en Network.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://www.google.com/about/company/user-consent-policy/) [2](https://support.google.com/google-ads/answer/10000067) [3](https://support.google.com/analytics/answer/17016975)

## Seguimiento de conversiones

### CONV-01 · Seguimiento de conversiones (alto)

- **Criterio:** La conversión de Google Ads y el evento de GA4 se disparan con el clic real en el botón de WhatsApp o al enviar el pedido, nunca en cada carga de página. Usar la opción Clic en lugar de Carga de página y contar «Una» conversión por clic, porque son leads.
- **Especificación:** «Every» para ventas y «One» para leads. Una etiqueta de conversión en el layout dispara en todas las páginas e infla las conversiones.
- **Documento de Google:** Track clicks on your website as conversions; About conversion counting options
- **Cómo se comprueba:** Vista previa de GTM o Tag Assistant: la conversión solo aparece tras el clic; Google Ads > Diagnóstico de conversiones.
- **Aplica cuando:** Sitio 1 (y el Sitio 2 si anuncia).
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/google-ads/answer/6331304) [2](https://support.google.com/google-ads/answer/3438531)

## Eventos de GA4

### CONV-02 · Eventos de GA4 (medio)

- **Criterio:** Usar los eventos recomendados: view_item_list, select_item, view_item, add_to_cart, remove_from_cart, view_cart y generate_lead (al enviar el pedido por WhatsApp, con currency COP y value). share para los mockups. file_download del PDF lo mide la medición mejorada. Marcar generate_lead como evento clave.
- **Especificación:** items necesita item_id o item_name; currency es obligatorio si se envía value. Los clics salientes a wa.me se registran como evento click con outbound=true.
- **Documento de Google:** GA4 recommended events reference; Enhanced measurement events
- **Cómo se comprueba:** GA4 DebugView; Tag Assistant.
- **Aplica cuando:** Ambos, si hay GA4.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) [2](https://support.google.com/analytics/answer/9216061)

## Conversiones mejoradas

### CONV-03 · Conversiones mejoradas (bajo)

- **Criterio:** No implementarlas sin datos del cliente: necesitan correo, teléfono o nombre capturados al convertir y cifrados con SHA256.
- **Especificación:** Existen las de web y las de leads; ambas dependen de datos propios del cliente.
- **Documento de Google:** About enhanced conversions
- **Cómo se comprueba:** No aplica.
- **Aplica cuando:** Ambos (no hay formularios).
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/google-ads/answer/9888656)

## Instalación de GTM

### TAG-01 · Instalación de GTM (alto)

- **Criterio:** Script de GTM lo más arriba posible en el <head> y <noscript> justo después de abrir <body>. No cargar además un gtag.js en el código con el mismo ID de Ads o GA, para no contar doble: una sola vía de instalación.
- **Especificación:** La duplicación cuenta doble y Tag Assistant la reporta.
- **Documento de Google:** Ayuda de Tag Manager (instalación); Tag Diagnostics
- **Cómo se comprueba:** Tag Assistant; DevTools > Network (gtag/js?id= repetido); vista previa de GTM.
- **Aplica cuando:** Sitio 1 (GTM más gtag de Ads).
- **Confianza:** media · **Fuentes:** [1](https://support.google.com/tagmanager/answer/14842164) [2](https://support.google.com/tagmanager/answer/14681508)

## Perfil de Empresa

### GBP-01 · Perfil de Empresa – nombre (bloqueante)

- **Criterio:** El nombre real tal como aparece en el letrero, el sitio y la papelería, sin palabras clave, ciudad, eslogan ni teléfono.
- **Especificación:** «Including unnecessary information in your business name isn't permitted».
- **Documento de Google:** Guidelines for representing your business on Google
- **Cómo se comprueba:** Comparar el perfil con el letrero.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/business/answer/3038177)

### GBP-02 · Perfil de Empresa – dirección (bloqueante)

- **Criterio:** Dirección precisa, sin apartados postales. Si no se atiende público en el local, ocultar la dirección y usar área de servicio; un negocio híbrido puede mostrar ambas. Las oficinas virtuales no son elegibles.
- **Especificación:** «P.O. boxes or mailboxes located at remote locations aren't acceptable».
- **Documento de Google:** Guidelines for representing your business on Google
- **Cómo se comprueba:** Perfil de Empresa.
- **Aplica cuando:** Sitio 1 (tienda física); Sitio 2 según cómo atienda.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/business/answer/3038177)

### GBP-03 · Perfil de Empresa – categorías (alto)

- **Criterio:** Las menos posibles y las más específicas, respondiendo a «este negocio ES un…». Elegir la categoría principal de uniformes (Sitio 1) o de mayorista de empaques o regalos (Sitio 2) entre las disponibles en el selector.
- **Especificación:** «Use as few categories as possible». No usar categorías como palabras clave ni como atributos.
- **Documento de Google:** Guidelines for representing your business on Google
- **Cómo se comprueba:** Perfil de Empresa.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://support.google.com/business/answer/3038177)

### GBP-04 · Perfil de Empresa – horario, teléfono y web (alto)

- **Criterio:** Horario real con horarios especiales (temporada escolar, festivos), teléfono local directo y un sitio web que lleve a la página propia, sin redirecciones a terceros.
- **Especificación:** No redirigir ni «referir» a otras páginas de destino o teléfonos, incluidas redes sociales.
- **Documento de Google:** Guidelines for representing your business on Google; How to improve local ranking
- **Cómo se comprueba:** Perfil de Empresa.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/business/answer/3038177) [2](https://support.google.com/business/answer/7091)

### GBP-05 · Perfil de Empresa – reseñas (bloqueante)

- **Criterio:** Pedir reseñas a todos los clientes sin incentivos (descuentos, regalos) y sin filtrar a los satisfechos (review gating). Sin reseñas de empleados o familiares. Responder las reseñas.
- **Especificación:** Prohibido: «Discourage or prohibit negative reviews, or selectively solicit positive reviews from customers» y reseñas pagadas en dinero o en especie. Se eliminan y la cuenta puede suspenderse.
- **Documento de Google:** Política de contenido generado por usuarios en Maps (participación falsa)
- **Cómo se comprueba:** Revisar campañas de reseñas y mensajes de WhatsApp.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/contributionpolicy/answer/7400114)

## SEO local

### GBP-06 · SEO local – factores (medio)

- **Criterio:** Perfil completo y verificado, horario exacto, fotos y reseñas respondidas.
- **Especificación:** Los resultados locales dependen sobre todo de relevancia, distancia y prominencia (enlaces, reseñas, notoriedad). «There's no way to request or pay for a better local ranking on Google».
- **Documento de Google:** How to improve your local ranking on Google
- **Cómo se comprueba:** Perfil de Empresa; búsquedas locales.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/business/answer/7091)

### GBP-07 · SEO local – coherencia NAP (alto)

- **Criterio:** Nombre, dirección y teléfono idénticos en el sitio (pie, contacto, JSON-LD), el Perfil de Empresa, las redes y los directorios.
- **Especificación:** «Businesses with complete and accurate info are more likely to show up in local search results».
- **Documento de Google:** Práctica del sector; Google pide información completa y exacta
- **Cómo se comprueba:** Comparación manual.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://support.google.com/business/answer/7091)

### GBP-08 · SEO local – enlace a Maps (medio)

- **Criterio:** Botón «Cómo llegar» con una URL de Google Maps (https://www.google.com/maps/search/?api=1&query=…&query_place_id=…) o un mapa embebido con title, y un enlace al perfil para dejar reseñas.
- **Especificación:** El parámetro api=1 es obligatorio en todas las URL de Maps.
- **Documento de Google:** Google Maps URLs
- **Cómo se comprueba:** Probar el enlace en móvil (debe abrir la app). (Lighthouse: `frame-title`)
- **Aplica cuando:** Sitio 1 (y el Sitio 2 si aplica).
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/maps/documentation/urls/get-started)

## Seguridad

### SEC-01 · Seguridad – HSTS (medio)

- **Criterio:** Strict-Transport-Security con max-age de al menos 31536000 (Lighthouse recomienda 2 años, 63072000) e includeSubDomains, más preload si se va a inscribir en la lista.
- **Especificación:** has-hsts es informativa y no puntúa. Un max-age menor de un año cuenta como violación; sin includeSubDomains o sin preload, como advertencia. OWASP propone max-age=63072000; includeSubDomains; preload.
- **Documento de Google:** Lighthouse has-hsts; OWASP HTTP Headers Cheat Sheet
- **Cómo se comprueba:** curl -I; Lighthouse has-hsts. (Lighthouse: `has-hsts`)
- **Aplica cuando:** Ambos (Vercel).
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/audits/has-hsts.js) [2](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-02 · Seguridad – CSP (medio)

- **Criterio:** Content-Security-Policy estricta basada en nonce o hash, con object-src 'none' y base-uri, que permita GTM, Ads y GA. Empezar en modo Report-Only.
- **Especificación:** Informativa y sin peso. Sin CSP se marca severidad alta; una CSP solo en meta, severidad media.
- **Documento de Google:** Lighthouse csp-xss
- **Cómo se comprueba:** Lighthouse csp-xss; curl -I. (Lighthouse: `csp-xss`)
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### SEC-03 · Seguridad – clickjacking (medio)

- **Criterio:** X-Frame-Options DENY o SAMEORIGIN, o la directiva frame-ancestors en la CSP.
- **Especificación:** Informativa. Pasa con frame-ancestors o con XFO en DENY o SAMEORIGIN.
- **Documento de Google:** Lighthouse clickjacking-mitigation; OWASP
- **Cómo se comprueba:** Lighthouse; curl -I. (Lighthouse: `clickjacking-mitigation`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-04 · Seguridad – COOP (bajo)

- **Criterio:** Cross-Origin-Opener-Policy: same-origin, o same-origin-allow-popups si se abren ventanas que necesitan comunicarse con la página.
- **Especificación:** Informativa.
- **Documento de Google:** Lighthouse origin-isolation; OWASP
- **Cómo se comprueba:** Lighthouse. (Lighthouse: `origin-isolation`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-05 · Seguridad – Trusted Types (bajo)

- **Criterio:** Opcional: require-trusted-types-for 'script' en la CSP.
- **Especificación:** Informativa.
- **Documento de Google:** Lighthouse trusted-types-xss
- **Cómo se comprueba:** Lighthouse. (Lighthouse: `trusted-types-xss`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://github.com/GoogleChrome/lighthouse/blob/v13.6.0/core/config/default-config.js)

### SEC-06 · Seguridad – otras cabeceras (bajo)

- **Criterio:** X-Content-Type-Options: nosniff; Referrer-Policy: strict-origin-when-cross-origin; Permissions-Policy que desactive lo que no se usa (geolocation=(), microphone=(), camera=() salvo que el diseñador use cámara). Quitar X-Powered-By: Next.js lo envía por defecto y se desactiva con poweredByHeader: false.
- **Especificación:** Valores recomendados por OWASP. X-XSS-Protection está obsoleta: omitirla.
- **Documento de Google:** OWASP HTTP Headers Cheat Sheet; documentación de Next.js (poweredByHeader)
- **Cómo se comprueba:** curl -I.
- **Aplica cuando:** Ambos (Next.js 16).
- **Confianza:** alta · **Fuentes:** [1](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) [2](https://nextjs.org/docs/app/api-reference/config/next-config-js/poweredByHeader)

### SEC-07 · Seguridad – panel /admin (medio)

- **Criterio:** Cookie de sesión con Secure, HttpOnly y SameSite. /admin responde con X-Robots-Tag: noindex y con 401/403 o redirección al login.
- **Especificación:** inspector-issues (peso 1) refleja problemas de cookies detectados por Chrome.
- **Documento de Google:** Robots meta tag / X-Robots-Tag; Lighthouse inspector-issues
- **Cómo se comprueba:** DevTools > Application > Cookies; curl -I /admin. (Lighthouse: `inspector-issues`)
- **Aplica cuando:** Sitio 2.
- **Confianza:** media · **Fuentes:** [1](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Vista previa al compartir

### OG-01 · Vista previa al compartir – Open Graph (alto)

- **Criterio:** og:title, og:type (website), og:image (URL absoluta HTTPS), og:url (canónica, sin parámetros), og:description, og:locale es_CO, og:site_name, og:image:width, og:image:height y og:image:alt.
- **Especificación:** El protocolo exige og:title, og:type, og:image y og:url. Meta cachea las imágenes por URL: para cambiar la imagen, cambiar la URL.
- **Documento de Google:** The Open Graph protocol; Meta Sharing for Webmasters
- **Cómo se comprueba:** Depurador de contenido compartido de Meta; código fuente.
- **Aplica cuando:** Ambos, con imagen propia en cada ficha.
- **Confianza:** alta · **Fuentes:** [1](https://ogp.me/) [2](https://developers.facebook.com/docs/sharing/webmasters/)

### OG-02 · Vista previa al compartir – imagen OG (medio)

- **Criterio:** Imagen de 1200×630 px (1,91:1), optimizada.
- **Especificación:** Recomendación práctica, no un requisito del protocolo; para WhatsApp aplican los límites de OG-03.
- **Documento de Google:** Práctica habitual para tarjetas grandes
- **Cómo se comprueba:** Depurador de Meta.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://developers.facebook.com/docs/sharing/webmasters/)

## Vista previa en WhatsApp

### OG-03 · Vista previa en WhatsApp (alto)

- **Criterio:** og:title, og:description y og:url presentes y no vacíos dentro del <head>, que debe caber en los primeros 300 KB del HTML. og:image con URL absoluta, de menos de 600 KB, con al menos 300 px de ancho y una relación de aspecto de 4:1 o menos. URL sin parámetros de sesión.
- **Especificación:** Cifras oficiales: «under 600KB», «300px or more in width with 4:1 width/height or less», «within the first 300KB of the HTML». WhatsApp cachea las vistas previas.
- **Documento de Google:** WhatsApp Business Platform – Link previews
- **Cómo se comprueba:** Compartir el enlace en WhatsApp; medir el peso de og:image; curl … \| head -c 300000 para comprobar que el <head> está completo.
- **Aplica cuando:** Ambos; es crítico porque se vende por WhatsApp.
- **Confianza:** alta · **Fuentes:** [1](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)

## Vista previa en X (Twitter)

### OG-04 · Vista previa en X (Twitter) (bajo)

- **Criterio:** twitter:card summary_large_image; título, descripción e imagen propios o tomados de OG como respaldo.
- **Especificación:** Imagen 2:1, mínimo 300×157 y máximo 4096×4096 px, menos de 5 MB (no se pudo verificar en la fuente durante esta investigación).
- **Documento de Google:** X Cards – Summary card with large image
- **Cómo se comprueba:** Vista previa al publicar en X.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://developer.x.com/en/docs/x-for-websites/cards/overview/summary-card-with-large-image)

## Iconos

### ICO-01 · Iconos – favicon (medio)

- **Criterio:** /favicon.ico en la raíz y <link rel='icon' type='image/png' sizes='96x96'> (o 192×192). El SVG solo como complemento.
- **Especificación:** La lista de formatos de Google Search no incluye SVG; más de 48×48 px recomendado.
- **Documento de Google:** Favicon in Search results
- **Cómo se comprueba:** curl -I /favicon.ico; código fuente.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/favicon-in-search)

### ICO-02 · Iconos – apple-touch-icon (bajo)

- **Criterio:** <link rel='apple-touch-icon' href='/apple-touch-icon.png'> en PNG de 180×180 sin transparencia.
- **Especificación:** Google admite rel='apple-touch-icon'. El tamaño de 180×180 es la convención de iOS, no algo que Google exija.
- **Documento de Google:** Práctica estándar de iOS; Google acepta apple-touch-icon como fuente de favicon
- **Cómo se comprueba:** Código fuente.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/favicon-in-search)

## Manifiesto y theme-color

### ICO-03 · Manifiesto y theme-color (bajo)

- **Criterio:** manifest.webmanifest con name, short_name, start_url, display, background_color, theme_color e iconos de 192×192 y 512×512 (más uno maskable), y <meta name='theme-color'>.
- **Especificación:** «you must provide at least a 192x192 pixel icon and a 512x512 pixel icon» (Chromium). Lighthouse dejó de auditar PWA en la 12.0 (abr 2024): no afecta al puntaje.
- **Documento de Google:** web.dev Add a web app manifest; notas de Lighthouse 12.0
- **Cómo se comprueba:** DevTools > Application > Manifest.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://web.dev/articles/add-manifest) [2](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0)

## Búsqueda con IA

### AI-01 · Búsqueda con IA – elegibilidad (medio)

- **Criterio:** Para AI Overviews y AI Mode valen los mismos fundamentos de SEO: página indexada y apta para mostrarse con fragmento, contenido original bien estructurado e imágenes. No hacen falta marcado especial, llms.txt ni dividir el contenido en fragmentos.
- **Especificación:** «you don't need new machine readable files, AI text files, or markup». «Structured data isn't required for generative AI search».
- **Documento de Google:** AI features and your website; Optimizing your website for generative AI features (15 may 2026); blog del 21 may 2025
- **Cómo se comprueba:** Search Console > Rendimiento > IA generativa, en Search y Discover: muestra impresiones, páginas y países, pero no clics ni consultas.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/appearance/ai-features) [2](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) [3](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search) [4](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)

### AI-02 · Búsqueda con IA – controles (bajo)

- **Criterio:** Para limitar la aparición: nosnippet, data-nosnippet, max-snippet o noindex, que también afectan a AI Overviews y AI Mode. Además, el control de IA generativa de Search Console, que para comercio local conviene dejar en «incluir».
- **Especificación:** Ruta: Configuración > Search generative AI, con opciones incluir, excluir o heredar. No afecta a los resultados web ni al ranking y tarda de 1 a 2 días. Está disponible en todo el mundo desde el 31 ago 2026. Google-Extended no afecta a la inclusión ni al ranking en la Búsqueda.
- **Documento de Google:** Search generative AI control (ayuda de Search Console); Google-Extended; Robots meta tag
- **Cómo se comprueba:** Search Console > Configuración.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://support.google.com/webmasters/answer/16908024) [2](https://developers.google.com/crawling/docs/google-extended) [3](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

### AI-03 · Búsqueda con IA – comercio local (medio)

- **Criterio:** Mantener completo el Perfil de Empresa y, si aplica, los feeds de Merchant Center: Google los usa para mostrar negocios y productos en respuestas de IA.
- **Especificación:** La guía menciona además Business Agent y el protocolo UCP como opciones para experiencias con agentes.
- **Documento de Google:** Optimizing your website for generative AI features
- **Cómo se comprueba:** No aplica.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### AI-04 · Búsqueda con IA – llms.txt (bajo)

- **Criterio:** Opcional: Google Search no lo usa, así que no ayuda ni perjudica. Solo lo revisa la categoría «Navegación con agentes» de Lighthouse.
- **Especificación:** «Doing so will neither harm nor help your site's visibility or rankings in Google Search». Si no existe (404), Lighthouse lo marca como «no aplica».
- **Documento de Google:** AI optimization guide; changelog (15 jun 2026); documentación de llms-txt en Lighthouse
- **Cómo se comprueba:** No aplica. (Lighthouse: `llms-txt`)
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) [2](https://developers.google.com/search/updates) [3](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)

## Search Console

### GSC-01 · Search Console (alto)

- **Criterio:** Verificar una propiedad de dominio, enviar el sitemap y revisar Indexación de páginas, Core Web Vitals, Mejoras (fichas de comerciante, fragmentos de producto, rutas de navegación), Acciones manuales, Problemas de seguridad e IA generativa. Configurar Envíos y devoluciones si está disponible.
- **Especificación:** La Prueba de optimización para móviles y el informe de Usabilidad móvil se retiraron el 1 dic 2023.
- **Documento de Google:** Documentación de Search Console y Search Central
- **Cómo se comprueba:** Search Console.
- **Aplica cuando:** Ambos.
- **Confianza:** alta · **Fuentes:** [1](https://developers.google.com/search/docs/essentials/technical) [2](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping)

## Bing Webmaster Tools

### BING-01 · Bing Webmaster Tools (bajo)

- **Criterio:** Verificar el sitio (o importarlo desde Search Console), enviar el sitemap y revisar el informe AI Performance de Copilot y Bing.
- **Especificación:** AI Performance está en vista previa pública desde feb 2026 y muestra citas en Copilot y en los resúmenes de IA de Bing.
- **Documento de Google:** Blog de Bing Webmaster (feb 2026)
- **Cómo se comprueba:** Bing Webmaster Tools.
- **Aplica cuando:** Ambos.
- **Confianza:** media · **Fuentes:** [1](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)

## IndexNow

### BING-02 · IndexNow (bajo)

- **Criterio:** Archivo de clave {clave}.txt en la raíz (8 a 128 caracteres: a-z, A-Z, 0-9 y guiones) y aviso de URL nuevas o modificadas por GET o por POST JSON (hasta 10.000 URL por envío).
- **Especificación:** Respuestas: 200 OK, 202 Accepted, 400, 403, 422 y 429. Google Search no aparece como participante.
- **Documento de Google:** IndexNow documentation
- **Cómo se comprueba:** Bing Webmaster Tools > IndexNow.
- **Aplica cuando:** Ambos; útil al sincronizar precios y stock desde Odoo.
- **Confianza:** media · **Fuentes:** [1](https://www.indexnow.org/documentation)

## Buenas prácticas de UX de Google para comercio

| Categoría | Práctica | Detalle | Fuente |
|---|---|---|---|
| Diseño móvil (Google/AnswerLab, 2014) – Inicio y navegación | 1. Mantén las llamadas a la acción al frente y al centro. | Pon los CTA principales en el espacio más prominente; las tareas secundarias, en menús o más abajo. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Inicio y navegación | 2. Mantén los menús cortos y concisos. | Un menú corto con categorías bien diferenciadas es más fácil de navegar. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Inicio y navegación | 3. Facilita volver a la página de inicio. | Usa el logo como botón para volver al inicio. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Inicio y navegación | 4. No dejes que las promociones se roben el protagonismo. | Las promociones no deben estorbar la navegación y deben distinguirse de los CTA; mejor banners fáciles de cerrar que intersticiales grandes. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Búsqueda en el sitio | 5. Haz visible la búsqueda del sitio. | Campo de texto abierto cerca de la parte superior del inicio. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Búsqueda en el sitio | 6. Asegura que los resultados de búsqueda sean relevantes. | Los mejores resultados primero, con autocompletado y corrección ortográfica. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Búsqueda en el sitio | 7. Implementa filtros para mejorar la usabilidad de la búsqueda. | Ofrece filtros, pero que nunca lleven a cero resultados. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Búsqueda en el sitio | 8. Guía a los usuarios hacia mejores resultados. | Si la oferta se segmenta fácilmente, haz unas pocas preguntas al inicio (por ejemplo, colegio y talla). | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Comercio y conversiones | 9. Deja que los usuarios exploren antes de comprometerse. | Permite usar el sitio sin registrarse. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Comercio y conversiones | 10. Permite comprar como invitado. | Compra como invitado; el registro, solo con beneficios concretos. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Comercio y conversiones | 11. Usa la información existente para dar comodidad. | Aprovecha los datos que ya tienes y los pagos de terceros. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Comercio y conversiones | 12. Usa botones de clic para llamar en tareas complejas. | Un botón de llamada visible evita abandonos cuando hay que dar información compleja (equivale al botón de WhatsApp). | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Comercio y conversiones | 13. Facilita terminar la conversión en otro dispositivo. | Compartir, enviar por correo o guardar el carrito para retomarlo después. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Formularios | 14. Agiliza el ingreso de información. | Teclado numérico para campos numéricos y avance automático entre campos. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Formularios | 15. Elige el método de entrada más simple para cada tarea. | Interruptor o desplegable según el caso, siempre fáciles de tocar. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Formularios | 16. Ofrece un calendario visual para elegir fechas. | Selección de fecha con calendario e instrucciones claras. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Formularios | 17. Reduce los errores con etiquetas y validación en tiempo real. | Etiquetas visibles y validación antes de enviar. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Formularios | 18. Diseña formularios eficientes. | Pocos campos, autocompletado y barra de progreso si hay varios pasos. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 19. Optimiza todo el sitio para móvil. | Mezclar páginas móviles y de escritorio es peor que no optimizar ninguna. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 20. No obligues a ampliar con los dedos. | Si hay que hacer zoom, se pierden los CTA. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 21. Haz ampliables las imágenes de producto. | Primeros planos de alta calidad de las fotos clave. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 22. Indica qué orientación de pantalla funciona mejor. | Y que los CTA funcionen en cualquier orientación. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 23. Mantén al usuario en una sola ventana del navegador. | Los CTA se quedan en la misma ventana; ofrece en el sitio lo que haría al usuario cambiar de ventana. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 24. Evita la etiqueta «sitio completo». | Usa «escritorio»: ambas versiones son completas. | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Diseño móvil (2014) – Usabilidad y formato | 25. Explica por qué necesitas la ubicación del usuario. | Campos de ubicación vacíos por defecto, con un CTA del tipo «Cerca de mí». | [enlace](https://www.thinkwithgoogle.com/_qs/documents/3524/multi-screen-moblie-whitepaper_research-studies_2.pdf) |
| Principios móviles para retail (Think with Google) – Exploración y búsqueda | 1. Asegura que el sitio o la app carguen rápido. | Mide con herramientas de velocidad y reduce el peso. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Exploración y búsqueda | 2. Muestra utilidad clara antes de pedir registro. | Pide registro solo si es imprescindible; compra como invitado. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Exploración y búsqueda | 3. Habla el mismo idioma que tus usuarios. | Nada de jerga de marca en los CTA. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Exploración y búsqueda | 4. Usa una indexación de búsqueda eficaz. | Autocorrección, raíces de palabras, texto predictivo y sugerencias. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Exploración y búsqueda | 5. No dejes que las promociones se roben el protagonismo. | Banners fáciles de cerrar en lugar de intersticiales grandes. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 6. Ofrece todos los detalles del producto. | Stock, tallas, colores, descripción, fotos y videos; distinguir «agotado ahora» de «no existe». | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 7. Deja que el usuario controle el zoom. | Sin aumentos fijos ni zonas predeterminadas. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 8. Muestra cuánto se ahorra en productos con descuento. | Precio original, precio de oferta y ahorro. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 9. Muestra la disponibilidad en tienda en la ficha. | Con la opción de elegir otra tienda. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 10. Muestra costos de envío y fechas de entrega en la ficha. | Sin obligar a buscarlos en otra página. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 11. Permite ver y filtrar las reseñas. | Distribución de calificaciones y orden por las más recientes, positivas o negativas. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 12. Fomenta el contenido de los clientes. | Fotos, preguntas y opiniones sobre cómo quedan las tallas. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Detalles de producto y reseñas | 13. Sugiere productos relacionados en el momento oportuno. | En la ficha, en el carrito o antes de pagar, no después. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 14. Permite seguir comprando después de agregar al carrito. | Confirmación sin salir de la pantalla. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 15. Permite editar el carrito. | Cambiar la cantidad o eliminar desde el propio carrito. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 16. Vuelve a mostrar promociones y cupones en el checkout. | Que se puedan aplicar sin salir a buscar códigos. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 17. Permite comprar como invitado. | Proponer la cuenta después de la compra. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 18. Muestra que el checkout es seguro. | HTTPS e indicador visual de seguridad. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 19. Ofrece varias opciones de pago de terceros. | Más opciones dan control y sensación de seguridad. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Checkout y pagos | 20. Da un resumen detallado después de la compra. | Para verificar el pedido y saber cómo corregir errores. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Compra sin fricción | 21. Diseña formularios amigables. | Aceptar varios formatos, que el teclado no tape los campos, autocompletar y teclado numérico. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Compra sin fricción | 22. Haz la autenticación sin fricción. | Menos pasos e inicio de sesión alternativo. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Compra sin fricción | 23. Pide permisos en contexto. | Durante la tarea relevante y explicando el beneficio. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Compra sin fricción | 24. Haz fácil encontrar la atención al cliente. | Al pie de la página, con teléfono, correo y chat a la vista. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Retail – Compra sin fricción | 25. Destaca el valor agregado en toda la experiencia. | Envío gratis u ofertas repetidos en cada ficha. | [enlace](https://thinkwithgoogle.com/_qs/documents/98/mobile-retail-apps-and-sites-designing-better-experience-for-shoppers.pdf) |
| Ecommerce playbook de Google – Inicio / landing | CTA claro visible sin desplazarse. | Documento de Google marcado «Proprietary + Confidential», pero publicado en services.google.com. | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | CTA descriptivos. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | Propuesta de valor clara y centrada en el beneficio, visible sin desplazarse. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | No usar intersticiales de página completa. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | Quitar los carruseles automáticos. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | Mostrar las categorías principales en el inicio. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | Usar tamaños de letra legibles. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Inicio / landing | Usar prueba social. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Menú consolidado. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Si las visitas a la tienda importan, botón de localizador de tiendas en el menú. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Si las llamadas importan, clic para llamar arriba en todas las páginas. | Aplicable al botón de WhatsApp. | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Todas las opciones del menú en una sola pantalla. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Categorías principales ordenadas por volumen de tráfico; subcategorías por orden alfabético. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Menú y navegación | Incluir en el menú las acciones de posventa. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Búsqueda | Incluir búsqueda y hacerla visible. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Búsqueda | Autosugerencias. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Búsqueda | Corrección ortográfica. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Búsqueda | Devolver siempre resultados. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Búsqueda | Mostrar búsquedas anteriores o populares. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | Propuesta de valor en cada punto del embudo, incluidas categorías y fichas. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | Ordenar y filtrar con facilidad cuando hay muchos productos. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | Elementos de urgencia. | Solo si son veraces: si no, chocan con la política de tergiversación. | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | Precio visible sin desplazarse en la ficha. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | CTA secundarios para seguir en otro dispositivo (favoritos, correo, llamada). |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Categoría / producto | Con muchos productos, añadir reseñas. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | No redirigir al checkout después de agregar al carrito. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | Limitar los puntos de salida durante el checkout. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | Paginación o barra de progreso si la conversión tiene más de 2 pasos. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | Repetir la propuesta de valor en el punto de conversión. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | CTA descriptivos (por ejemplo, «Elegir envío» en lugar de «Continuar»). |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | Permitir continuar en otro dispositivo (por correo o guardando para después). |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Conversión | Checkout como invitado y propuesta de valor para crear cuenta. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Marcar los campos obligatorios con asterisco. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Validación en línea. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Autocompletar. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Reducir campos: quitar los opcionales, nombre completo en un solo campo y ocultar por defecto empresa, segunda línea de dirección y facturación. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Teclado correcto para cada campo. |  | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Botones en lugar de desplegables cuando hay menos de 4 opciones. | Aplica a los selectores de talla. | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |
| Playbook – Formularios | Para números, usar steppers, sliders o campo abierto en lugar de desplegables largos. | El playbook cierra con «All recommendations should be A/B tested!». | [enlace](https://services.google.com/fh/files/events/pdf_retail_ux_playbook.pdf) |

## Auditorías de Lighthouse vigentes

| Categoría | Id | Título | Puntúa | Nota |
|---|---|---|---|---|
| Rendimiento – métricas | `first-contentful-paint` | First Contentful Paint | Sí | Peso 10. |
| Rendimiento – métricas | `largest-contentful-paint` | Largest Contentful Paint | Sí | Peso 25. |
| Rendimiento – métricas | `total-blocking-time` | Total Blocking Time | Sí | Peso 30; sustituye a INP en el laboratorio. |
| Rendimiento – métricas | `cumulative-layout-shift` | Cumulative Layout Shift | Sí | Peso 25. |
| Rendimiento – métricas | `speed-index` | Speed Index | Sí | Peso 10. |
| Rendimiento – métricas | `interaction-to-next-paint` | Interaction to Next Paint | No | Peso 0; solo en modo timespan. |
| Rendimiento – insights | `cache-insight` | Usa tiempos de almacenamiento en caché eficientes | No | Insight sin peso. |
| Rendimiento – insights | `cls-culprits-insight` | Causantes del cambio de diseño | No |  |
| Rendimiento – insights | `document-latency-insight` | Latencia de solicitud de documentos | No | Redirecciones, TTFB y compresión. |
| Rendimiento – insights | `dom-size-insight` | Optimiza el tamaño de DOM | No |  |
| Rendimiento – insights | `duplicated-javascript-insight` | JavaScript duplicado | No |  |
| Rendimiento – insights | `font-display-insight` | Visualización de la fuente | No |  |
| Rendimiento – insights | `forced-reflow-insight` | Reprocesamiento forzado | No |  |
| Rendimiento – insights | `image-delivery-insight` | Mejora la entrega de imágenes | No |  |
| Rendimiento – insights | `inp-breakdown-insight` | Desglose de INP | No |  |
| Rendimiento – insights | `lcp-breakdown-insight` | Desglose de LCP | No |  |
| Rendimiento – insights | `lcp-discovery-insight` | Descubrimiento de solicitudes de LCP | No | Comprueba carga no diferida, fetchpriority=high y que se descubra en el HTML. |
| Rendimiento – insights | `legacy-javascript-insight` | JavaScript heredado | No |  |
| Rendimiento – insights | `modern-http-insight` | HTTP moderno | No |  |
| Rendimiento – insights | `network-dependency-tree-insight` | Árbol de dependencias de red | No |  |
| Rendimiento – insights | `render-blocking-insight` | Solicitudes de bloqueo de renderización | No |  |
| Rendimiento – insights | `third-parties-insight` | Terceros | No | Aquí se ven GTM y Google Ads. |
| Rendimiento – insights | `viewport-insight` | Optimiza el viewport para dispositivos móviles | No |  |
| Rendimiento – diagnósticos | `unminified-css` | Reduce el uso de CSS | No | En inglés: Minify CSS. |
| Rendimiento – diagnósticos | `unminified-javascript` | Reducir el uso de JavaScript | No | En inglés: Minify JavaScript. |
| Rendimiento – diagnósticos | `unused-css-rules` | Reduce el código CSS sin usar | No |  |
| Rendimiento – diagnósticos | `unused-javascript` | Reduce el código JavaScript sin usar | No |  |
| Rendimiento – diagnósticos | `total-byte-weight` | Evita cargas útiles de red de gran tamaño | No |  |
| Rendimiento – diagnósticos | `user-timings` | Medidas y marcas de Tiempos de usuario | No |  |
| Rendimiento – diagnósticos | `bootup-time` | Tiempo de ejecución de JavaScript | No |  |
| Rendimiento – diagnósticos | `mainthread-work-breakdown` | Minimiza el trabajo del hilo principal | No |  |
| Rendimiento – diagnósticos | `long-tasks` | Evita tareas largas en el subproceso principal | No |  |
| Rendimiento – diagnósticos | `non-composited-animations` | Evita las animaciones no compuestas | No |  |
| Rendimiento – diagnósticos | `unsized-images` | Los elementos de imagen tienen atributos width y height explícitos | No |  |
| Rendimiento – diagnósticos | `bf-cache` | La página no impidió el restablecimiento de la memoria caché atrás/adelante | No |  |
| Rendimiento – ocultas | `interactive` | Time to Interactive | No | Oculta en el informe. |
| Rendimiento – ocultas | `max-potential-fid` | Max Potential First Input Delay | No | Oculta. |
| Rendimiento – ocultas | `network-rtt` | Tiempos de ida y vuelta de la red | No | Oculta. |
| Rendimiento – ocultas | `network-server-latency` | Latencias de backend del servidor | No | Oculta. |
| Rendimiento – ocultas | `redirects` | Evita que haya varias redirecciones de página | No | Oculta; la cubre document-latency-insight. |
| Rendimiento – ocultas | `server-response-time` | El tiempo de respuesta inicial del servidor fue breve | No | Oculta; la cubre document-latency-insight. |
| Rendimiento – ocultas | `layout-shifts` | No realices cambios grandes en el diseño | No | Oculta. |
| Accesibilidad | `accesskeys` | Los valores de [accesskey] son únicos | Sí | Peso 7. |
| Accesibilidad | `aria-allowed-attr` | Los atributos [aria-*] coinciden con sus roles | Sí | Peso 10. |
| Accesibilidad | `aria-command-name` | Los elementos button, link y menuitem tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-conditional-attr` | Los atributos de ARIA se usan según lo especificado para el rol del elemento | Sí | Peso 7. |
| Accesibilidad | `aria-deprecated-role` | No se usaron roles de ARIA obsoletos | Sí | Peso 1. |
| Accesibilidad | `aria-dialog-name` | Los elementos con role=dialog o alertdialog tienen nombres de accesibilidad | Sí | Peso 7; aplica al drawer y a los modales. |
| Accesibilidad | `aria-hidden-body` | [aria-hidden=true] no aparece en el <body> | Sí | Peso 10. |
| Accesibilidad | `aria-hidden-focus` | Los elementos [aria-hidden=true] no contienen descendientes enfocables | Sí | Peso 7. |
| Accesibilidad | `aria-input-field-name` | Los campos de entrada de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-meter-name` | Los elementos meter de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-progressbar-name` | Los elementos progressbar de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-prohibited-attr` | Los elementos usan solo atributos ARIA permitidos | Sí | Peso 7. |
| Accesibilidad | `aria-required-attr` | Los elementos [role] tienen todos los atributos [aria-*] necesarios | Sí | Peso 10. |
| Accesibilidad | `aria-required-children` | Los [role] que exigen hijos con un [role] específico los tienen | Sí | Peso 10. |
| Accesibilidad | `aria-required-parent` | Los elementos [role] se incluyen en los elementos principales correspondientes | Sí | Peso 10. |
| Accesibilidad | `aria-roles` | Los valores de [role] son válidos | Sí | Peso 10. |
| Accesibilidad | `aria-text` | Los elementos con role=text no tienen descendientes enfocables | Sí | Peso 7. |
| Accesibilidad | `aria-toggle-field-name` | Los campos de activación de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-tooltip-name` | Los elementos tooltip de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-treeitem-name` | Los elementos treeitem de ARIA tienen nombres aptos para la accesibilidad | Sí | Peso 7. |
| Accesibilidad | `aria-valid-attr-value` | Los atributos [aria-*] tienen valores válidos | Sí | Peso 10. |
| Accesibilidad | `aria-valid-attr` | Los atributos [aria-*] son válidos y están bien escritos | Sí | Peso 10. |
| Accesibilidad | `button-name` | Los botones tienen nombres accesibles | Sí | Peso 10. |
| Accesibilidad | `bypass` | La página contiene un título, un vínculo de omisión o una región de punto de referencia | Sí | Peso 7. |
| Accesibilidad | `color-contrast` | Los colores de fondo y de primer plano tienen una relación de contraste adecuada | Sí | Peso 7; WCAG AA. |
| Accesibilidad | `definition-list` | Los <dl> contienen solo grupos <dt>/<dd> ordenados, <script>, <template> o <div> | Sí | Peso 7. |
| Accesibilidad | `dlitem` | Los elementos de la lista de definiciones se incluyen en <dl> | Sí | Peso 7. |
| Accesibilidad | `document-title` | El documento tiene un elemento <title> | Sí | Peso 7. |
| Accesibilidad | `duplicate-id-aria` | Los ID de ARIA son únicos | Sí | Peso 10. |
| Accesibilidad | `form-field-multiple-labels` | Ningún campo del formulario tiene varias etiquetas | Sí | Peso 3. |
| Accesibilidad | `frame-title` | Los elementos <frame> o <iframe> tienen un título | Sí | Peso 7. |
| Accesibilidad | `heading-order` | Los elementos de encabezado están ordenados en una secuencia descendente | Sí | Peso 3. |
| Accesibilidad | `html-has-lang` | El elemento <html> tiene un atributo [lang] | Sí | Peso 7. |
| Accesibilidad | `html-lang-valid` | El elemento <html> tiene un valor válido para su atributo [lang] | Sí | Peso 7. |
| Accesibilidad | `html-xml-lang-mismatch` | El [xml:lang] de <html> tiene el mismo idioma base que [lang] | Sí | Peso 3. |
| Accesibilidad | `image-alt` | Los elementos de imagen tienen atributos [alt] | Sí | Peso 10. |
| Accesibilidad | `input-button-name` | Los botones de entrada tienen texto distinguible | Sí | Peso 10. |
| Accesibilidad | `input-image-alt` | Los elementos <input type=image> tienen texto [alt] | Sí | Peso 10. |
| Accesibilidad | `label` | Los elementos de formulario tienen etiquetas asociadas | Sí | Peso 10. |
| Accesibilidad | `link-in-text-block` | Los vínculos no dependen del color para distinguirse | Sí | Peso 7. |
| Accesibilidad | `link-name` | Los vínculos tienen nombres reconocibles | Sí | Peso 7. |
| Accesibilidad | `list` | Las listas contienen solo <li>, <script> y <template> | Sí | Peso 7. |
| Accesibilidad | `listitem` | Los <li> están dentro de <ul>, <ol> o <menu> | Sí | Peso 7. |
| Accesibilidad | `meta-refresh` | El documento no usa <meta http-equiv=refresh> | Sí | Peso 10. |
| Accesibilidad | `meta-viewport` | No se usa [user-scalable=no] en el viewport y [maximum-scale] no es inferior a 5 | Sí | Peso 10. |
| Accesibilidad | `object-alt` | Los elementos <object> tienen texto alternativo | Sí | Peso 7. |
| Accesibilidad | `select-name` | Los elementos <select> tienen elementos <label> asociados | Sí | Peso 10. |
| Accesibilidad | `skip-link` | Los vínculos de navegación son enfocables | Sí | Peso 3; en inglés: Skip links are focusable. |
| Accesibilidad | `tabindex` | No hay ningún elemento con un valor de [tabindex] superior a 0 | Sí | Peso 7. |
| Accesibilidad | `target-size` | Los objetivos táctiles tienen suficiente tamaño y separación | Sí | Peso 7; WCAG 2.2 AA 2.5.8 (24 px). |
| Accesibilidad | `td-headers-attr` | Las celdas que usan [headers] remiten a celdas de la misma tabla | Sí | Peso 7. |
| Accesibilidad | `th-has-data-cells` | Los <th> y los encabezados de fila o columna tienen las celdas de datos que describen | Sí | Peso 7. |
| Accesibilidad | `valid-lang` | Los atributos [lang] tienen un valor válido | Sí | Peso 7. |
| Accesibilidad | `video-caption` | Los <video> contienen un <track kind=captions> | Sí | Peso 10. |
| Accesibilidad | `landmark-one-main` | El documento tiene un punto de referencia principal | Sí | Peso 3. |
| Accesibilidad | `autocomplete-valid` | Los atributos autocomplete se usan correctamente | Sí | Peso 1. |
| Accesibilidad | `presentation-role-conflict` | Los elementos con role=none o presentation no tienen conflictos | Sí | Peso 1. |
| Accesibilidad | `svg-img-alt` | Los SVG con rol img tienen una alternativa de texto accesible | Sí | Peso 1. |
| Accesibilidad – manual | `focusable-controls` | Interactive controls are keyboard focusable | No | Revisión manual; título sin traducir. |
| Accesibilidad – manual | `interactive-element-affordance` | Interactive elements indicate their purpose and state | No | Manual. |
| Accesibilidad – manual | `logical-tab-order` | The page has a logical tab order | No | Manual. |
| Accesibilidad – manual | `visual-order-follows-dom` | Visual order on the page follows DOM order | No | Manual. |
| Accesibilidad – manual | `focus-traps` | User focus is not accidentally trapped in a region | No | Manual. |
| Accesibilidad – manual | `managed-focus` | The user's focus is directed to new content added to the page | No | Manual. |
| Accesibilidad – manual | `use-landmarks` | HTML5 landmark elements are used to improve navigation | No | Manual. |
| Accesibilidad – manual | `offscreen-content-hidden` | Offscreen content is hidden from assistive technology | No | Manual. |
| Accesibilidad – manual | `custom-controls-labels` | Custom controls have associated labels | No | Manual. |
| Accesibilidad – manual | `custom-controls-roles` | Custom controls have ARIA roles | No | Manual. |
| Accesibilidad – sin peso | `table-duplicate-name` | Las tablas tienen contenido distinto en summary y en <caption> | No | Peso 0. |
| Accesibilidad – sin peso | `empty-heading` | Todos los encabezados tienen contenido | No | Peso 0. |
| Accesibilidad – sin peso | `aria-allowed-role` | Usa roles de ARIA solo en elementos compatibles | No | Peso 0. |
| Accesibilidad – sin peso | `image-redundant-alt` | Las imágenes no tienen [alt] con texto redundante | No | Peso 0. |
| Accesibilidad – sin peso | `identical-links-same-purpose` | Los vínculos idénticos tienen el mismo propósito | No | Peso 0 (WCAG AAA). |
| Accesibilidad – ocultas | `label-content-name-mismatch` | Las etiquetas visibles coinciden con el nombre accesible | No | Experimental y oculta. |
| Accesibilidad – ocultas | `table-fake-caption` | Las tablas usan <caption> en lugar de celdas con [colspan] como leyenda | No | Experimental y oculta. |
| Accesibilidad – ocultas | `td-has-header` | Los <td> de una tabla grande tienen encabezados | No | Experimental y oculta. |
| Recomendaciones – confianza y seguridad | `is-on-https` | Usa HTTPS | Sí | Peso 5. |
| Recomendaciones – confianza y seguridad | `redirects-http` | Redirecciona el tráfico HTTP a HTTPS | Sí | Peso 1. |
| Recomendaciones – confianza y seguridad | `geolocation-on-start` | Evita solicitar el permiso de ubicación geográfica al cargar la página | Sí | Peso 1. |
| Recomendaciones – confianza y seguridad | `notification-on-start` | Evita solicitar el permiso de notificaciones al cargar la página | Sí | Peso 1. |
| Recomendaciones – confianza y seguridad | `csp-xss` | Asegúrate de que la CSP sea eficaz contra los ataques XSS | No | Informativa. |
| Recomendaciones – confianza y seguridad | `has-hsts` | Usa una política de HSTS sólida | No | Informativa; max-age menor de 1 año cuenta como violación. |
| Recomendaciones – confianza y seguridad | `origin-isolation` | Asegúrate de que el aislamiento de origen sea adecuado con COOP | No | Informativa. |
| Recomendaciones – confianza y seguridad | `clickjacking-mitigation` | Mitigar el clickjacking con XFO o CSP | No | Informativa. |
| Recomendaciones – confianza y seguridad | `trusted-types-xss` | Mitiga el XSS basado en DOM con Trusted Types | No | Informativa. |
| Recomendaciones – experiencia de usuario | `paste-preventing-inputs` | Permite que los usuarios peguen contenido en los campos de entrada | Sí | Peso 3. |
| Recomendaciones – experiencia de usuario | `image-aspect-ratio` | Muestra imágenes con una relación de aspecto correcta | Sí | Peso 1. |
| Recomendaciones – experiencia de usuario | `image-size-responsive` | Entrega imágenes con la resolución adecuada | Sí | Peso 1. |
| Recomendaciones – compatibilidad | `doctype` | La página tiene el DOCTYPE de HTML | Sí | Peso 1. |
| Recomendaciones – compatibilidad | `charset` | Define el charset adecuadamente | Sí | Peso 1. |
| Recomendaciones – compatibilidad | `baseline` | Funciones de Baseline | No | Peso 0; nueva en la 13.1 (abr 2026). |
| Recomendaciones – generales | `js-libraries` | Se detectaron bibliotecas JavaScript | No | Informativa. |
| Recomendaciones – generales | `deprecations` | Evita las API obsoletas | Sí | Peso 5. |
| Recomendaciones – generales | `third-party-cookies` | Evita las cookies de terceros | Sí | Peso 5; depende de los avisos de Chrome sobre cookies de terceros. |
| Recomendaciones – generales | `errors-in-console` | No se registraron errores del navegador en la consola | Sí | Peso 1. |
| Recomendaciones – generales | `valid-source-maps` | La página tiene mapas de orígenes válidos | No | Peso 0. |
| Recomendaciones – generales | `inspector-issues` | No se encontraron problemas en el panel Issues de Herramientas para desarrolladores de Chrome | Sí | Peso 1. |
| SEO | `is-crawlable` | No se bloqueó la indexación de la página | Sí | Peso 93/23 (≈4,04); si falla, reprueba la categoría. |
| SEO | `document-title` | El documento tiene un elemento <title> | Sí | Peso 1. |
| SEO | `meta-description` | El documento tiene una metadescripción | Sí | Peso 1. |
| SEO | `http-status-code` | El código de estado HTTP de la página es válido | Sí | Peso 1. |
| SEO | `link-text` | Los vínculos tienen texto descriptivo | Sí | Peso 1; incluye una lista en español (aquí, más, más información…). |
| SEO | `crawlable-anchors` | Los vínculos son rastreables | Sí | Peso 1. |
| SEO | `robots-txt` | robots.txt es válido | Sí | Peso 1. |
| SEO | `image-alt` | Los elementos de imagen tienen atributos [alt] | Sí | Peso 1. |
| SEO | `hreflang` | El documento tiene un atributo hreflang válido | Sí | Peso 1. |
| SEO | `canonical` | El documento tiene un atributo rel=canonical válido | Sí | Peso 1. |
| SEO – manual | `structured-data` | Los datos estructurados son válidos | No | Manual: remite a la Prueba de resultados enriquecidos. |
| Navegación con agentes (experimental) | `agent-accessibility-tree` | El árbol de accesibilidad tiene un formato correcto | Sí | Cuenta solo para la fracción de la categoría, no para un puntaje de 0 a 100. |
| Navegación con agentes (experimental) | `webmcp-form-coverage` | Cobertura del formulario de WebMCP | Sí | Fracción. |
| Navegación con agentes (experimental) | `webmcp-registered-tools` | Herramientas de WebMCP registradas | Sí | Fracción. |
| Navegación con agentes (experimental) | `webmcp-schema-validity` | Los esquemas de WebMCP son válidos | Sí | Fracción. |
| Navegación con agentes (experimental) | `cumulative-layout-shift` | Cumulative Layout Shift | Sí | Fracción. |
| Navegación con agentes (experimental) | `llms-txt` | llms.txt sigue las recomendaciones | Sí | Fracción; un 404 cuenta como no aplica. |
| Navegación con agentes (experimental) | `ard-schema` | ARD manifest is valid | Sí | Fracción; especificación ARD v0.91 desde la 13.6. |

## Cambios recientes (2024-2026)

| Fecha | Cambio | Fuentes |
|---|---|---|
| 2024-03-05 | Core update de marzo de 2024 (45 días) y tres políticas de spam nuevas: expired domain abuse, scaled content abuse y site reputation abuse. | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) [2](https://developers.google.com/search/updates) |
| 2024-03-12 | INP reemplaza a FID como Core Web Vital. FID dejó de estar garantizado en las herramientas a partir del 9 sep 2024. | [1](https://web.dev/blog/inp-cwv-launch) |
| 2024-04-22 | Lighthouse 12.0: desaparece la categoría PWA y se reorganiza SEO (tap-targets pasa a target-size en Accesibilidad; viewport y font-size van a Recomendaciones; se elimina plugins; is-crawlable puede reprobar sola la categoría). | [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0) |
| 2024-05-14 | Lanzamiento de AI Overviews y de su documentación; las reglas de robots meta se aplican a esta función. | [1](https://developers.google.com/search/updates) |
| 2024-06-11 | Se admite el marcado MerchantReturnPolicy a nivel de Organization. | [1](https://developers.google.com/search/blog/2024/06/structured-data-return-policies) |
| 2024-07-05 | Último paso de mobile-first: todos los sitios se rastrean con Googlebot para smartphone y el contenido inaccesible en móvil deja de indexarse. | [1](https://developers.google.com/search/blog/2024/06/mobile-indexing-vlast-final-final) |
| 2024-10-24 | Favicon: mínimo de 8×8 px y recomendado de 48×48 px o más; se elimina el requisito de múltiplos de 48 px. | [1](https://developers.google.com/search/updates) [2](https://developers.google.com/search/docs/appearance/favicon-in-search) |
| 2024-11-19 | Se aclara que site reputation abuse se aplica aunque haya supervisión del propio sitio. | [1](https://developers.google.com/search/updates) |
| 2024-11-29 | Se retira la documentación del cuadro de búsqueda de sitelinks (la función ya no existe) y nositelinkssearchbox pasa a histórico. | [1](https://developers.google.com/search/updates) |
| 2024-12-12 | Nueva edición de WCAG 2.2 como Recomendación del W3C; la versión 2.2 retiró el criterio 4.1.1 Parsing. | [1](https://www.w3.org/TR/WCAG22/) |
| 2024-12-17 | Nueva documentación sobre cómo gestionar el rastreo de la navegación por facetas. | [1](https://developers.google.com/search/updates) |
| 2025-01-15 | Reseñas: se recomienda aceptar solo calificaciones con comentario y nombre del autor. | [1](https://developers.google.com/search/updates) |
| 2025-01-22 | Las migas de pan pasan a mostrarse solo en escritorio. | [1](https://developers.google.com/search/updates) |
| 2025-04-22 | Chrome mantiene las cookies de terceros. En oct 2025 Google retira la mayoría de las API de Privacy Sandbox. | [1](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) [2](https://searchengineland.com/google-officially-shuts-down-privacy-sandbox-463561) |
| 2025-05-21 | Guía oficial para destacar en AI Overviews y AI Mode, más documentación sobre funciones de IA y contenido generado con IA. | [1](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search) [2](https://developers.google.com/search/updates) |
| 2025-06-12 | Se retiran siete tipos de datos estructurados: book actions, course info, ClaimReview, estimated salary, learning video, special announcement y vehicle listing. | [1](https://developers.google.com/search/updates) |
| 2025-06-16 | Los datos de AI Mode se suman a los totales del informe de Rendimiento de Search Console. | [1](https://developers.google.com/search/updates) |
| 2025-09-11 | Nueva versión de las Directrices para evaluadores de calidad, que sigue vigente a noviembre de 2026: definiciones YMYL y ejemplos de AI Overviews. | [1](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf) |
| 2025-09-23 | AI Mode llega en español a escala mundial; Colombia ya lo tenía en inglés desde ago 2025. | [1](https://blog.google/products/search/ai-mode-spanish/) |
| 2025-10-10 | Lighthouse 13.0: las auditorías de rendimiento pasan a insights y se eliminan font-size, offscreen-images, uses-rel-preload, preload-fonts, no-document-write, uses-passive-event-listeners y third-party-facades. | [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.0.0) [2](https://developer.chrome.com/blog/lighthouse-13-0) |
| 2025-11-12 | Se admite el marcado de políticas de envío a nivel de Organization (ShippingService) y la configuración de envíos y devoluciones en Search Console para cualquier comercio online; Search Console prevalece sobre el marcado. | [1](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping) |
| 2025-12-11 | Core update de diciembre de 2025 (18 días). Antes, en 2025: core updates del 13 mar y del 30 jun, y spam update del 26 ago. | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-02-03 | Googlebot: se aclara que lee los primeros 2 MB de cada archivo (64 MB en PDF), sin comprimir. | [1](https://developers.google.com/search/docs/crawling-indexing/googlebot) [2](https://developers.google.com/search/updates) |
| 2026-02-05 | Primer core update exclusivo de Discover (EE. UU., en inglés). | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-02 | Bing Webmaster Tools lanza el informe AI Performance en vista previa pública (citas en Copilot). | [1](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) |
| 2026-03-23 | Google confirma un experimento que reescribe con IA los títulos de los resultados. | [1](https://www.seroundtable.com/google-tests-ai-to-create-title-links-on-serp-41088.html) |
| 2026-03-27 | Core update de marzo de 2026 (12 días), precedido por un spam update el 24 de marzo (19 h 30 min). | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-04-13 | Nueva infracción explícita de spam, back button hijacking, aplicada desde el 15 jun 2026. El 23 nov 2026 se publicó su FAQ. | [1](https://developers.google.com/search/blog/2026/04/back-button-hijacking) [2](https://developers.google.com/search/updates) |
| 2026-04-14 | Los reportes de spam enviados por usuarios pueden originar acciones manuales (aclarado de nuevo el 23 abr). | [1](https://developers.google.com/search/updates) |
| 2026-05-07 | Los resultados enriquecidos de FAQ dejan de mostrarse (aviso del 8 may; documentación retirada el 15 jun 2026). El mismo 7 may sale Lighthouse 13.3 con la categoría «Navegación con agentes». | [1](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [2](https://developers.google.com/search/updates) [3](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.3.0) |
| 2026-05-15 | Las políticas de spam se aplican explícitamente a las respuestas de IA generativa y se publica la guía de optimización para funciones de IA, que desmiente llms.txt, el chunking y el marcado especial. | [1](https://developers.google.com/search/updates) [2](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| 2026-05-21 | Core update de mayo de 2026 (11 días y 21 h). | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-06-03 | Informes de rendimiento de IA generativa en Search Console y control para excluir el sitio de las funciones de IA de la Búsqueda; ambos disponibles para todos los sitios desde el 31 ago 2026. | [1](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) [2](https://support.google.com/webmasters/answer/16908024) [3](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) |
| 2026-06-15 | GA4 vinculado a Ads: Consent Mode pasa a ser el único control de los datos que van a Google Ads y Google Signals deja de serlo. Google aclara además que la Búsqueda no usa llms.txt. | [1](https://support.google.com/analytics/answer/17016975) [2](https://developers.google.com/search/updates) |
| 2026-07-24 | Nueva pauta de fragmentos de reseñas contra reseñas falsas e incentivadas no divulgadas. | [1](https://developers.google.com/search/updates) |
| 2026-08-30 | Cambia la aplicación de la política de reputación del sitio para los usuarios del EEE (documentada el 28 ago 2026). | [1](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) |
| 2026-09-24 | Spam update de septiembre de 2026 (13 días y 16 h), tras los del 24 jun y el 18 ago de 2026. | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-10-27 | Lighthouse 13.6.0, que según sus notas llegaría a PSI en una semana: mejoras de simulación Lantern y ARD v0.91. Antes, la 13.1 (abr) añadió Baseline y la 13.5 (sep), ARD. | [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.6.0) |
| 2026-11-10 | Core update de noviembre de 2026 (13 días y 20 h). | [1](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| 2026-11-24 | Google preanuncia el core update de diciembre de 2026, que afectará a todos los idiomas y países. Ese mismo día publica páginas nuevas sobre los controles de IA generativa y sobre atribución. | [1](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) [2](https://developers.google.com/search/updates) |

## Mitos y prácticas obsoletas que conviene saber rebatir

| Mito | Realidad | Fuentes |
|---|---|---|
| Hay que poner meta keywords. | Google Search no usa la etiqueta meta keywords. | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Existe una densidad de palabras clave ideal (por ejemplo, del 2 al 3 %). | No existe; repetir palabras clave es keyword stuffing, contrario a las políticas de spam. | [1](https://developers.google.com/search/docs/essentials/spam-policies) [2](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| El title debe tener como máximo 60 caracteres y la meta description, entre 155 y 160. | Google no fija límite a ninguno de los dos: los trunca según el ancho del dispositivo y puede reescribirlos. | [1](https://developers.google.com/search/docs/appearance/title-link) [2](https://developers.google.com/search/docs/appearance/snippet) |
| Añadir FAQPage da resultados enriquecidos de preguntas frecuentes. | Dejaron de mostrarse el 7 may 2026; desde 2023 ya solo se mostraban en sitios gubernamentales y de salud. | [1](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [2](https://developers.google.com/search/updates) |
| El marcado HowTo muestra los pasos en Google. | Google lo retiró en 2023: en escritorio, el 13 sep 2023. | [1](https://developers.google.com/search/blog/2023/08/howto-faq-changes) |
| llms.txt es necesario para aparecer en AI Overviews o en Gemini. | Google Search no lo usa: no ayuda ni perjudica. Solo lo revisa una categoría experimental de Lighthouse. | [1](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) [2](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt) |
| Hay que hacer AEO o GEO: dividir el contenido en chunks, reescribirlo para la IA o añadir schema especial. | La guía oficial dice que se pueden ignorar: no hay marcado especial y los datos estructurados no son obligatorios para la IA. | [1](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) [2](https://developers.google.com/search/docs/appearance/ai-features) |
| E-E-A-T es un factor o una puntuación de ranking. | Google responde «No, it's not» y aclara que E-E-A-T no es un factor de ranking específico. | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) [2](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| Cada página necesita un mínimo de 300 o 1.000 palabras. | «The length of the content alone doesn't matter for ranking purposes». | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| El contenido duplicado interno se penaliza. | Es ineficiente, pero no causa una acción manual. Copiar contenido ajeno es otra cosa. | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Poner palabras clave en el dominio o en la URL hace posicionar. | «hardly any effect». El TLD solo importa para segmentar por país. | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| rel=next y rel=prev son obligatorios para paginar. | Google ya no los usa: basta con URL únicas, canonical propia y enlaces <a href>. | [1](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) |
| priority y changefreq en el sitemap mejoran el rastreo. | Google los ignora; lastmod solo cuenta si es preciso. | [1](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| Hay que usar noarchive o revisar la caché de Google. | La función de caché ya no existe y Google ignora noarchive. | [1](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) |
| El sitio debe pasar la Prueba de optimización para móviles o el informe de Usabilidad móvil. | Ambos se retiraron el 1 dic 2023; se usa Lighthouse en su lugar. | [1](https://searchengineland.com/google-officially-drops-mobile-usability-report-mobile-friendly-test-tool-and-mobile-friendly-test-api-435377) [2](https://developers.google.com/search/blog/2016/05/a-new-mobile-friendly-testing-tool) |
| Lighthouse exige objetivos táctiles de 48 px, fuente de 12 px o más y cumplir PWA. | tap-targets y la categoría PWA se eliminaron en la 12.0 (2024) y font-size en la 13.0 (2025). Hoy target-size aplica WCAG 2.5.8 (24 px); los 48 dp son una recomendación de Material 3. | [1](https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0) [2](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.0.0) |
| Sacar 100 en PSI o Lighthouse mejora el ranking. | Lighthouse es una prueba de laboratorio. El ranking usa Core Web Vitals de campo, sin una señal única de experiencia, y la relevancia está por encima. | [1](https://developers.google.com/search/docs/appearance/page-experience) [2](https://web.dev/articles/vitals) |
| El atributo lang le dice a Google el idioma de la página. | Google no usa ni hreflang ni lang para detectar el idioma, aunque WCAG 3.1.1 sí exige lang. | [1](https://developers.google.com/search/docs/specialty/international/localized-versions) [2](https://www.w3.org/TR/WCAG22/) |
| Con LocalBusiness y las reseñas propias se obtienen estrellas. | Las reseñas que controla el propio negocio no son elegibles para estrellas. | [1](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) |
| El favicon debe medir un múltiplo de 48 px, o basta con un SVG. | Mínimo 8×8 px y recomendado más de 48×48 px; la lista de formatos admitidos no incluye SVG. | [1](https://developers.google.com/search/docs/appearance/favicon-in-search) |
| Solo puede haber un H1 y los encabezados deben seguir un orden estricto por SEO. | Google no exige orden ni número de encabezados; el orden es una cuestión de accesibilidad. | [1](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Hay que marcar SearchAction para el cuadro de búsqueda de sitelinks. | La función se retiró en noviembre de 2024. | [1](https://developers.google.com/search/updates) |
| crawl-delay en robots.txt regula a Googlebot. | Google no admite crawl-delay. | [1](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) |
| Un Disallow en robots.txt saca la página del índice. | Solo bloquea el rastreo; la URL puede seguir indexada. Para excluirla, noindex con el rastreo permitido. | [1](https://developers.google.com/search/docs/essentials/technical) |
| Bloquear Google-Extended saca el sitio de AI Overviews. | Google-Extended no afecta a la Búsqueda. Para eso están el control de IA generativa de Search Console o nosnippet. | [1](https://developers.google.com/crawling/docs/google-extended) [2](https://support.google.com/webmasters/answer/16908024) |
| Google exige un banner de cookies o Consent Mode v2 para el tráfico de Colombia. | La política de consentimiento de Google aplica al EEE, Reino Unido y Suiza. Lo que Google sí exige es la política de privacidad de GA y del remarketing. La ley local es aparte y no se evaluó aquí. | [1](https://www.google.com/about/company/user-consent-policy/) [2](https://marketingplatform.google.com/about/analytics/terms/us/) |
| Las advertencias de la Prueba de resultados enriquecidos son errores. | Solo la falta de propiedades obligatorias quita la elegibilidad; las advertencias son recomendaciones. | [1](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) |
| Google penaliza el contenido hecho con IA. | Se permite si es útil y revisado; lo sancionado es el abuso de contenido a escala. | [1](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) [2](https://developers.google.com/search/docs/essentials/spam-policies) |
| Hay un número ideal de enlaces por página. | No lo hay, aunque un número excesivo es una señal de alerta. | [1](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) |
| AggregateOffer sirve para las fichas de comerciante. | Solo vale para fragmentos de producto; las fichas de comerciante exigen Offer con precio mayor que 0. | [1](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| Googlebot lee hasta 15 MB de HTML. | La documentación vigente, aclarada el 3 feb 2026, dice que lee los primeros 2 MB de cada archivo (64 MB en PDF). | [1](https://developers.google.com/search/docs/crawling-indexing/googlebot) |
