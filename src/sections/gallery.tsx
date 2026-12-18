"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Repeat } from "lucide-react";
import type { GalleryWork } from "@/data/gallery-data";
import { SLUG_POR_CATEGORIA } from "@/data/servicios";
import { redesSociales } from "@/lib/site";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const toAvif = (src: string) => src.replace(/\.webp$/, ".avif");

function Picture({
  src,
  alt,
  className,
  onError,
}: {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
}) {
  return (
    <picture>
      <source srcSet={toAvif(src)} type="image/avif" />
      <source srcSet={src} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
        onError={onError}
      />
    </picture>
  );
}

// ─── Tarjeta de un trabajo (multi-ángulo, antes/después) ──────────────────────

export function GalleryCard({ work, conLink = true }: { work: GalleryWork; conLink?: boolean }) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [showAfter, setShowAfter] = useState(false);
  const [imgError, setImgError] = useState(false);

  const angle = work.angles[angleIdx];
  const hasBefore = !!angle.beforeImage && !imgError;
  const multi = work.angles.length > 1;
  const slug = SLUG_POR_CATEGORIA[work.category];

  // Alt descriptivo para búsqueda de imágenes: arranca por el vehículo
  // cuando lo hay, que es lo que la gente googlea.
  const describir = (momento: string) =>
    [work.vehicle, work.service, angle.label, momento].filter(Boolean).join(" — ");

  const goAngle = (dir: number) => {
    const len = work.angles.length;
    setAngleIdx((i) => (i + dir + len) % len);
    setShowAfter(false);
    setImgError(false);
  };

  const toggle = () => {
    if (hasBefore) setShowAfter((prev) => !prev);
  };

  return (
    <figure className="gallery-card">
      <div
        className={`gallery-card__visuals ${hasBefore ? "gallery-card__visuals--alterna" : ""}`}
        onClick={toggle}
      >
        {hasBefore && (
          <Picture
            src={angle.beforeImage!}
            alt={`${describir("Antes")}, en 369 Detail`}
            className={`gallery-card__img ${!showAfter ? "gallery-card__img--active" : ""}`}
            onError={() => setImgError(true)}
          />
        )}
        <Picture
          src={angle.afterImage}
          alt={`${describir(hasBefore ? "Después" : "")}, en 369 Detail`}
          className={`gallery-card__img ${showAfter || !hasBefore ? "gallery-card__img--active" : ""}`}
          onError={() => setImgError(true)}
        />

        {hasBefore && (
          <span
            className={`gallery-card__estado ${showAfter ? "gallery-card__estado--despues" : ""}`}
            aria-hidden="true"
          >
            {showAfter ? "Después" : "Antes"}
          </span>
        )}

        {(hasBefore || multi) && (
          <div className="gallery-card__controles">
            {hasBefore && (
              <button
                type="button"
                className="gallery-card__alternar"
                aria-pressed={showAfter}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle();
                }}
              >
                <Repeat size={16} aria-hidden="true" />
                {showAfter ? "Ver antes" : "Ver después"}
              </button>
            )}
            {multi && (
              <div className="gallery-card__angulos">
                <button
                  type="button"
                  className="gallery-card__arrow"
                  onClick={(e) => {
                    e.stopPropagation();
                    goAngle(-1);
                  }}
                  aria-label="Ver la foto anterior de este trabajo"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="gallery-card__arrow"
                  onClick={(e) => {
                    e.stopPropagation();
                    goAngle(1);
                  }}
                  aria-label="Ver la foto siguiente de este trabajo"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <figcaption className="gallery-card__pie">
        {conLink && slug ? (
          <Link href={`/servicios/${slug}`} className="gallery-card__servicio">
            {work.service}
          </Link>
        ) : (
          <span className="gallery-card__servicio">{work.service}</span>
        )}
        <span className="gallery-card__meta">
          {work.vehicle && <span>{work.vehicle}</span>}
          <span>{angle.label}</span>
          {multi && (
            <span aria-live="polite">
              Foto {angleIdx + 1} de {work.angles.length}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

// ─── Aviso de redes ───────────────────────────────────────────────────────────

/** "Seguí nuestro trabajo en Instagram y TikTok" (solo las redes cargadas). */
export function AvisoRedes() {
  const redes = redesSociales();
  if (redes.length === 0) return null;
  return (
    <p className="gallery__notice">
      Seguí nuestro trabajo en{" "}
      {redes.map((r, i) => (
        <span key={r.nombre}>
          {i > 0 && (i === redes.length - 1 ? " y " : ", ")}
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="gallery__notice-link"
          >
            {r.nombre}
          </a>
        </span>
      ))}
      .
    </p>
  );
}

// ─── Sección del inicio ───────────────────────────────────────────────────────

export function GallerySection({ works }: { works: GalleryWork[] }) {
  return (
    <section id="resultados" className="gallery section-spacing" aria-labelledby="resultados-titulo">
      <div className="container">
        <header className="section-header">
          <h2 id="resultados-titulo" className="section-heading">
            Trabajos del taller
          </h2>
          <p className="section-description">
            Fotos reales de autos que pasaron por el taller. Tocá «Ver después» para ver el
            cambio, y las flechas para recorrer cada trabajo.
          </p>
        </header>

        <div className="gallery__grid">
          {works.map((work) => (
            <GalleryCard key={work.id} work={work} />
          ))}
        </div>

        <div className="gallery__actions">
          <AvisoRedes />
          <Link href="/galeria" className="btn btn--ghost">
            Ver todos los trabajos
          </Link>
        </div>
      </div>
    </section>
  );
}
