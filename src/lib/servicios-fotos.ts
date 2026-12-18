import type { GalleryCategory, GalleryWork } from "@/data/gallery-data";
import type { Precio, Servicio } from "@/data/servicios";

// Las fotos de cada servicio salen de la GALERÍA, según la categoría que
// les puso el taller desde el panel. Acá no se adivina nada: si una
// categoría no tiene trabajos, el servicio no muestra fotos.

/** Trabajos de esas categorías, primero los marcados para el inicio. */
export function trabajosDe(works: GalleryWork[], categorias: GalleryCategory[]): GalleryWork[] {
  return works
    .filter((w) => categorias.includes(w.category))
    .sort((a, b) => Number(b.home) - Number(a.home));
}

/** Foto de portada de un servicio (el "después" del primer ángulo). */
export function portadaDe(
  works: GalleryWork[],
  servicio: Servicio
): { src: string; alt: string } | null {
  // La pre-venta junta tres servicios: no tiene una foto "propia" para la portada.
  if (servicio.grupo === "venta") return null;
  const [trabajo] = trabajosDe(works, servicio.categoriasGaleria);
  if (!trabajo) return null;
  const angulo = trabajo.angles[0];
  return {
    src: angulo.afterImage,
    alt: [trabajo.vehicle, trabajo.service, "trabajo de 369 Detail"].filter(Boolean).join(" — "),
  };
}

/** Qué dice arriba del precio "desde": "Auto, desde", "El par", "Precio único"… */
export function etiquetaDesde(precios: Precio[]): string {
  if (precios.length === 1) return precios[0].etiqueta;
  if (precios.some((p) => p.etiqueta === "Auto")) return "Auto, desde";
  return "Desde";
}
