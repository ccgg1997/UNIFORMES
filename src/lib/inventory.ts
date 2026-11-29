import { revalidateTag, unstable_cache } from "next/cache";

import snapshot from "@/data/inventory.json";
import { productDefinitions } from "@/data/products";
import type { ProductVariant } from "@/types/product";

/** Tag que invalida el cron de medianoche. */
export const INVENTORY_TAG = "inventario";

const TOOL = "verificar_inventario";

/**
 * Fuente única de inventario (pedido de Cristian Camilo, 29-nov-2026): un
 * flujo de n8n lee Odoo cada 15 minutos y lo publica aquí, el mismo dato que
 * usa el bot de WhatsApp. Responde el arreglo de verificar_inventario en JSON
 * plano. INVENTORY_URL lo sobrescribe; "off" lo desactiva.
 */
const DEFAULT_INVENTORY_URL =
  "https://n8n.gmlshd.easypanel.host/webhook/inventario-uniformes";

/** Cada cuánto se vuelve a leer el inventario (y se regeneran las páginas). */
const QUINCE_MINUTOS = 900;

/**
 * Cuánto se espera a la fuente de inventario antes de darla por caída. Antes
 * eran 20 s por llamada: cuando el MCP de n8n dejó de responder (corte del
 * 2-nov-2026), cada render de /productos esperaba ~11 s y PageSpeed Insights
 * abortaba la página con net::ERR_TIMED_OUT.
 */
const FETCH_TIMEOUT_MS = 4_000;

/**
 * Tras un fallo no se vuelve a llamar a la fuente durante este tiempo: el
 * siguiente render sirve el respaldo de inmediato en vez de esperar otro
 * timeout. El cron (refreshInventory) ignora la pausa y reintenta siempre.
 */
const FAILURE_COOLDOWN_MS = 10 * 60_000;
let lastFailureAt = 0;

/**
 * Productos que existen en Odoo pero no se publican: la guayabera delgada
 * (la gruesa si va), los logos sueltos y las medias.
 */
const EXCLUIDOS_EXACTOS = new Set(["GUAYABERA NIÑO NORMAL"]);

/**
 * Se compara la PRIMERA PALABRA del nombre, no una subcadena: así cae
 * "MEDIAS BLANCAS" pero se sigue publicando una "CAMISA MEDIA MANGA".
 */
const EXCLUIDOS_POR_PALABRA = new Set(["LOGO", "LOGOS", "MEDIA", "MEDIAS"]);

const excluido = (nombre: string) =>
  EXCLUIDOS_EXACTOS.has(nombre) ||
  EXCLUIDOS_POR_PALABRA.has(nombre.split(" ")[0].toUpperCase());

class IncompleteInventoryError extends Error {
  constructor(
    readonly received: number,
    readonly excluded: string[],
    readonly missing: string[],
  ) {
    super(
      `El MCP devolvió un inventario incompleto (${received}); faltan: ${missing.join(", ")}`,
    );
    this.name = "IncompleteInventoryError";
  }
}

/**
 * Odoo mezcla tallas de letra y de número (y JARDINERA NIÑA trae 2XL, que
 * Number() convertiria en NaN y dejaria el orden indefinido).
 */
const ORDEN_LETRAS = ["XS", "S", "M", "L", "XL", "2XL", "XXL", "3XL"];

export type SizeRow = ProductVariant;

export type OdooProduct = {
  odooName: string;
  sizes: SizeRow[];
};

export type Inventory = {
  updatedAt: string;
  products: OdooProduct[];
  /** true cuando el MCP falló y estamos sirviendo el último snapshot commiteado. */
  stale: boolean;
  /** Variantes crudas recibidas, antes de excluir. */
  received: number;
  /** true cuando faltan productos presentes en el último respaldo completo. */
  truncated: boolean;
  /** Nombres que el filtro dejó por fuera, para que no sea un descarte mudo. */
  excluded: string[];
  /** Productos del último respaldo completo que no llegaron en la consulta. */
  missing: string[];
  /** Fuente que respondió: "webhook", "odoo", "mcp" o "respaldo". */
  source?: string;
};

