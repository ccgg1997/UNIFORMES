/**
 * Trae precios, existencias y tallas desde Odoo y los deja en
 * src/data/inventory.json. No toca products.ts: el catálogo del sitio manda
 * sobre nombres e imágenes, este archivo solo aporta los datos que cambian.
 *
 * Uso: node scripts/sync-inventory.mjs [--from-file variantes.json]
 * Fuente, en este orden:
 *   1. --from-file: lista de variantes exportada de Odoo
 *      ([{ id, display_name, lst_price, qty_available }]).
 *   2. Odoo directo: ODOO_URL, ODOO_DB, ODOO_LOGIN y ODOO_API_KEY.
 *   3. El webhook de n8n que relee Odoo cada 15 min (INVENTORY_URL o el de
 *      gmlshd por defecto), si no hay ODOO_MCP_URL.
 *   4. El MCP de n8n: ODOO_MCP_URL (ver .env.local).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/data/inventory.json");
const DEFINITIONS = resolve(ROOT, "src/data/products.ts");
const TOOL = "verificar_inventario";
const LETRAS = ["XS", "S", "M", "L", "XL", "2XL", "XXL", "3XL"];

const URL_MCP = process.env.ODOO_MCP_URL;
const fromFileIndex = process.argv.indexOf("--from-file");
const FROM_FILE = fromFileIndex !== -1 ? process.argv[fromFileIndex + 1] : null;
const ODOO = {
  url: process.env.ODOO_URL?.replace(/\/+$/, ""),
  db: process.env.ODOO_DB,
  login: process.env.ODOO_LOGIN,
  apiKey: process.env.ODOO_API_KEY,
};
const ODOO_DIRECT = Boolean(ODOO.url && ODOO.db && ODOO.login && ODOO.apiKey);
const URL_WEBHOOK =
  process.env.INVENTORY_URL?.trim() ||
  "https://n8n.gmlshd.easypanel.host/webhook/inventario-uniformes";
const USE_WEBHOOK = !FROM_FILE && !ODOO_DIRECT && !URL_MCP && URL_WEBHOOK !== "off";
if (!FROM_FILE && !ODOO_DIRECT && !URL_MCP && !USE_WEBHOOK) {
  console.error(
    "Sin fuente: usa --from-file, o define ODOO_URL, ODOO_DB, ODOO_LOGIN y ODOO_API_KEY, INVENTORY_URL u ODOO_MCP_URL.",
  );
  process.exit(1);
}

/** Webhook de n8n: responde el arreglo de variantes en JSON plano. */
async function fetchVariantsFromWebhook() {
  const res = await fetch(URL_WEBHOOK, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Webhook HTTP ${res.status} ${res.statusText}`);
  return res.json();
}

/** Llamada JSON-RPC a la API externa de Odoo 18. */
async function odooCall(service, method, args) {
  const res = await fetch(`${ODOO.url}/jsonrpc`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", method: "call", params: { service, method, args } }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Odoo HTTP ${res.status} ${res.statusText}`);
  const payload = await res.json();
  if (payload.error) {
    throw new Error(`Odoo: ${payload.error.data?.message ?? payload.error.message}`);
  }
  return payload.result;
}

async function fetchVariantsFromOdoo() {
  const uid = await odooCall("common", "authenticate", [ODOO.db, ODOO.login, ODOO.apiKey, {}]);
  if (!uid) throw new Error("Odoo rechazó el usuario o la API key");
  const rows = await odooCall("object", "execute_kw", [
    ODOO.db,
    uid,
    ODOO.apiKey,
    "product.product",
    "search_read",
    [[["sale_ok", "=", true]]],
    { fields: ["display_name", "lst_price", "qty_available"], order: "display_name asc" },
  ]);
  // Odoo devuelve flotantes (34000.0, 13.0); el validador exige enteros.
  return rows.map((row) => ({
    id: row.id,
    display_name: row.display_name,
    lst_price: Math.round(row.lst_price),
    qty_available: Math.round(row.qty_available),
  }));
}

/** El servidor responde SSE aunque pidamos JSON: hay que sacar el `data:`. */
function parseSse(text) {
  const line = text.split("\n").find((l) => l.startsWith("data: "));
  if (!line) throw new Error(`Respuesta sin evento data:\n${text.slice(0, 300)}`);
  const payload = JSON.parse(line.slice(6));
  if (payload.error) throw new Error(`MCP error: ${JSON.stringify(payload.error)}`);
  return payload.result;
}

