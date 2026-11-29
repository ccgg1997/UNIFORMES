import type { Metadata } from "next";

import { PqrForm } from "@/components/pqr-form";
import { LEGAL_PATHS, MERCHANT, SIC_URL, show } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Peticiones, quejas y reclamos (PQR)",
  description:
    "Radica una petición, queja, reclamo, garantía o solicitud de datos personales ante Manantial de Moda y recibe un número de radicado para su seguimiento.",
  path: LEGAL_PATHS.pqr,
});

export default function PqrPage() {
  return (
    <article className="mx-auto w-full max-w-[860px] px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[2.25rem]">
        Peticiones, quejas y reclamos
      </h1>
      <div className="mt-4 space-y-3 text-[15px] leading-7 text-ink">
        <p>
          Llena el formulario y te damos un número de radicado con fecha y hora.
          Luego nos envías la solicitud por WhatsApp
          {MERCHANT.email ? " o por correo" : ""} y la respondemos en máximo 15
          días hábiles (consultas de datos personales: 10 días hábiles).
        </p>
        <p>
          También puedes escribirnos al WhatsApp {MERCHANT.phone}, al correo{" "}
          {show(MERCHANT.email)} o visitarnos en {MERCHANT.address},{" "}
          {MERCHANT.city}. Para seguir tu caso, escríbenos citando el número de
          radicado.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-background p-5 sm:p-6">
        <PqrForm />
      </div>

      <p className="mt-8 text-[14px] leading-6 text-muted">
        Si no quedas conforme con nuestra respuesta, puedes acudir a la{" "}
        <a
          href={SIC_URL}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-primary underline underline-offset-2"
        >
          Superintendencia de Industria y Comercio
        </a>
        , autoridad de protección al consumidor y de datos personales.
      </p>
    </article>
  );
}
