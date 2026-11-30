import Image from "next/image";
import Link from "next/link";

import { CookiePreferencesButton } from "@/components/consent-manager";
import { SchoolDoodles } from "@/components/school-doodles";
import { ShareButton } from "@/components/share-button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappDisplay, whatsappPhone } from "@/data/products";
import { LEGAL_PATHS, MERCHANT, SIC_URL, show } from "@/lib/legal";
import { productsHref } from "@/lib/routes";
import { BUSINESS_ADDRESS } from "@/lib/site";
import { MAPS_URL } from "@/lib/structured-data";

/** Interlinkeado del sitio: las mismas rutas que usan el header y las cards. */
const FOOTER_LINKS = [
  { href: "/", label: "Inicio" },
  { href: productsHref(), label: "Todos los productos" },
  { href: productsHref("arquidiocesanos"), label: "Uniformes Arquidiocesanos" },
  { href: productsHref("comfandi"), label: "Uniformes Comfandi" },
  { href: "/#preguntas-frecuentes", label: "Preguntas frecuentes" },
];

/**
 * Lo que la Ley 1480 (art. 50) y las directrices de calidad de Google piden
 * tener a la vista en una tienda: condiciones, cambios, retracto, PQR,
 * datos personales y el enlace a la autoridad de protección al consumidor.
 */
const LEGAL_LINKS = [
  { href: LEGAL_PATHS.terms, label: "Términos y condiciones" },
  { href: `${LEGAL_PATHS.terms}#cambios`, label: "Cambios y garantías" },
  { href: `${LEGAL_PATHS.terms}#retracto`, label: "Derecho de retracto" },
  { href: LEGAL_PATHS.privacy, label: "Política de tratamiento de datos" },
  { href: LEGAL_PATHS.pqr, label: "Peticiones, quejas y reclamos" },
];

const linkClass =
  "inline-flex min-h-6 items-center text-[13px] text-muted transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <SchoolDoodles
        className="pointer-events-none absolute -right-4 -top-6 h-[190%] w-auto opacity-70"
      />

      <div className="relative mx-auto w-full max-w-[1180px] px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex items-start gap-4">
            {/* El logo aprobado el 29-nov-2026, el mismo del encabezado. */}
            <Image
              src="/images/brand/logo-manantial.webp"
              alt="Manantial de Moda"
              width={1024}
              height={974}
              className="h-20 w-auto"
            />
            <div>
              <p className="text-[13px] font-extrabold text-ink">
                Manantial de Moda
              </p>
              <p className="mt-0.5 text-[13px] text-muted">
                Uniformes escolares en {BUSINESS_ADDRESS.city}
              </p>
              <p className="mt-2 text-[13px] text-muted">
                {BUSINESS_ADDRESS.street}
                <br />
                {BUSINESS_ADDRESS.city}, {BUSINESS_ADDRESS.region}
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex min-h-6 items-center text-[13px] font-semibold text-primary underline-offset-2 hover:underline"
              >
                Ver en Google Maps
              </a>
              {MERCHANT.hours ? (
                <p className="mt-1 text-[13px] text-muted">{MERCHANT.hours}</p>
              ) : null}
              <a
                href={`https://wa.me/${whatsappPhone()}`}
                target="_blank"
                rel="noreferrer"
                data-lead="general"
                className="mt-2 inline-flex min-h-6 items-center gap-2 text-[13px] font-semibold text-ink transition-colors hover:text-primary"
              >
                <WhatsAppIcon className="size-4 text-whatsapp" />
                {whatsappDisplay()}
              </a>
              {MERCHANT.email ? (
                <a
                  href={`mailto:${MERCHANT.email}`}
                  className="mt-1 flex min-h-6 items-center text-[13px] text-muted transition-colors hover:text-primary"
                >
                  {MERCHANT.email}
                </a>
              ) : null}
            </div>
          </div>

          <nav aria-label="Enlaces del sitio">
            <p className="text-[13px] font-extrabold text-ink">Explora</p>
            <ul className="mt-2 space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Información legal y ayuda">
            <p className="text-[13px] font-extrabold text-ink">Compra segura</p>
            <ul className="mt-2 space-y-1">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookiePreferencesButton className={`${linkClass} cursor-pointer`} />
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[13px] font-extrabold text-ink">
              ¿Conoces a otra familia del colegio?
            </p>
            <p className="mt-1 max-w-[240px] text-[13px] text-muted">
              Comparte el catálogo con quien también necesite uniformes.
            </p>
            <ShareButton className="btn btn-secondary mt-3 h-10 px-4 text-[13px]" />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {MERCHANT.tradeName} ·{" "}
            {show(MERCHANT.legalName)} · NIT {show(MERCHANT.taxId)}
          </p>
          <a
            href={SIC_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-6 items-center font-semibold text-ink underline-offset-2 hover:underline"
          >
            Superintendencia de Industria y Comercio (SIC)
          </a>
        </div>
      </div>
    </footer>
  );
}
