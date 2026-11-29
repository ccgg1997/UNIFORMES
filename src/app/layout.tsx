import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";

import { CartPanel } from "@/components/cart-panel";
import { CartProvider } from "@/components/cart-provider";
import { ConsentManager } from "@/components/consent-manager";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { WhatsAppLeadTracker } from "@/components/whatsapp-lead-tracker";
import { getCatalog } from "@/lib/catalog";
import { OG_IMAGE } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  localBusinessJsonLd,
  priceRangeOf,
  websiteJsonLd,
} from "@/lib/structured-data";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const DESCRIPTION =
  "Uniformes escolares en Cali para Colegios Arquidiocesanos y Comfandi: diario y de educación física. Tallas y precios en línea; pide por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // El H1 del inicio dice "Uniformes para cada etapa escolar": el título
    // apunta a la búsqueda ("uniformes escolares en Cali"), no repite el H1.
    default: "Uniformes escolares en Cali | Manantial de Moda",
    template: "%s | Manantial de Moda",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  // Sin canónica aquí: la 404 la heredaba y apuntaba al inicio. Cada página
  // indexable declara la suya con pageMetadata() (src/lib/seo.ts).
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "es_CO",
    title: "Manantial de Moda — Uniformes escolares en Cali",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manantial de Moda — Uniformes escolares en Cali",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Verificación de Search Console por meta etiqueta (opcional; la de DNS no
  // necesita nada aquí).
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // El badge y el panel del carrito viven aquí, así que la reconciliación
  // necesita el catálogo vivo también en rutas sin grilla. getCatalog() está
  // cacheado por tag, así que reusa la misma entrada que leen / y /productos.
  const products = await getCatalog();

  return (
    <html lang="es-CO" data-scroll-behavior="smooth">
      <body className={`${manrope.variable} antialiased`}>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {/* El provider envuelve header, contenido, footer, barra móvil y panel:
            el carrito tiene que verse y sobrevivir en todas las rutas. `children`
            sigue renderizándose en el servidor y entra como slot. */}
        <CartProvider products={products}>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <MobileCtaBar />
          <CartPanel />
        </CartProvider>
        {/* Google (Ads, GA4 y Tag Manager) solo carga tras aceptar cookies. */}
        <ConsentManager />
        <WhatsAppLeadTracker />
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={localBusinessJsonLd(priceRangeOf(products))} />
      </body>
    </html>
  );
}
