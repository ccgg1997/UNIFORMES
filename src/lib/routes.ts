import type { SchoolId } from "@/types/product";

export const PRODUCTS_PATH = "/productos";

/**
 * Query que antes preseleccionaba el colegio (/productos?colegio=comfandi).
 * Ya no se lee en el servidor: leerla volvía dinámica a /productos y cada
 * visita esperaba al inventario (~7-11 s). next.config.ts redirige esas URLs
 * viejas a la página estática de cada colegio.
 */
export const SCHOOL_PARAM = "colegio";

/**
 * Cada colegio tiene su propia página estática: /productos/comfandi y
 * /productos/arquidiocesanos. El header, el hero y las tarjetas de colegio
 * navegan aquí en vez de hacer scroll a una sección.
 */
export function productsHref(school?: SchoolId) {
  return school ? `${PRODUCTS_PATH}/${school}` : PRODUCTS_PATH;
}
