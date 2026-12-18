import type { GalleryWork } from "@/data/gallery-data";
import { GalleryCard } from "@/sections/gallery";

/** Trabajos de la galería en la página de un servicio (mismas tarjetas que el inicio). */
export function GaleriaServicio({ works }: { works: GalleryWork[] }) {
  return (
    <div className="gallery__grid">
      {works.map((work) => (
        <GalleryCard key={work.id} work={work} />
      ))}
    </div>
  );
}
