import type { Metadata } from "next";

import { SITE_NAME } from "@/lib/site";

/** Imagen para compartir: prendas reales, 1200x630 (scripts/generar-iconos-y-og.py). */
export const OG_IMAGE = {
  url: "/images/og/manantial-de-moda.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Manantial de Moda: uniformes escolares en Cali para Colegios Arquidiocesanos y Comfandi",
};

/**
 * Metadatos completos de una página indexable. Next fusiona los metadatos de
 * forma superficial: si una página define `openGraph`, reemplaza TODO el del
 * layout (imagen, locale y nombre del sitio incluidos). Por eso cada página
 * pasa por aquí y declara el bloque entero.
 */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  /** Sin la marca: aquí se agrega "| Manantial de Moda". */
  title: string;
  description: string;
  /** Ruta canónica, empezando por "/". */
  path: string;
  index?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    // Absoluto: la plantilla "%s | …" del layout no se aplica a app/page.tsx
    // (mismo segmento que el layout) y la portada salía sin la marca.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    // Sin la clave cuando es indexable: `robots: undefined` también reemplaza
    // al del layout (max-image-preview: large) y lo borra.
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_CO",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
