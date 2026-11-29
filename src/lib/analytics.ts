type DataLayerEvent = Record<string, unknown> & { event: string };

type Gtag = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
};

/** Google Ads: cuenta y acción de conversión "contacto por WhatsApp". */
export const GOOGLE_ADS_ID = "AW-18416101049";
export const GOOGLE_ADS_CONVERSION = `${GOOGLE_ADS_ID}/V9pzCLmdz-ocELnNvc1E`;

/**
 * Contenedor de Tag Manager (GTM-5GFGPG26). El 29-nov-2026 estaba vacío: sin
 * etiquetas publicadas, pesaba 335 KB y ~420 ms de CPU en móvil sin hacer
 * nada. Solo se carga si se define NEXT_PUBLIC_GTM_ID. Ojo: si se le agrega la
 * etiqueta de Google Ads, la conversión contaría doble con el gtag de abajo.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || null;

/** GA4 opcional: se activa al definir NEXT_PUBLIC_GA4_ID (G-XXXXXXX). */
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID?.trim() || null;

/**
 * Empuja un evento a la cola de dataLayer. Antes del consentimiento la cola
 * solo vive en memoria: ningún script de Google la lee.
 */
export function pushDataLayer(payload: DataLayerEvent) {
  if (typeof window === "undefined") return;
  const scope = window as AnalyticsWindow;
  scope.dataLayer = scope.dataLayer ?? [];
  scope.dataLayer.push(payload);
}

type LeadItem = { item_id: string; item_name: string; quantity: number };

/**
 * Un cliente abrió WhatsApp para pedir o consultar: es la conversión del
 * sitio (no hay checkout). Antes la conversión de Google Ads se disparaba en
 * CADA carga de página desde el layout, lo que inflaba los resultados y
 * entrenaba las pujas con visitas, no con contactos.
 *
 * Sin consentimiento `gtag` no existe y solo queda el evento en memoria.
 */
export function trackWhatsAppLead({
  origen,
  value,
  items,
}: {
  origen: "carrito" | "producto" | "general";
  value?: number;
  items?: LeadItem[];
}) {
  pushDataLayer({
    event: "whatsapp_lead",
    origen,
    currency: "COP",
    ...(value ? { value } : {}),
    ...(items ? { items } : {}),
  });

  if (typeof window === "undefined") return;
  const gtag = (window as AnalyticsWindow).gtag;
  if (typeof gtag !== "function") return;

  gtag("event", "conversion", {
    send_to: GOOGLE_ADS_CONVERSION,
    ...(value ? { value, currency: "COP" } : {}),
  });
  // Evento recomendado de GA4 para formularios/contactos de venta.
  gtag("event", "generate_lead", {
    lead_source: `whatsapp_${origen}`,
    ...(value ? { value, currency: "COP" } : {}),
  });
}