type OdooVariant = {
  id: number;
  lst_price: number;
  qty_available: number;
  display_name: string;
};

function parseVariants(value: unknown): OdooVariant[] {
  if (!Array.isArray(value)) {
    throw new Error("El MCP no devolvió una lista de variantes");
  }

  const valid = value.every(
    (variant) =>
      typeof variant === "object" &&
      variant !== null &&
      Number.isInteger(variant.id) &&
      variant.id > 0 &&
      Number.isInteger(variant.lst_price) &&
      variant.lst_price >= 0 &&
      Number.isInteger(variant.qty_available) &&
      typeof variant.display_name === "string" &&
      variant.display_name.trim() !== "",
  );

  if (!valid) {
    throw new Error("El MCP devolvió variantes con un formato inválido");
  }

  return value as OdooVariant[];
}

/** El servidor contesta SSE aunque pidamos JSON: hay que extraer el `data:`. */
function parseSse(text: string) {
  const line = text.split("\n").find((l) => l.startsWith("data: "));
  if (!line) throw new Error("Respuesta MCP sin evento data:");
  const payload = JSON.parse(line.slice(6));
  if (payload.error) throw new Error(`MCP error: ${JSON.stringify(payload.error)}`);
  return payload.result;
}

async function rpc(url: string, body: object, sessionId?: string | null) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(sessionId ? { "mcp-session-id": sessionId } : {}),
    },
    body: JSON.stringify({ jsonrpc: "2.0", ...body }),
    cache: "no-store",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`MCP HTTP ${res.status}`);
  return { res, text: await res.text() };
}

/**
 * Llamada a la API externa de Odoo (JSON-RPC, Odoo 18). Se autentica con una
 * API key de un usuario de solo lectura, no con la contraseña: se crea en
 * Odoo > Preferencias > Seguridad de la cuenta > Nueva clave API.
 */
async function odooCall(service: string, method: string, args: unknown[]) {
  const base = process.env.ODOO_URL!.replace(/\/+$/, "");
  const res = await fetch(`${base}/jsonrpc`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "call",
      params: { service, method, args },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Odoo HTTP ${res.status}`);
  const payload = await res.json();
  if (payload.error) {
    throw new Error(
      `Odoo: ${payload.error.data?.message ?? payload.error.message ?? "error"}`,
    );
  }
  return payload.result;
}

type OdooRow = {
  id: number;
  display_name: string;
  lst_price: number;
  qty_available: number;
};

/** Variantes vendibles leídas directo de Odoo, con el mismo formato del MCP. */
async function fetchVariantsFromOdoo(): Promise<OdooVariant[]> {
  const db = process.env.ODOO_DB!;
  const login = process.env.ODOO_LOGIN!;
  const apiKey = process.env.ODOO_API_KEY!;

  const uid = await odooCall("common", "authenticate", [db, login, apiKey, {}]);
  if (!uid) throw new Error("Odoo rechazó el usuario o la API key");

  const rows: OdooRow[] = await odooCall("object", "execute_kw", [
    db,
    uid,
    apiKey,
    "product.product",
    "search_read",
    [[["sale_ok", "=", true]]],
    {
      fields: ["display_name", "lst_price", "qty_available"],
      order: "display_name asc",
    },
  ]);

  // Odoo devuelve flotantes (34000.0, 13.0); el validador exige enteros.
  return parseVariants(
    rows.map((row) => ({
      id: row.id,
      display_name: row.display_name,
      lst_price: Math.round(row.lst_price),
      qty_available: Math.round(row.qty_available),
    })),
  );
}

/** Variantes desde el MCP de n8n (fuente original). */
async function fetchVariantsFromMcp(url: string): Promise<OdooVariant[]> {
  const init = await rpc(url, {
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "manantial-web", version: "1.0" },
    },
  });
  const sessionId = init.res.headers.get("mcp-session-id");
  parseSse(init.text);

  await rpc(url, { method: "notifications/initialized" }, sessionId);

  const call = await rpc(
    url,
    { id: 2, method: "tools/call", params: { name: TOOL, arguments: {} } },
    sessionId,
  );
  const result = parseSse(call.text);
  const content = result?.content?.find(
    (item: { type?: string; text?: string }) =>
      item.type === "text" && typeof item.text === "string",
  );
  if (!content?.text) {
    throw new Error("El MCP no devolvió contenido de inventario");
  }

  return parseVariants(JSON.parse(content.text));
}

type SourceResult = { variants: OdooVariant[]; updatedAt?: string };

/**
 * Webhook de n8n con el inventario ya leído de Odoo. La cabecera
 * X-Inventario-Actualizado trae la hora de la última lectura buena.
 */
async function fetchFromWebhook(url: string): Promise<SourceResult> {
  const res = await fetch(url, {
    headers: { accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Webhook de inventario HTTP ${res.status}`);
  const variants = parseVariants(await res.json());
  const stamp = res.headers.get("x-inventario-actualizado");
  const updatedAt =
    stamp && !Number.isNaN(Date.parse(stamp))
      ? new Date(stamp).toISOString()
      : undefined;
  return { variants, updatedAt };
}

