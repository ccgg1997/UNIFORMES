# Auditoría y correcciones de manantialdemoda.com y bolsasromy.com

Fecha: 29 de noviembre de 2026. Este documento resume la auditoría de los dos sitios frente a lo que revisa un auditor de SEO, marketing digital y UX/UI de Google, y frente a la ley colombiana. Dice qué se corrigió en el código, qué falta y quién debe hacerlo. Las listas completas de la investigación, con normas, criterios y fuentes, están en `docs/investigacion/`:

- [requisitos-legales-colombia.md](investigacion/requisitos-legales-colombia.md): 119 requisitos con norma, implementación, verificación del auditor y riesgo.
- [criterios-google-seo-ux.md](investigacion/criterios-google-seo-ux.md): 148 criterios de Google, las auditorías vigentes de Lighthouse, las prácticas de UX para comercio y los mitos que conviene rebatir.

## Cómo se auditó

- Sitios en producción revisados con curl: redirecciones, cabeceras, robots.txt, sitemap, HTML servido, datos estructurados y la página 404.
- Revisión en Chrome: PageSpeed Insights (móvil y escritorio), Prueba de resultados enriquecidos, cookies y peticiones a Google antes y después de interactuar, y vista de celular a 390 px.
- Búsquedas en Google: `site:` de cada dominio, búsqueda de marca y búsquedas comerciales ("uniformes escolares cali", "bolsas de regalo al por mayor cali").
- Datos de Odoo (solo lectura) para comparar precios y existencias publicados contra el inventario real.
- Investigación documental: Ley 1581 de 2012, Decreto 1377 de 2013, Ley 1480 de 2011 (modificada por la Ley 2439 de 2024), Ley 2300 de 2023, conceptos y sanciones de la SIC, y la documentación oficial de Google. Los artículos clave (art. 47 y art. 50 de la Ley 1480, art. 13 y art. 15 del Decreto 1377) se verificaron en la fuente oficial.

## Puntajes de PageSpeed Insights antes de las correcciones

| Página | Rendimiento | Accesibilidad | Prácticas | SEO | Nota |
|---|---|---|---|---|---|
| manantialdemoda.com, móvil | 89 | 96 | 100 | 100 | TBT 420 ms por Tag Manager y la etiqueta de Ads |
| manantialdemoda.com, escritorio | 100 | 96 | 100 | 100 | Contraste insuficiente en las etiquetas del hero |
| manantialdemoda.com/productos | — | — | — | — | **La prueba falló: `net::ERR_TIMED_OUT`** |
| bolsasromy.com, móvil | 94 | 100 | 100 | 100 | LCP 2,4 s (el umbral es 2,5 s) |
| bolsasromy.com, escritorio | 99 | 100 | 100 | 100 | |
| bolsasromy.com/disena-tu-bolsa, móvil | 67 | 97 | 100 | 100 | TBT 2.410 ms por la carga del 3D |

### Después de publicar (29-nov-2026, producción, móvil)

| Página | Rendimiento | Accesibilidad | Prácticas | SEO | Métricas |
|---|---|---|---|---|---|
| manantialdemoda.com | 100 | 100 | 100 | 100 | LCP 0,9 s · TBT 0 ms · CLS 0 |
| manantialdemoda.com/productos/comfandi | 99 | 100 | 100 | 100 | LCP 2,0 s · TBT 10 ms · CLS 0 (antes la prueba fallaba) |
| bolsasromy.com/disena-tu-bolsa | 99 | 100 | 100 | 100 | LCP 1,1 s · TBT 20 ms · CLS 0,065 (antes TBT 2.410 ms) |

Medido sin aceptar cookies, que es como lo mide PageSpeed Insights.

## Manantial de Moda (manantialdemoda.com)

### Hallazgos y estado

