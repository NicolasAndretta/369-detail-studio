"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  CLARITY_ID,
  GA_ID,
  HAY_MEDICION,
  guardarConsentimiento,
  leerConsentimiento,
  suscribirConsentimiento,
  type Consentimiento,
} from "@/lib/analytics";

/** Carga Clarity sin script inline (el CSP solo deja pasar su dominio). */
function useClarity(activo: boolean) {
  useEffect(() => {
    if (!activo || !CLARITY_ID || document.getElementById("clarity-tag")) return;
    const cola: unknown[][] = [];
    const clarity = Object.assign((...args: unknown[]) => cola.push(args), { q: cola });
    window.clarity = window.clarity ?? clarity;
    const script = document.createElement("script");
    script.id = "clarity-tag";
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
    document.head.appendChild(script);
  }, [activo]);
}

/**
 * Cartel de medición + carga de GA4 y Clarity.
 * Sin IDs configurados no dibuja nada. Con IDs, mide SOLO si la persona acepta.
 */
export function Medicion() {
  const estado = useSyncExternalStore<Consentimiento | "servidor">(
    suscribirConsentimiento,
    leerConsentimiento,
    () => "servidor" // en el servidor no se sabe: no se dibuja el cartel
  );

  const aceptado = estado === "aceptado";
  useClarity(HAY_MEDICION && aceptado);

  if (!HAY_MEDICION || estado === "servidor") return null;

  if (aceptado) return GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null;
  if (estado === "rechazado") return null;

  return (
    <div className="medicion" role="region" aria-label="Aviso de medición">
      <p className="medicion__texto">
        Medimos visitas y clics de forma anónima para mejorar la web. Solo si aceptás.{" "}
        <Link href="/privacidad" className="medicion__link">
          Qué medimos
        </Link>
      </p>
      <div className="medicion__acciones">
        <button
          type="button"
          className="medicion__boton medicion__boton--aceptar"
          onClick={() => guardarConsentimiento("aceptado")}
        >
          Aceptar
        </button>
        <button
          type="button"
          className="medicion__boton"
          onClick={() => guardarConsentimiento("rechazado")}
        >
          No, gracias
        </button>
      </div>
    </div>
  );
}

/** Botón para /privacidad: borra la elección y vuelve a preguntar. */
export function CambiarEleccion() {
  const estado = useSyncExternalStore<Consentimiento | "servidor">(
    suscribirConsentimiento,
    leerConsentimiento,
    () => "servidor"
  );

  if (!HAY_MEDICION) {
    return <p>Hoy la web no tiene ninguna herramienta de medición activada.</p>;
  }

  const texto =
    estado === "aceptado"
      ? "Aceptaste la medición."
      : estado === "rechazado"
        ? "Elegiste que no te midamos."
        : "Todavía no elegiste.";

  return (
    <p>
      {texto}{" "}
      {estado !== null && estado !== "servidor" && (
        <button
          type="button"
          className="privacidad__boton"
          onClick={() => {
            guardarConsentimiento(null);
            // GA y Clarity ya cargados no se descargan solos: recargar los saca.
            window.location.reload();
          }}
        >
          Cambiar mi elección
        </button>
      )}
    </p>
  );
}
