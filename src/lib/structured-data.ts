import { formatPrice, WHATSAPP_PHONE } from "@/data/products";
import { BUSINESS_ADDRESS, SITE_NAME, SITE_URL } from "@/lib/site";
import type { Product } from "@/types/product";

/** Convierte una ruta interna en URL absoluta sobre el dominio canónico. */
export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}

const BUSINESS_ID = `${SITE_URL}/#negocio`;

/** Enlace a la tienda en Google Maps a partir de la dirección pública. */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.city}, ${BUSINESS_ADDRESS.region}, Colombia`,
)}`;

/** "$28.000 - $77.000" a partir de las variantes publicadas. */
export function priceRangeOf(products: Product[]) {
  const prices = products.flatMap((product) =>
    product.variants.map((variant) => variant.price),
  );
  if (!prices.length) return undefined;
  return `${formatPrice(Math.min(...prices))} - ${formatPrice(Math.max(...prices))}`;
}

/** Negocio local: tienda física de ropa en Cali. */
export const localBusinessJsonLd = (priceRange?: string) => ({
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  description:
    "Tienda de uniformes escolares en Cali para Colegios Arquidiocesanos y Comfandi.",
  url: SITE_URL,
  telephone: `+${WHATSAPP_PHONE}`,
  image: absoluteUrl("/images/og/manantial-de-moda.jpg"),
  logo: absoluteUrl("/icon.png"),
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_ADDRESS.street,
    addressLocality: BUSINESS_ADDRESS.city,
    addressRegion: BUSINESS_ADDRESS.region,
    addressCountry: BUSINESS_ADDRESS.country,
  },
  hasMap: MAPS_URL,
  areaServed: { "@type": "City", name: "Cali" },
  ...(priceRange ? { priceRange } : {}),
  currenciesAccepted: "COP",
});

/** Nombre del sitio en los resultados de Google. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#sitio`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "es-CO",
  publisher: { "@id": BUSINESS_ID },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
