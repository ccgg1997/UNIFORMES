"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

import { GA4_ID, GOOGLE_ADS_ID, GTM_ID } from "@/lib/analytics";
import { LEGAL_PATHS } from "@/lib/legal";

/**
 * Aviso de cookies y carga condicionada de Google (Ads, GA4 y Tag Manager).
 *
 * Antes las etiquetas de Google cargaban en todas las visitas, sin aviso ni
 * política de privacidad: dejaban la cookie _gcl_au y alimentaban listas de
 * remarketing. La Ley 1581 de 2012 pide autorización previa e informada para
 * tratar datos personales, y la política de publicidad personalizada de Google
 * Ads exige informar el uso de cookies y remarketing. Ahora nada de Google se
 * descarga hasta que la persona pulsa "Aceptar"; "Rechazar" pesa lo mismo.
 */

const STORAGE_KEY = "mm-consent-v1";
/** La decisión se vuelve a preguntar al año. */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const OPEN_EVENT = "mm:consent-open";

type Decision = "granted" | "denied";

type GoogleWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readDecision(): Decision | "none" {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return "none";
    const saved = JSON.parse(raw) as { status?: string; at?: string };
    if (!saved.at || Date.now() - Date.parse(saved.at) > MAX_AGE_MS) return "none";
    return saved.status === "granted" || saved.status === "denied"
      ? saved.status
      : "none";
  } catch {
    // Safari privado o almacenamiento bloqueado: se vuelve a preguntar.
    return "none";
  }
}

let reopened = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  window.addEventListener(OPEN_EVENT, listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
    window.removeEventListener(OPEN_EVENT, listener);
  };
}

/** Texto primitivo para que useSyncExternalStore compare por valor. */
const getSnapshot = () => `${readDecision()}|${reopened ? "open" : "closed"}`;
const getServerSnapshot = () => "unknown|closed";

/** Abre de nuevo el aviso (enlace "Preferencias de cookies" del pie). */
export function openConsentPreferences() {
  reopened = true;
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function inject(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

let googleLoaded = false;

function loadGoogleTags() {
  if (googleLoaded) return;
  googleLoaded = true;

  const scope = window as GoogleWindow;
  scope.dataLayer = scope.dataLayer ?? [];
  scope.gtag = function gtag() {
    // gtag.js espera el objeto `arguments`, no un arreglo.
    // eslint-disable-next-line prefer-rest-params
    scope.dataLayer!.push(arguments);
  };

  scope.gtag("consent", "default", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  scope.gtag("js", new Date());
  scope.gtag("config", GOOGLE_ADS_ID);
  if (GA4_ID) scope.gtag("config", GA4_ID);
  inject(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);

  if (GTM_ID) {
    scope.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }
}

/** Borra las cookies de Google que hayan quedado de una aceptación previa. */
function clearGoogleCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0]?.trim();
    if (!name || !/^(_gcl_|_ga|_gid|_gat)/.test(name)) continue;
    for (const domain of ["", `; domain=.${host}`, `; domain=${host}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

function decide(status: Decision) {
  const previous = readDecision();
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ status, at: new Date().toISOString() }),
    );
  } catch {
    // Sin almacenamiento la decisión vale solo para esta visita.
  }
  reopened = false;
  notify();

  // Retirar el permiso: los scripts ya cargados no se pueden descargar, así
  // que se borran sus cookies y se recarga la página sin ellos.
  if (status === "denied" && (previous === "granted" || googleLoaded)) {
    (window as GoogleWindow).gtag?.("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    clearGoogleCookies();
    window.location.reload();
  }
}

export function ConsentManager() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [decision, open] = snapshot.split("|");

  useEffect(() => {
    if (decision === "granted") loadGoogleTags();
  }, [decision]);

  const visible = decision === "none" || (decision !== "unknown" && open === "open");
  if (!visible) return null;

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-[calc(84px+env(safe-area-inset-bottom))] z-[45] rounded-2xl border border-border bg-background p-4 shadow-[0_18px_40px_rgba(7,28,58,0.18)] md:inset-x-auto md:bottom-5 md:right-5 md:max-w-[420px] md:p-5"
    >
      <p className="text-sm font-extrabold text-ink">Cookies y privacidad</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
        Con tu permiso usamos cookies de Google para medir las visitas y saber
        qué anuncios te trajeron. Si las rechazas, el sitio funciona igual.{" "}
        <Link
          href={`${LEGAL_PATHS.privacy}#cookies`}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Política de privacidad y cookies
        </Link>
      </p>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => decide("denied")}
          className="btn btn-secondary h-11 px-4 text-[13px]"
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          className="btn btn-primary h-11 px-4 text-[13px]"
        >
          Aceptar
        </button>
      </div>
    </section>
  );
}

/** Botón del pie para cambiar la decisión en cualquier momento. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      Preferencias de cookies
    </button>
  );
}
