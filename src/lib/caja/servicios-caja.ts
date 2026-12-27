import { SERVICIOS } from "@/data/servicios";

// Lo mínimo de la lista de servicios del sitio que necesitan los botones de la caja.
// Sale de la fuente única (src/data/servicios.ts): si cambia un precio ahí, cambia acá.

export interface OpcionServicio {
  slug: string;
  nombre: string;
  precios: { etiqueta: string; monto: number }[];
}

export function opcionesDeServicios(): OpcionServicio[] {
  return SERVICIOS.map((s) => ({
    slug: s.slug,
    nombre: s.nombreCorto ?? s.nombre,
    precios: s.precios.map((p) => ({ etiqueta: p.etiqueta, monto: p.monto })),
  }));
}