/**
 * Fuentes en orden: el webhook de n8n (por defecto), Odoo directo si están
 * sus cuatro variables y el MCP de n8n. Si todas fallan, el sitio vive del
 * respaldo commiteado.
 */
function configuredSources(): { name: string; load: () => Promise<SourceResult> }[] {
  const { ODOO_URL, ODOO_DB, ODOO_LOGIN, ODOO_API_KEY, ODOO_MCP_URL } =
    process.env;
  const webhook = process.env.INVENTORY_URL?.trim() || DEFAULT_INVENTORY_URL;
  const sources: { name: string; load: () => Promise<SourceResult> }[] = [];

  if (webhook !== "off") {
    sources.push({ name: "webhook", load: () => fetchFromWebhook(webhook) });
  }
  if (ODOO_URL && ODOO_DB && ODOO_LOGIN && ODOO_API_KEY) {
    sources.push({
      name: "odoo",
      load: async () => ({ variants: await fetchVariantsFromOdoo() }),
    });
  }
  if (ODOO_MCP_URL) {
    sources.push({
      name: "mcp",
      load: async () => ({ variants: await fetchVariantsFromMcp(ODOO_MCP_URL) }),
    });
  }
  return sources;
}

/** Letras primero en su orden natural, luego numéricas ascendente, y al final
 *  cualquier cosa que no sea talla (MEDIAS llega sin paréntesis). */
export function sortSizes(sizes: SizeRow[]) {
  const rango = (size: string): [number, number] => {
    const letra = ORDEN_LETRAS.indexOf(size.toUpperCase());
    if (letra !== -1) return [0, letra];
    const numero = Number(size);
    return Number.isFinite(numero) && size.trim() !== ""
      ? [1, numero]
      : [2, 0];
  };
  return [...sizes].sort((a, b) => {
    const [ga, va] = rango(a.size);
    const [gb, vb] = rango(b.size);
    return ga !== gb ? ga - gb : va - vb || a.size.localeCompare(b.size, "es");
  });
}

function productName(displayName: string) {
  const match = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(displayName);
  return (match ? match[1] : displayName).replace(/\s+/g, " ").trim();
}

/** Odoo nombra cada variante `PRODUCTO  (TALLA)`. */
export function groupVariants(variants: OdooVariant[]): OdooProduct[] {
  const byProduct = new Map<string, SizeRow[]>();
  for (const variant of variants) {
    const match = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(variant.display_name);
    const odooName = productName(variant.display_name);
    if (excluido(odooName)) continue;
    if (!byProduct.has(odooName)) byProduct.set(odooName, []);
    byProduct.get(odooName)!.push({
      odooId: variant.id,
      size: match ? match[2].trim() : "",
      price: variant.lst_price,
      stock: variant.qty_available,
    });
  }
  return [...byProduct.entries()]
    .map(([odooName, sizes]) => ({ odooName, sizes: sortSizes(sizes) }))
    .sort((a, b) => a.odooName.localeCompare(b.odooName, "es"));
}

