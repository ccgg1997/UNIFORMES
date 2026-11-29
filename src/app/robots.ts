import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /api no es contenido; /page/ se bloquea de forma preventiva por si algún
      // día aparece paginación autogenerada. /inventario NO va aquí: lleva
      // noindex (meta y cabecera X-Robots-Tag), y Google solo puede obedecerlo
      // si puede leer la página.
      disallow: ["/api/", "/page/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