| # | Hallazgo | Evidencia | Estado |
|---|---|---|---|
| 1 | `/productos` tardaba ~11 s en cada visita y PageSpeed Insights no podía medirla. El MCP de inventario (`uniformes-mcp-n8n.rqb86j…`) dejó de responder el 2-nov y cada visita lo esperaba. Los filtros por colegio tardaban ~7 s. | TTFB de 11 s, `cache-control: private, no-store`, `x-vercel-cache: MISS` | **Corregido.** Todas las páginas son estáticas, cada colegio tiene su página (`/productos/arquidiocesanos`, `/productos/comfandi`) y las URLs viejas redirigen con 308. El inventario espera 4 s como máximo y no reintenta durante 10 min. En local: TTFB de ~10 ms y 56 ms para cambiar de colegio. |
| 2 | Existencias de agosto publicadas como actuales: tallas marcadas como agotadas que sí había. Las preguntas frecuentes decían "se sincronizan todos los días" y Google lo repetía en su resumen con IA. | Guayabera gruesa S: web 0, Odoo 28. Sudadera de educación física 6: web 0, Odoo 10. | **Corregido en parte.** El respaldo se regeneró con el Odoo del 29-nov y la frase falsa se retiró. Para volver a sincronizar a diario falta la API key de Odoo (ver Pendientes). |
| 3 | Google Ads registraba una conversión en cada carga de página. | `gtag('event','conversion')` en el layout; petición `pagead/conversion` al abrir la portada | **Corregido.** La conversión (y `generate_lead` para GA4) se envía en el clic real a WhatsApp, con el valor del carrito o de la prenda. |
| 4 | Remarketing sin política de privacidad, sin aviso de cookies y sin Consent Mode. | Cookie `_gcl_au`, peticiones `rmkt/collect` y `1p-user-list`, `gcd=13l3l3l3l1l1` | **Corregido.** Nada de Google se descarga hasta pulsar "Aceptar" en el aviso, que tiene "Rechazar" con el mismo peso. La decisión dura 12 meses y se cambia desde el pie; rechazar después de aceptar borra las cookies. |
| 5 | Faltaban la identificación del comerciante, la política de datos, los términos, el retracto, las garantías, el canal de PQR con radicado y el enlace a la SIC (Ley 1480 art. 50; Ley 1581). | No existían las páginas | **Corregido, con datos pendientes.** Se publican `/politica-de-privacidad`, `/terminos-y-condiciones` y `/pqr` (radicado con fecha y hora). El pie lleva los enlaces y el de la SIC. Faltan razón social, NIT, correo, horario, medios de pago, entregas, garantía y cambios: hoy se ven como "Pendiente". |
| 6 | No había prueba de la autorización de datos en WhatsApp. | Mensajes sin autorización | **Corregido.** Cada mensaje del sitio termina con "Autorizo el tratamiento de mis datos personales" y el enlace a la política, y el carrito avisa antes de enviar. |
| 7 | Favicon no cuadrado (256×300), `/favicon.ico` en 404, sin icono de iOS. Imagen para compartir casi cuadrada y en WebP. | | **Corregido.** Iconos cuadrados con la mascota aprobada e imagen para compartir de 1200×630 en JPEG con prendas reales. |
| 8 | El contenedor de Tag Manager está vacío pero pesaba 335 KB y ~420 ms de CPU en móvil. No había GA4. | El contenedor no tiene etiquetas | **Corregido.** Tag Manager solo se carga si se define `NEXT_PUBLIC_GTM_ID`, y GA4 con `NEXT_PUBLIC_GA4_ID`. Crear la propiedad de GA4 queda pendiente. |
| 9 | El número temporal de WhatsApp de septiembre seguía en el HTML de la 404. | `wa.me/573186517885` | **Corregido.** Se borró el desvío vencido. |
| 10 | Problemas de SEO técnico: | | **Corregido.** |
| | • meta descripciones de 186 a 192 caracteres y título de `/productos` de 68 | | |
| | • la 404 con canónica a la portada | | |
| | • `lang="es"` | | |
| | • sin datos estructurados `WebSite` ni `BreadcrumbList` | | |
| | • `ClothingStore` sin `priceRange` | | |
| | • sitemap con 2 URLs y fecha del build | | |
| | • `robots.txt` bloqueaba `/inventario`, que lleva `noindex` | | |
| 11 | Accesibilidad y móvil: | Lighthouse `color-contrast` | **Corregido.** En 390 px no hay desborde ni textos menores de 11 px. |
| | • contraste de 2,7:1 en la etiqueta de Comfandi | | |
| | • textos de 9 a 11 px | | |
| | • 4 px de desborde horizontal por la flecha del carrusel | | |
| | • sin enlace "Saltar al contenido" | | |
| | • buscador sin foco visible y con zoom en iOS | | |
| 12 | Faltaban las cabeceras de seguridad (solo había HSTS). | | **Corregido.** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`. |
| 13 | La foto del hero muestra uniformes con parches de otra marca ("royal-par") y parece hecha con IA, igual que la tarjeta de Comfandi (parche "uninodal"). El texto alternativo dice que son uniformes de los colegios. | Imágenes `estudiantes-hero2.png` y `colegios/comfandi.webp` | **Pendiente: decisión del negocio.** Ver Pendientes. |
| 14 | Sin Perfil de Empresa en Google: el sitio sale 2.º en orgánico para "uniformes escolares cali", pero no aparece en el mapa local. | Búsqueda del 29-nov | **Pendiente: cuenta de Google.** |
| 15 | Google solo tiene indexada la portada. | `site:manantialdemoda.com` | **Pendiente: Search Console**, después de publicar. |

### Archivos principales que cambiaron

- **Rutas e inventario:** `src/app/productos/page.tsx`, `src/app/productos/[colegio]/page.tsx`, `src/lib/routes.ts`, `next.config.ts`, `src/lib/inventory.ts`, `scripts/sync-inventory.mjs`, `src/data/inventory.json`.
- **Medición y consentimiento:** `src/components/consent-manager.tsx`, `src/lib/analytics.ts`, `src/components/whatsapp-lead-tracker.tsx`, `src/app/layout.tsx`.
- **Legal:** `src/lib/legal.ts`, `src/components/legal-page.tsx`, `src/components/pqr-form.tsx`, `src/app/politica-de-privacidad/`, `src/app/terminos-y-condiciones/`, `src/app/pqr/`, `src/components/footer.tsx`, `src/lib/whatsapp.ts`.
- **SEO:** `src/lib/seo.ts`, `src/lib/structured-data.ts`, `src/components/json-ld.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`, `public/llms.txt`.
- **Iconos e imagen para compartir:** `scripts/generar-iconos-y-og.py`, `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/images/og/manantial-de-moda.jpg`.

## Bolsas Romy (bolsasromy.com)

### Hallazgos y estado

| # | Hallazgo | Evidencia | Estado |
|---|---|---|---|
| 1 | `www.bolsasromy.com` responde 200 con el login del facturador interno ("Usuario: Contraseña: Log in", © 2023), y Google lo tiene indexado como "BolsasRomy". No es caché del navegador: lo devuelve el servidor sin cookies y con consulta anti-caché. | curl y `fetch` con `no-store` | **Pendiente: configuración en Vercel** (ver Pendientes). La redirección de www al dominio principal ya está en `next.config.ts` y funcionará cuando el dominio apunte a este proyecto. |
| 2 | Faltaban la identificación del comerciante, la política de datos, los términos (con mayoristas y bolsas personalizadas), el retracto, las garantías, el canal de PQR con radicado y el enlace a la SIC. | No existían las páginas | **Corregido, con datos por confirmar.** Se publican `/politica-de-privacidad`, `/terminos-y-condiciones` y `/pqr`, más los campos NIT, garantía y cambios en `/admin`. El pie muestra "Distribuidora Bolsas Romy S.A.S. · NIT 901.366.518-2 · Calle 89 # 24J-54 · romybolsas@gmail.com": razón social y NIT salen de directorios públicos y el correo de Odoo, por eso deben confirmarse. |
| 3 | Sin ninguna analítica (no hay GA4 configurado). | Cero peticiones a Google | **Preparado.** Al definir `NEXT_PUBLIC_GA_ID`, GA4 carga solo tras aceptar el aviso de cookies. Sin ese ID no hay aviso ni cookies de terceros. |
| 4 | `/disena-tu-bolsa` en móvil: rendimiento 67 y TBT de 2.410 ms porque el 3D arrancaba al cargar. | PageSpeed Insights | **Corregido.** Primero se ve la bolsa plana y el 3D arranca con la primera interacción, o a los ~5 s de inactividad (medido en local: 5,6 s). |
| 5 | Google aún muestra la versión anterior del sitio ("Bolsas Romy \| Madre 2026", textos sin tildes, `/cotizacion` indexada), y el sitio no aparece en el top 10 para "bolsas de regalo al por mayor cali" ni "cajas para anchetas al por mayor". | Búsquedas del 29-nov | **Pendiente: Search Console.** Enviar el sitemap y pedir indexación. |
| 6 | La temporada activa sigue siendo "Madre 2026" en noviembre. | Portada y `/catalogos` | **Pendiente: decisión del negocio.** |
| 7 | Inconsistencias de nombre, dirección y teléfono (NAP), y no hay Perfil de Empresa. | Sitio: 317 682 79 71. Odoo: 317 882 79 71. Directorios: fijo 602 405 0892. Instagram promete "envíos gratis en Cali" y el sitio no. | **Pendiente: negocio.** |
| 8 | Ajustes técnicos: | | **Corregido.** |
| | • `robots.txt` con `Host:` (Google lo ignora) | | |
| | • `/cotizacion` con meta `noindex, follow` y cabecera `noindex, nofollow` | | |
| | • la 404 con dos meta robots | | |
| | • sitemap sin `lastmod` | | |
| | • contraste del texto de ayuda en el diseñador | | |
| | • la imagen principal sin `fetchpriority="high"` | | |
| 9 | Autorización de datos en WhatsApp y aviso en el cargador del diseñador. | | **Corregido.** Los mensajes terminan con la frase de autorización. El cargador avisa que la imagen se procesa solo en el dispositivo y no se envía a los servidores. |
| 10 | El HTML de cada página pesa 500 a 650 KB: ~376 KB de payload RSC y 123 KB de CSS en línea (`experimental.inlineCss`). | Medición del HTML servido | **Pendiente: mejora opcional.** Las etiquetas Open Graph quedan en el byte ~126 K, dentro de los 300 KB que lee WhatsApp. |

## Pendientes que no se resuelven con código

### Datos que debe confirmar el negocio

**Manantial de Moda.** Van en `src/lib/legal.ts`:

- Titular (persona natural) o razón social, y NIT o cédula.
- Correo de atención y de datos personales, y horario de atención.
- Medios de pago y forma de entrega (recogida en tienda, domicilios en Cali, costos y tiempos).
- Término de garantía y política de cambios de talla.

**Bolsas Romy:**

- Confirmar la razón social "Distribuidora Bolsas Romy S.A.S.", el NIT 901.366.518-2, la dirección de notificación y el correo romybolsas@gmail.com.
- Llenar en `/admin` los medios de pago, envíos, garantía y política de cambios. Mientras producción no tenga KV conectado, estos datos se cambian en `src/lib/site-config/defaults.ts`.
- Teléfono oficial: el sitio dice 317 682 79 71 y Odoo dice 317 882 79 71. Dejar uno solo en todas partes.

### Cuentas y configuración

1. **Vercel, Bolsas Romy:**
   1. Quitar `www.bolsasromy.com` del proyecto del facturador.
   2. Agregarlo al proyecto de este sitio, que ya redirige www al dominio principal.
   3. Si el facturador todavía se usa, publicarlo en un subdominio como `facturador.bolsasromy.com` con `noindex`.
2. **Odoo de Uniformes:**
   1. Crear un usuario de solo lectura y su API key.
   2. Definir en Vercel `ODOO_URL=https://uniformes.gmlshd.easypanel.host`, `ODOO_DB`, `ODOO_LOGIN` y `ODOO_API_KEY`.
   3. Volver a desplegar. Con eso vuelve la sincronización diaria.
