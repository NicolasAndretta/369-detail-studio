"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppSticky } from "@/components/ui/whatsapp-sticky";
import { AvisoRedes, GalleryCard } from "@/sections/gallery";
import { ReelsSection } from "@/sections/reels";
import type { GalleryFilter, GalleryWork } from "@/data/gallery-data";
import type { VideoSlot } from "@/data/video-data";

export function GalleryPageClient({
  works,
  categories,
  videos,
}: {
  works: GalleryWork[];
  categories: GalleryFilter[];
  videos: VideoSlot[];
}) {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>("Todos");

  const filtered =
    activeCategory === "Todos"
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <>
      <a href="#contenido" className="saltar-al-contenido">
        Saltar al contenido
      </a>
      <Navbar />

      <main id="contenido" className="gallery-page">

        <div className="container">
          <div className="section-header">
            <h1 className="section-heading">Galería de trabajos</h1>
            <p className="section-description">
              Fotos reales de vehículos que pasaron por el taller. Filtrá por servicio, tocá
              «Ver después» para ver el cambio y usá las flechas para recorrer cada trabajo.
            </p>
          </div>

          <div className="gallery-filters" role="group" aria-label="Filtrar por categoría">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`gallery-filter__btn ${activeCategory === cat ? "gallery-filter__btn--active" : ""}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery__grid">
            {filtered.length > 0 ? (
              filtered.map((work) => (
                <GalleryCard key={work.id} work={work} />
              ))
            ) : (
              <p className="gallery-filters__empty">
                No hay trabajos en esta categoría todavía.
              </p>
            )}
          </div>

          <div className="gallery__actions">
            <AvisoRedes />
            <Link href="/servicios" className="btn btn--ghost">
              Ver servicios y precios
            </Link>
          </div>
        </div>

        <ReelsSection videos={videos} />
      </main>

      <Footer />
      <WhatsAppSticky />
    </>
  );
}
