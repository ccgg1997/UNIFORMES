import type { NextConfig } from "next";

/**
 * Las fotos se renombraron para que el archivo diga la prenda real de Odoo
 * (comfandi-pantalon-azul.webp era en realidad la sudadera). Los redirects
 * evitan que las URLs viejas queden en 404 en Google Imágenes: en Next 16 los
 * redirects se evalúan antes del sistema de archivos, incluido /public.
 */
const IMAGENES_RENOMBRADAS: [string, string][] = [
  ["comfandi-pantalon-azul", "comfandi-sudadera"],
  ["comfandi-camiseta-blanca", "comfandi-camibuso"],
  ["arqui-camisa-blanca", "arqui-guayabera-gruesa"],
  ["arqui-jardinera-diaria", "arqui-jardinera"],
  ["arqui-camiseta-educacion-fisica", "arqui-camisa-educacion-fisica"],
];

/** Colegios con página propia en /productos/[colegio] (src/data/products.ts). */
const COLEGIOS = ["arquidiocesanos", "comfandi"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // el badge de dev tapaba el footer; sin él los errores igual se muestran
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async redirects() {
    return [
      ...IMAGENES_RENOMBRADAS.map(([antes, ahora]) => ({
        source: `/images/productos/${antes}.webp`,
        destination: `/images/productos/${ahora}.webp`,
        permanent: true,
      })),
      // /productos?colegio=x volvía dinámica la página (7-11 s por visita).
      // Cada colegio tiene ahora su página estática; las URLs viejas ya
      // circulan en WhatsApp y en Google, así que redirigen con 308.
      ...COLEGIOS.map((colegio) => ({
        source: "/productos",
        has: [{ type: "query" as const, key: "colegio", value: colegio }],
        destination: `/productos/${colegio}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
      {
        // Consulta interna: robots.txt ya no la bloquea para que Google pueda
        // leer el noindex.
        source: "/inventario",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