3. **Search Console (ambos dominios):**
   1. Verificar por DNS.
   2. Enviar el sitemap.
   3. Pedir indexación de las páginas nuevas.
   4. Revisar el informe de Core Web Vitals al mes.
   - Si Manantial de Moda se verificó con Tag Manager, cambiar a DNS: Tag Manager ya no carga sin consentimiento.
4. **Perfil de Empresa en Google (ambos negocios):**
   - Nombre real, sin palabras clave.
   - Dirección, horario, teléfono y sitio iguales a los del sitio web.
   - Pedir reseñas a todos los clientes, sin incentivos.
5. **GA4:** crear las propiedades y poner los IDs en `NEXT_PUBLIC_GA4_ID` (uniformes) y `NEXT_PUBLIC_GA_ID` (bolsas).
6. **Google Ads:** confirmar que la acción `AW-18416101049/V9pzCLmdz-ocELnNvc1E` es "contacto por WhatsApp" y descartar del análisis las conversiones anteriores al cambio, porque eran cargas de página.
7. **WhatsApp Business (ambos números):** poner en el mensaje de bienvenida un aviso de privacidad corto con el enlace a la política. Si se envían promociones, hacerlo solo con autorización, en los horarios de la Ley 2300 de 2023 (lunes a viernes de 7:00 a 19:00 y sábados de 8:00 a 15:00) y consultando antes el Registro de Números Excluidos de la CRC.
8. **Merchant Center:** hoy no aplica. Las fichas gratuitas exigen que se pueda agregar al carrito y pagar en el sitio, y los pedidos se cierran por WhatsApp.

