"use client";

import { useEffect } from "react";

// Mientras la pantalla está abierta, renueva la sesión de la caja cada 40 minutos
// (el acceso dura 1 hora) y al volver a la pestaña. Así un formulario a medio
// llenar no se pierde porque se venció la sesión.
export function MantenerSesion() {
  useEffect(() => {
    const renovar = () => {
      fetch("/api/caja/sesion", { method: "POST", cache: "no-store" }).catch(() => {});
    };
    const cada = window.setInterval(renovar, 40 * 60 * 1000);
    const alVolver = () => {
      if (document.visibilityState === "visible") renovar();
    };
    document.addEventListener("visibilitychange", alVolver);
    return () => {
      window.clearInterval(cada);
      document.removeEventListener("visibilitychange", alVolver);
    };
  }, []);
  return null;
}
