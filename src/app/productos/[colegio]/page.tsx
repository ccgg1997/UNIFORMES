import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ProductsCatalog } from "@/components/products-catalog";
import { schools } from "@/data/products";
import { getCatalog } from "@/lib/catalog";
import { PRODUCTS_PATH, productsHref } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import type { SchoolId } from "@/types/product";

/**
 * Una página estática por colegio. Antes el colegio llegaba como
 * ?colegio=, lo que volvía dinámica a /productos: cada clic en
 * "Arquidiocesanos" o "Comfandi" esperaba al inventario 7-11 s.
 */
const SCHOOL_COPY: Record<
  SchoolId,
  { title: string; description: string; heading: string; intro: string; crumb: string }
> = {
  arquidiocesanos: {
    title: "Uniformes Colegios Arquidiocesanos",
    description:
      "Jardinera, blusa, guayabera, pantalón, camisa y sudadera de educación física de los Colegios Arquidiocesanos en Cali. Tallas y precios en línea.",
    heading: "Uniformes de los Colegios Arquidiocesanos",
    intro:
      "Uniforme diario de niña y de niño y uniforme de educación física. Revisa tallas, precios y existencias, y pide por WhatsApp.",
    crumb: "Colegios Arquidiocesanos",
  },
  comfandi: {
    title: "Uniformes Comfandi en Cali",
    description:
      "Camibuso y sudadera del uniforme de los colegios Comfandi en Cali. Revisa tallas, precios y existencias, y pide tu uniforme por WhatsApp.",
    heading: "Uniformes Comfandi",
    intro:
      "Camibuso blanco tipo polo y sudadera azul rey con el logo de Comfandi. Revisa tallas, precios y existencias, y pide por WhatsApp.",
    crumb: "Comfandi",
  },
};

// Solo existen estos colegios: cualquier otro valor responde 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return schools.map((school) => ({ colegio: school.id }));
}

type Props = { params: Promise<{ colegio: string }> };

function isSchool(value: string): value is SchoolId {
  return schools.some((school) => school.id === value);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { colegio } = await params;
  if (!isSchool(colegio)) return {};
  const copy = SCHOOL_COPY[colegio];

  return pageMetadata({
    title: copy.title,
    description: copy.description,
    path: productsHref(colegio),
  });
}

export default async function SchoolProductsPage({ params }: Props) {
  const { colegio } = await params;
  if (!isSchool(colegio)) notFound();

  const copy = SCHOOL_COPY[colegio];
  const products = await getCatalog();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Catálogo", path: PRODUCTS_PATH },
          { name: copy.crumb, path: productsHref(colegio) },
        ])}
      />
      <ProductsCatalog
        products={products}
        activeFilter={colegio}
        heading={copy.heading}
        intro={copy.intro}
      />
    </>
  );
}
