import type { MetadataRoute } from "next";

import { schools } from "@/data/products";
import { getInventory } from "@/lib/inventory";
import { LEGAL_PATHS, MERCHANT } from "@/lib/legal";
import { productsHref } from "@/lib/routes";
import { absoluteUrl } from "@/lib/structured-data";

/**
 * Solo las páginas indexables: /inventario lleva noindex y las URLs viejas
 * ?colegio= redirigen a /productos/[colegio]. El lastmod del catálogo es la
 * fecha real del inventario, no la del build.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { updatedAt } = await getInventory();
  const catalogDate = new Date(updatedAt);
  const policiesDate = new Date(`${MERCHANT.policiesEffectiveDate}T12:00:00-05:00`);

  return [
    { url: absoluteUrl("/"), lastModified: catalogDate, priority: 1 },
    { url: absoluteUrl(productsHref()), lastModified: catalogDate, priority: 0.9 },
    ...schools.map((school) => ({
      url: absoluteUrl(productsHref(school.id)),
      lastModified: catalogDate,
      priority: 0.9,
    })),
    { url: absoluteUrl(LEGAL_PATHS.terms), lastModified: policiesDate, priority: 0.3 },
    { url: absoluteUrl(LEGAL_PATHS.privacy), lastModified: policiesDate, priority: 0.3 },
    { url: absoluteUrl(LEGAL_PATHS.pqr), lastModified: policiesDate, priority: 0.3 },
  ];
}
