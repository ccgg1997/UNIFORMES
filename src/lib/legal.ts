/**
 * Páginas legales y datos del comerciante.
 *
 * La Ley 1480 de 2011 (art. 50, lit. a) obliga a quien vende por medios
 * electrónicos a informar "en todo momento" su nombre o razón social, NIT,
 * dirección de notificación judicial, teléfono y correo. El Decreto 1377 de
 * 2013 (art. 13, compilado en el Decreto 1074 de 2015) exige esos mismos datos
 * en la Política de Tratamiento de Datos Personales.
 *
 * Los campos en `null` los debe confirmar la tienda: mientras falten, las
 * páginas legales muestran "Pendiente de publicar" y `missingMerchantData()`
 * los lista (el build de producción avisa en la consola).
 */

export const LEGAL_PATHS = {
  privacy: "/politica-de-privacidad",
  terms: "/terminos-y-condiciones",
  pqr: "/pqr",
} as const;

/** Superintendencia de Industria y Comercio (Ley 1480, art. 50, parágrafo). */
export const SIC_URL = "https://www.sic.gov.co";

export type MerchantData = {
  /** Nombre comercial. */
  tradeName: string;
  /** Nombre del titular (persona natural) o razón social (sociedad). */
  legalName: string | null;
  /** NIT con dígito de verificación, o cédula si es persona natural. */
  taxId: string | null;
  /** Dirección de notificación judicial (la del registro mercantil). */
  address: string;
  city: string;
  phone: string;
  /** Correo de atención y de solicitudes de datos personales. */
  email: string | null;
  /** Horario de atención de la tienda física y del WhatsApp. */
  hours: string | null;
  /** Fecha desde la que rigen las políticas (AAAA-MM-DD). */
  policiesEffectiveDate: string;
};

export const MERCHANT: MerchantData = {
  tradeName: "Manantial de Moda",
  legalName: null,
  taxId: null,
  address: "Calle 89 # 24J-54, barrio Compartir",
  city: "Cali, Valle del Cauca, Colombia",
  phone: "+57 313 353 4097",
  email: null,
  hours: null,
  policiesEffectiveDate: "2026-11-29",
};

/**
 * Condiciones comerciales que la Ley 1480 obliga a informar antes de la
 * compra (art. 50, lit. c y h; arts. 7 a 16). Las define la tienda: mientras
 * estén en `null`, las páginas muestran "Pendiente de definir".
 */
export const STORE_POLICIES: {
  /** Medios de pago aceptados (art. 50, lit. c). */
  paymentMethods: string[] | null;
  /** Cómo se entrega: recogida en tienda, domicilios, zonas y costos. */
  delivery: string | null;
  /** Plazo de entrega habitual; si no se pacta, el legal es de 30 días. */
  deliveryTime: string | null;
  /** Término de la garantía legal ofrecida para las prendas. */
  warrantyTerm: string | null;
  /** Política voluntaria de cambios por talla o color. */
  exchangePolicy: string | null;
} = {
  paymentMethods: null,
  delivery: null,
  deliveryTime: null,
  warrantyTerm: null,
  exchangePolicy: null,
};

const LABELS: Record<keyof MerchantData, string> = {
  tradeName: "nombre comercial",
  legalName: "titular o razón social",
  taxId: "NIT o cédula",
  address: "dirección",
  city: "ciudad",
  phone: "teléfono",
  email: "correo de atención",
  hours: "horario de atención",
  policiesEffectiveDate: "fecha de vigencia",
};

/** Lo que falta para cumplir el art. 50 de la Ley 1480. */
export function missingMerchantData() {
  return (Object.keys(LABELS) as (keyof MerchantData)[])
    .filter((key) => MERCHANT[key] === null)
    .map((key) => LABELS[key]);
}

/** Valor para mostrar: lo que falta se ve como pendiente, nunca vacío. */
export function show(value: string | null) {
  return value ?? "Pendiente de publicar";
}

export function formatLegalDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00-05:00`).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
