import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { ProductsCatalog } from "@/components/products-catalog";
import { getCatalog } from "@/lib/catalog";
import { PRODUCTS_PATH } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Catálogo de uniformes escolares",
  description:
    "Uniforme diario y de educación física de Colegios Arquidiocesanos y Comfandi en Cali: tallas, precios y existencias. Pide por WhatsApp.",
  path: PRODUCTS_PATH,
});

/**
 * Página estática (ISR): no lee searchParams. El filtro por colegio vive en
 * /productos/[colegio]; las URLs viejas ?colegio= se redirigen allí.
 */
export default async function ProductosPage() {
  const products = await getCatalog();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Catálogo", path: PRODUCTS_PATH },
        ])}
      />
      <ProductsCatalog
        products={products}
        activeFilter="todos"
        heading="Catálogo de uniformes escolares"
        intro="Selecciona tu colegio y encuentra las prendas del uniforme diario y de educación física disponibles."
      />
    </>
  );
}
