"use client";

import { useEffect } from "react";

import { trackWhatsAppLead } from "@/lib/analytics";

/**
 * Cuenta como contacto cada clic en un botón general de WhatsApp (header,
 * hero, barra móvil, pie). El carrito y la ficha de producto reportan el suyo
 * con valor y prendas, así que llevan otro marcador y no pasan por aquí.
 */
export function WhatsAppLeadTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest('a[data-lead="general"]')) return;
      trackWhatsAppLead({ origen: "general" });
    };

    // Captura: corre aunque otro handler detenga la propagación.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