/** Lo descartado se reporta, no se descarta en silencio. */
export function excludedNames(variants: OdooVariant[]) {
  const fuera = new Set<string>();
  for (const variant of variants) {
    const odooName = productName(variant.display_name);
    if (excluido(odooName)) fuera.add(odooName);
  }
  return [...fuera].sort((a, b) => a.localeCompare(b, "es"));
}

function missingExpectedNames(variants: OdooVariant[]) {
  const received = new Set(
    variants.map((variant) => productName(variant.display_name)),
  );
  return productDefinitions
    .map((product) => product.odooName)
    .filter((name) => !received.has(name));
}

async function fetchInventory({ force = false } = {}): Promise<Inventory> {
  const sources = configuredSources();
  if (!sources.length) {
    throw new Error(
      "Sin fuente de inventario: INVENTORY_URL está en off y no hay ODOO_URL… ni ODOO_MCP_URL",
    );
  }
  if (!force && Date.now() - lastFailureAt < FAILURE_COOLDOWN_MS) {
    throw new Error("La fuente de inventario falló hace poco; se usa el respaldo");
  }

  // La primera fuente que responda completa gana; una respuesta incompleta
  // cuenta como fallo y se prueba la siguiente.
  const errors: string[] = [];
  let incomplete: IncompleteInventoryError | null = null;
  for (const source of sources) {
    try {
      const { variants, updatedAt } = await source.load();
      const excluded = excludedNames(variants);
      const missing = missingExpectedNames(variants);
      if (!variants.length || missing.length) {
        incomplete = new IncompleteInventoryError(variants.length, excluded, missing);
        errors.push(`${source.name}: ${incomplete.message}`);
        continue;
      }

      lastFailureAt = 0;
      return {
        updatedAt: updatedAt ?? new Date().toISOString(),
        products: groupVariants(variants),
        stale: false,
        received: variants.length,
        truncated: false,
        excluded,
        missing: [],
        source: source.name,
      };
    } catch (error) {
      errors.push(
        `${source.name}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  lastFailureAt = Date.now();
  if (incomplete) throw incomplete;
  throw new Error(`Ninguna fuente de inventario respondió (${errors.join("; ")})`);
}

let preparedInventory: Inventory | null = null;

async function loadInventoryForCache() {
  const prepared = preparedInventory;
  preparedInventory = null;
  return prepared ?? fetchInventory();
}

// 15 minutos: el mismo ritmo con el que n8n relee Odoo. Las páginas que
// leen el catálogo heredan este periodo de regeneración (ISR).
const cached = unstable_cache(loadInventoryForCache, ["odoo-inventario"], {
  tags: [INVENTORY_TAG],
  revalidate: QUINCE_MINUTOS,
});

/**
 * El cron valida primero una respuesta fresca sin tocar el último caché bueno.
 * Solo después la promueve a la entrada cacheada que consumen las páginas.
 */
export async function refreshInventory(): Promise<Inventory> {
  const fresh = await fetchInventory({ force: true });
  preparedInventory = fresh;
  revalidateTag(INVENTORY_TAG, { expire: 0 });

  try {
    return await cached();
  } finally {
    preparedInventory = null;
  }
}

/**
 * El catch va por fuera del caché a propósito: así un fallo del MCP no queda
 * cacheado 24h y el siguiente request lo reintenta, mientras tanto servimos el
 * último snapshot commiteado.
 */
export async function getInventory(): Promise<Inventory> {
  try {
    return await cached();
  } catch (error) {
    console.error(
      "[inventario] Fuente no disponible, usando el respaldo:",
      error instanceof Error ? `${error.name}: ${error.message}` : error,
    );
    const variants = snapshot.products.flatMap((product) =>
      product.sizes.map((size) => ({
        id: size.odooId,
        lst_price: size.price,
        qty_available: size.stock,
        display_name: `${product.odooName} (${size.size})`,
      })),
    );
    const incomplete =
      error instanceof IncompleteInventoryError ? error : null;

    return {
      updatedAt: snapshot.updatedAt,
      products: groupVariants(variants),
      stale: true,
      received: incomplete?.received ?? variants.length,
      truncated: Boolean(incomplete),
      excluded: incomplete?.excluded ?? excludedNames(variants),
      missing: incomplete?.missing ?? [],
      source: "respaldo",
    };
  }
}
