"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { WHATSAPP_PHONE } from "@/data/products";
import { LEGAL_PATHS, MERCHANT } from "@/lib/legal";

const TYPES = [
  "Petición",
  "Queja",
  "Reclamo",
  "Garantía",
  "Derecho de retracto",
  "Datos personales (consulta, corrección o borrado)",
  "Sugerencia",
];

type Filed = { radicado: string; fecha: string; text: string };

/**
 * Radicado legible y único en la práctica: fecha, hora y 4 caracteres al
 * azar. La Ley 1480 (art. 50, lit. g, mod. Ley 2439 de 2024) exige dejar
 * constancia con número, fecha y hora, y un mecanismo de seguimiento: el
 * cliente se queda con el número y la tienda lo recibe en el mismo mensaje.
 */
function newRadicado(now: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const random = Array.from(crypto.getRandomValues(new Uint8Array(2)))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `PQR-${stamp}-${random}`;
}

export function PqrForm() {
  const id = useId();
  const [filed, setFiled] = useState<Filed | null>(null);

  if (filed) {
    const whatsapp = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(filed.text)}`;
    const mail = MERCHANT.email
      ? `mailto:${MERCHANT.email}?subject=${encodeURIComponent(`PQR ${filed.radicado}`)}&body=${encodeURIComponent(filed.text)}`
      : null;

    return (
      <div role="status" className="rounded-2xl border border-primary/30 bg-surface-blue p-5">
        <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-primary">
          Solicitud radicada
        </p>
        <p className="mt-1 text-2xl font-extrabold text-ink">{filed.radicado}</p>
        <p className="mt-1 text-[14px] text-muted">{filed.fecha}</p>
        <p className="mt-3 text-[15px] leading-7 text-ink">
          Guarda este número: con él haces seguimiento a tu solicitud. Para
          terminar, envíanos el texto por uno de estos canales.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary h-12 px-5">
            Enviar por WhatsApp
          </a>
          {mail ? (
            <a href={mail} className="btn btn-secondary h-12 px-5">
              Enviar por correo
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const now = new Date();
        const radicado = newRadicado(now);
        const fecha = now.toLocaleString("es-CO", {
          dateStyle: "long",
          timeStyle: "short",
        });
        const text = [
          `Radicado ${radicado} · ${fecha}`,
          `Tipo: ${data.get("tipo")}`,
          `Nombre: ${data.get("nombre")}`,
          `Celular: ${data.get("celular")}`,
          data.get("correo") ? `Correo: ${data.get("correo")}` : null,
          data.get("pedido") ? `Pedido o prenda: ${data.get("pedido")}` : null,
          "",
          String(data.get("detalle")),
          "",
          "Autorizo el tratamiento de mis datos para atender esta solicitud.",
        ]
          .filter((line) => line !== null)
          .join("\n");
        setFiled({ radicado, fecha, text });
      }}
    >
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-tipo`}>
        Tipo de solicitud
        <select id={`${id}-tipo`} name="tipo" required className="pqr-field">
          {TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-nombre`}>
        Nombre completo
        <input id={`${id}-nombre`} name="nombre" required autoComplete="name" className="pqr-field" />
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-celular`}>
        Celular
        <input
          id={`${id}-celular`}
          name="celular"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          className="pqr-field"
        />
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-correo`}>
        Correo (opcional)
        <input id={`${id}-correo`} name="correo" type="email" autoComplete="email" className="pqr-field" />
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-pedido`}>
        Pedido o prenda (opcional)
        <input id={`${id}-pedido`} name="pedido" className="pqr-field" />
      </label>
      <label className="grid gap-1.5 text-[14px] font-semibold text-ink" htmlFor={`${id}-detalle`}>
        Cuéntanos qué pasó o qué necesitas
        <textarea id={`${id}-detalle`} name="detalle" required rows={5} className="pqr-field" />
      </label>
      <label className="flex items-start gap-3 text-[14px] leading-6 text-ink" htmlFor={`${id}-autoriza`}>
        <input
          id={`${id}-autoriza`}
          name="autoriza"
          type="checkbox"
          required
          className="mt-1 size-5 shrink-0 accent-[var(--primary)]"
        />
        <span>
          Autorizo a {MERCHANT.tradeName} a tratar mis datos para atender esta
          solicitud, según la{" "}
          <Link href={LEGAL_PATHS.privacy} className="font-semibold text-primary underline underline-offset-2">
            política de tratamiento de datos
          </Link>
          .
        </span>
      </label>
      <button type="submit" className="btn btn-primary h-12 px-6 sm:justify-self-start">
        Generar radicado
      </button>
    </form>
  );
}
