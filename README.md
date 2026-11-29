# Manantial de Moda — Catálogo de uniformes

Catálogo de uniformes escolares para Colegios Arquidiocesanos y Comfandi. Inicio (hero, acceso rápido por colegio, carrusel de prendas y FAQ), `/productos` (grilla completa), `/productos/arquidiocesanos` y `/productos/comfandi` (una página estática por colegio), páginas legales y `/inventario` (consulta interna, sin indexar). Hay carrito pero no checkout ni pagos en línea: se agregan varias prendas y se envían en un solo mensaje de WhatsApp, o se consulta una sola prenda directamente desde su ficha.

## Stack

- Next.js 16 (App Router, una sola ruta)
- React 19 + TypeScript
- Tailwind CSS 4 (solo light mode)

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Inventario y precios

Odoo es la única fuente de tallas, precios y existencias. El sitio enlaza cada
variante mediante `odooName` y conserva nombre comercial, colegio e imagen como
metadatos de presentación locales.

Fuentes, en orden de prioridad (`src/lib/inventory.ts`):

1. **Webhook de n8n** `https://n8n.gmlshd.easypanel.host/webhook/inventario-uniformes`
   (por defecto, sin variables): un flujo relee Odoo cada 15 minutos y publica
   el mismo dato que usa el bot de WhatsApp. `INVENTORY_URL` lo sobrescribe.
2. **Odoo directo** por JSON-RPC, si existen `ODOO_URL`, `ODOO_DB`,
   `ODOO_LOGIN` y `ODOO_API_KEY`. La API key debe ser de un usuario de solo
   lectura (Odoo → Preferencias → Seguridad de la cuenta → Nueva clave API).
3. **MCP de n8n** (`ODOO_MCP_URL`, herramienta `verificar_inventario`). El
   servidor de `rqb86j` dejó de responder el 2 de noviembre de 2026.
4. **Respaldo commiteado** `src/data/inventory.json`, nunca un precio fijo
   manual. Se regeneró el 29 de noviembre de 2026 con los datos de Odoo.

Reglas que evitan que una fuente caída vuelva lento el sitio:

- Cada llamada espera como máximo 4 s; tras un fallo no se reintenta durante
  10 minutos y se sirve el respaldo de inmediato. Antes, cada visita a
  `/productos` esperaba ~11 s y PageSpeed Insights abortaba con
  `net::ERR_TIMED_OUT`.
- Todas las páginas son estáticas y se regeneran cada 15 minutos (ISR). El filtro por colegio vive en
  `/productos/[colegio]`; las URLs viejas `/productos?colegio=…` redirigen
  con 308 (`next.config.ts`).
- Vercel llama `/api/revalidar-inventario` a las `05:00 UTC` (medianoche en
  Colombia): valida la fuente sin pausa y, si responde bien, regenera todo el
  sitio.

En producción deben existir `CRON_SECRET` y una de las dos fuentes. Vercel
envía `CRON_SECRET` como `Authorization: Bearer …` al ejecutar el cron.

Para actualizar manualmente el respaldo:

```bash
pnpm sync:inventory                                   # Odoo directo o MCP
node scripts/sync-inventory.mjs --from-file variantes.json   # exportación de Odoo
```

## SEO, medición y cumplimiento

La URL canónica es `https://www.manantialdemoda.com` (`src/lib/site.ts`; se
puede sobreescribir con `NEXT_PUBLIC_SITE_URL`).

- Metadatos completos por página con `pageMetadata()` (`src/lib/seo.ts`):
  título, descripción, canónica, Open Graph y X con la imagen
  `public/images/og/manantial-de-moda.jpg` (1200×630, prendas reales).
- JSON-LD: `WebSite`, `ClothingStore` con rango de precios del catálogo y
  enlace a Maps, `BreadcrumbList` en el catálogo y `FAQPage` en el inicio
  (`src/lib/structured-data.ts`).
- Iconos cuadrados (favicon.ico, icon.png y apple-icon.png en `src/app`)
  generados desde la mascota con `python scripts/generar-iconos-y-og.py`.
- `robots.txt` bloquea solo `/api/` y `/page/`; `/inventario` lleva
  `noindex` (meta y cabecera) y queda rastreable para que Google lo lea.
- Cabeceras de seguridad en `next.config.ts`.
- **Cookies:** Google (Ads, GA4 y Tag Manager) solo se descarga si la persona
  pulsa «Aceptar» en el aviso (`src/components/consent-manager.tsx`). La
  decisión dura 12 meses y se cambia desde «Preferencias de cookies» en el pie.
- **Conversión de Google Ads:** se envía en el clic real a WhatsApp
  (`trackWhatsAppLead` en `src/lib/analytics.ts`), nunca al cargar la página.
  GA4 se activa con `NEXT_PUBLIC_GA4_ID`; Tag Manager con
  `NEXT_PUBLIC_GTM_ID` (sin publicar ahí la etiqueta de Ads, contaría doble).
- **Páginas legales** (Ley 1581 de 2012 y Ley 1480 de 2011, mod. Ley 2439 de
  2024): `/politica-de-privacidad`, `/terminos-y-condiciones` (retracto,
  reversión, garantía y cambios) y `/pqr` (radicado con fecha y hora). Los
  datos del comerciante y las condiciones comerciales viven en
  `src/lib/legal.ts`: los campos en `null` se muestran como «Pendiente».
- Los mensajes de WhatsApp terminan con la frase de autorización de datos.

### Pasos manuales pendientes

1. Completar en `src/lib/legal.ts` los datos del comerciante (titular o razón
   social, NIT, correo, horario) y las condiciones (medios de pago, entregas,
   garantía y cambios).
2. Crear la API key de solo lectura en Odoo y definir `ODOO_URL`, `ODOO_DB`,
   `ODOO_LOGIN` y `ODOO_API_KEY` en Vercel.
3. **Search Console:** propiedad de dominio `manantialdemoda.com` (DNS), enviar
   `https://www.manantialdemoda.com/sitemap.xml` y pedir indexación de
   `/productos` y `/productos/[colegio]`. Si se verifica por meta etiqueta,
   usar `GOOGLE_SITE_VERIFICATION`.
4. **GA4:** crear la propiedad y poner el ID en `NEXT_PUBLIC_GA4_ID`.
5. **Google Ads:** confirmar que la acción de conversión
   `AW-18416101049/V9pzCLmdz-ocELnNvc1E` es «contacto por WhatsApp». Las
   conversiones registradas antes del 29-nov-2026 venían de cargas de página.
6. **Perfil de Empresa en Google** con el mismo nombre, dirección y teléfono
   del sitio.

## Verificación

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Estructura

```
src/
  app/page.tsx           # Inicio
  app/productos/         # catálogo y /productos/[colegio]
  app/politica-de-privacidad, terminos-y-condiciones, pqr  # páginas legales
  components/            # header, hero, products-section, product-drawer, footer…
  data/products.ts       # metadatos visuales y enlace odooName
  data/inventory.json    # último snapshot validado del MCP
  lib/catalog.ts         # une metadatos con variantes de Odoo
  lib/inventory.ts       # cliente MCP, validación y caché diaria
  lib/whatsapp.ts        # mensajes y enlaces wa.me
  lib/scroll.ts          # scroll suave y filtro por colegio
```

## Privacidad de los activos

La carpeta local `FOTOS/` está excluida del repositorio. Solo se publican en `public/images/` los recursos gráficos necesarios para el catálogo; documentos administrativos y demás material fuente no forman parte del sitio.
