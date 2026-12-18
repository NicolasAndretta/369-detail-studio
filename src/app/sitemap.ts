import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getGalleryLastModified } from "@/lib/galeria";
import { SERVICIOS } from "@/data/servicios";

// Se regenera con la misma frecuencia que la galería.
export const revalidate = 3600;

/**
 * Última vez que cambió el CONTENIDO escrito (textos, precios). Se toca a
 * mano cuando se edita src/data/servicios.ts o una página: poner la fecha
 * del build sería decirle a Google que todo cambia siempre.
 */
const CONTENIDO_ACTUALIZADO = new Date("2026-12-18");

const masReciente = (a: Date, b: Date) => (a > b ? a : b);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const galeria = await getGalleryLastModified();
  const conFotos = masReciente(galeria, CONTENIDO_ACTUALIZADO);

  return [
    { url: absoluteUrl("/"), lastModified: conFotos, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/servicios"), lastModified: conFotos, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICIOS.map((s) => ({
      url: absoluteUrl(`/servicios/${s.slug}`),
      lastModified: s.categoriasGaleria.length > 0 ? conFotos : CONTENIDO_ACTUALIZADO,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/galeria"), lastModified: conFotos, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/empresas"), lastModified: CONTENIDO_ACTUALIZADO, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/privacidad"), lastModified: CONTENIDO_ACTUALIZADO, changeFrequency: "yearly", priority: 0.2 },
  ];
}
