// ============================================================
// Medición (GA4 + Microsoft Clarity), SOLO con permiso.
//
// - Los IDs vienen de variables de entorno. Si están vacías no se
//   carga nada y no aparece el cartel.
// - Aun con IDs, nada se carga hasta que la persona toca "Aceptar"
//   (Ley 25.326: los datos van a servidores de EE.UU.).
// - Lo que más importa medir son los clics a WhatsApp: cada botón
//   dispara el evento `whatsapp_click` con el servicio y el lugar.
//
// OJO Hostinger: las NEXT_PUBLIC_* se meten en el código al compilar.
// Cargarlas en el hPanel exige un redeploy para que tomen efecto.
// ============================================================

import { sendGAEvent } from "@next/third-parties/google";

export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
export const CLARITY_ID = (process.env.NEXT_PUBLIC_CLARITY_ID ?? "").trim();

/** ¿Hay alguna herramienta configurada? Si no, ni cartel ni scripts. */
export const HAY_MEDICION = GA_ID !== "" || CLARITY_ID !== "";

const CLAVE = "369-medicion";
const EVENTO = "369-medicion-cambio";

export type Consentimiento = "aceptado" | "rechazado" | null;

export function leerConsentimiento(): Consentimiento {
  if (typeof window === "undefined") return null;
  try {
    const valor = window.localStorage.getItem(CLAVE);
    return valor === "aceptado" || valor === "rechazado" ? valor : null;
  } catch {
    return null;
  }
}

export function guardarConsentimiento(valor: Consentimiento): void {
  try {
    if (valor) window.localStorage.setItem(CLAVE, valor);
    else window.localStorage.removeItem(CLAVE);
  } catch {
    // Navegación privada sin storage: el cartel vuelve a aparecer, no pasa nada.
  }
  window.dispatchEvent(new Event(EVENTO));
}

/** Para useSyncExternalStore: avisa cuando cambia la elección (en esta u otra pestaña). */
export function suscribirConsentimiento(alCambiar: () => void): () => void {
  window.addEventListener(EVENTO, alCambiar);
  window.addEventListener("storage", alCambiar);
  return () => {
    window.removeEventListener(EVENTO, alCambiar);
    window.removeEventListener("storage", alCambiar);
  };
}

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

/**
 * Registra un clic a WhatsApp. `servicio` es lo que se consultaba
 * ("general" si es el botón de turno genérico) y `ubicacion` dónde estaba
 * el botón (hero, navbar, pagina-servicio…).
 */
export function registrarClicWhatsapp(servicio: string, ubicacion: string): void {
  if (leerConsentimiento() !== "aceptado") return;
  try {
    if (GA_ID) sendGAEvent("event", "whatsapp_click", { servicio, ubicacion });
    if (CLARITY_ID && window.clarity) {
      window.clarity("set", "servicio", servicio);
      window.clarity("event", "whatsapp_click");
    }
  } catch {
    // La medición nunca puede romper el botón.
  }
}