### Decisiones del negocio

1. **Foto del hero de Manantial de Moda.** Muestra estudiantes con parches "royal-par", y la tarjeta de Comfandi muestra "uninodal". Opciones:
   - fotos reales de las prendas, en maniquí o en plano;
   - fotos con modelos menores de edad con autorización escrita de sus representantes legales (Ley 1581 art. 7 y Decreto 1074 art. 2.2.2.25.2.9).
2. **Marcas de los colegios.** Confirmar que hay autorización para usar los nombres y escudos de los Colegios Arquidiocesanos y de Comfandi en las prendas y en el sitio.
3. **Temporada de Bolsas Romy.** Activar Navidad cuando tenga portada, fotos y PDF, o retirar la referencia a "Madre 2026".

## Cómo verificar después de publicar

1. PageSpeed Insights, móvil y escritorio, de estas URLs. Todas deben dar resultado y no `ERR_TIMED_OUT`:
   - `/`
   - `/productos`
   - `/productos/comfandi`
   - `/disena-tu-bolsa`
2. Prueba de resultados enriquecidos de la portada de cada sitio y de una ficha de Bolsas Romy.
3. Abrir cada sitio en una ventana privada:
   - no debe haber peticiones a Google antes de aceptar el aviso;
   - al aceptar y tocar WhatsApp debe aparecer la petición `pagead/conversion`.
4. Pegar los enlaces en WhatsApp y comprobar la vista previa con imagen.
5. Revisar en Search Console la cobertura del índice y que `www.bolsasromy.com` deje de aparecer como el facturador.