async function rpc(body, sessionId) {
  const res = await fetch(URL_MCP, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(sessionId ? { "mcp-session-id": sessionId } : {}),
    },
    body: JSON.stringify({ jsonrpc: "2.0", ...body }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
  return { res, text: await res.text() };
}

async function fetchVariantsFromMcp() {
  const init = await rpc({
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "manantial-sync", version: "1.0" },
    },
  });
  const sessionId = init.res.headers.get("mcp-session-id");
  parseSse(init.text);

  await rpc({ method: "notifications/initialized" }, sessionId);

  const call = await rpc(
    { id: 2, method: "tools/call", params: { name: TOOL, arguments: {} } },
    sessionId,
  );
  const result = parseSse(call.text);
  return JSON.parse(result.content[0].text);
}

async function fetchVariants() {
  const variants = FROM_FILE
    ? JSON.parse(await readFile(resolve(process.cwd(), FROM_FILE), "utf8"))
    : ODOO_DIRECT
      ? await fetchVariantsFromOdoo()
      : USE_WEBHOOK
        ? await fetchVariantsFromWebhook()
        : await fetchVariantsFromMcp();
  if (!Array.isArray(variants)) {
    throw new Error("La fuente no devolvió una lista de variantes");
  }
  const valid = variants.every(
    (variant) =>
      Number.isInteger(variant?.id) &&
      variant.id > 0 &&
      Number.isInteger(variant?.lst_price) &&
      variant.lst_price >= 0 &&
      Number.isInteger(variant?.qty_available) &&
      typeof variant?.display_name === "string" &&
      variant.display_name.trim() !== "",
  );
  if (!valid) {
    throw new Error("La fuente devolvió variantes con un formato inválido");
  }
  await validateCoverage(variants);
  return variants;
}

function productName(displayName) {
  const match = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(displayName);
  return (match ? match[1] : displayName).replace(/\s+/g, " ").trim();
}

async function validateCoverage(variants) {
  const definitions = await readFile(DEFINITIONS, "utf8");
  const requiredNames = [
    ...definitions.matchAll(/^\s*odooName:\s*"([^"]+)",/gm),
  ].map((match) => match[1]);
  if (!requiredNames.length) {
    throw new Error("No se encontraron productos publicados en products.ts");
  }

  const received = new Set(variants.map((variant) => productName(variant.display_name)));
  const missing = requiredNames.filter((name) => !received.has(name));

  if (!variants.length || missing.length) {
    throw new Error(
      `El MCP devolvió un inventario incompleto; no se sobrescribe el respaldo. Faltan: ${missing.join(", ") || "todos los productos"}`,
    );
  }
}

/** Odoo nombra cada variante `PRODUCTO  (TALLA)`; agrupamos por el nombre base. */
function group(variants) {
  const byProduct = new Map();
  for (const v of variants) {
    const match = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(v.display_name);
    const name = productName(v.display_name);
    const size = match ? match[2].trim() : "";
    if (!byProduct.has(name)) byProduct.set(name, []);
    byProduct.get(name).push({
      odooId: v.id,
      size,
      price: v.lst_price,
      stock: v.qty_available,
    });
  }
  return [...byProduct.entries()].map(([odooName, sizes]) => ({
    odooName,
    sizes: sizes.sort((a, b) => {
      const rango = (size) => {
        const letra = LETRAS.indexOf(size.toUpperCase());
        if (letra !== -1) return [0, letra];
        const numero = Number(size);
        return Number.isFinite(numero) && size.trim() !== "" ? [1, numero] : [2, 0];
      };
      const [ga, va] = rango(a.size);
      const [gb, vb] = rango(b.size);
      return ga !== gb ? ga - gb : va - vb || a.size.localeCompare(b.size, "es");
    }),
  }));
}

const variants = await fetchVariants();
const products = group(variants);

await mkdir(dirname(OUT), { recursive: true });
await writeFile(
  OUT,
  `${JSON.stringify({ updatedAt: new Date().toISOString(), products }, null, 2)}\n`,
  "utf8",
);

const enStock = products.reduce(
  (total, p) => total + p.sizes.filter((s) => s.stock > 0).length,
  0,
);
console.log(
  `OK ${products.length} productos, ${variants.length} tallas (${enStock} con stock) -> src/data/inventory.json`,
);
