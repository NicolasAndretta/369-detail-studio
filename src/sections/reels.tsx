"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { X } from "lucide-react";
import { type VideoSlot } from "@/data/video-data";
import { IconoInstagram, IconoTikTok } from "@/components/ui/iconos-marca";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const InstagramIcon = () => <IconoInstagram size={18} />;
const TikTokIcon = () => <IconoTikTok size={18} />;

const PlayIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

interface VideoCardProps {
  video: VideoSlot;
  onClick: (video: VideoSlot) => void;
}

function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <div
      className="reel-card"
      onClick={() => onClick(video)}
      tabIndex={0}
      role="button"
      aria-label={`Reproducir: ${video.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(video);
        }
      }}
    >
      <div className="reel-card__thumb">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="reel-card__img"
            loading="lazy"
            decoding="async"
          />
        ) : (
          /* Sin portada cargada: placeholder propio. Antes se rellenaba con
             la imagen de compartir en redes, que es horizontal, y la tarjeta
             mostraba una franja del medio con el texto cortado. */
          <div className="reel-card__placeholder" aria-hidden="true">
            <span className="reel-card__placeholder-mark">369</span>
          </div>
        )}
        <div className="reel-card__overlay" aria-hidden="true" />
        <div className="reel-card__play" aria-hidden="true">
          <PlayIcon />
        </div>
      </div>

      <div className="reel-card__info">
        <span className="reel-card__category">{video.category}</span>
        <p className="reel-card__title">{video.title}</p>
        <div className="reel-card__platforms">
          {video.instagramUrl && (
            <span className="reel-card__platform">
              <InstagramIcon />
              Instagram
            </span>
          )}
          {video.tiktokUrl && (
            <span className="reel-card__platform">
              <TikTokIcon />
              TikTok
            </span>
          )}
        </div>
        <span className="reel-card__cta" aria-hidden="true">
          ▶ Ver el reel
        </span>
      </div>
    </div>
  );
}

interface VideoModalProps {
  video: VideoSlot;
  onClose: () => void;
}

function VideoModal({ video, onClose }: VideoModalProps) {
  const [platform, setPlatform] = useState<"instagram" | "tiktok">(
    video.instagramUrl ? "instagram" : "tiktok"
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const activeUrl = platform === "instagram" ? video.instagramUrl : video.tiktokUrl;

  const getEmbedUrl = (url: string, p: "instagram" | "tiktok") => {
    if (p === "instagram") {
      const reelMatch = url.match(/instagram\.com\/reel\/([^/?]+)/);
      if (reelMatch) return `https://www.instagram.com/reel/${reelMatch[1]}/embed/`;
      const postMatch = url.match(/instagram\.com\/p\/([^/?]+)/);
      if (postMatch) return `https://www.instagram.com/p/${postMatch[1]}/embed/`;
      return url;
    }
    if (p === "tiktok") {
      const match = url.match(/video\/(\d+)/);
      if (match) return `https://www.tiktok.com/embed/v2/${match[1]}`;
      return url;
    }
    return url;
  };

  return (
    <m.div
      className="reel-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${video.title}`}
    >
      <m.div
        className="reel-modal__inner"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="reel-modal__header">
          <div>
            <span className="reel-card__category">{video.category}</span>
            <p className="reel-modal__title">{video.title}</p>
          </div>
          <button
            className="reel-modal__close"
            onClick={onClose}
            aria-label="Cerrar video"
          >
            <X size={20} />
          </button>
        </div>

        {video.instagramUrl && video.tiktokUrl && (
          <div className="reel-modal__tabs">
            <button
              className={`reel-modal__tab ${platform === "instagram" ? "reel-modal__tab--active" : ""}`}
              onClick={() => setPlatform("instagram")}
            >
              <InstagramIcon />
              Instagram
            </button>
            <button
              className={`reel-modal__tab ${platform === "tiktok" ? "reel-modal__tab--active" : ""}`}
              onClick={() => setPlatform("tiktok")}
            >
              <TikTokIcon />
              TikTok
            </button>
          </div>
        )}

        <div className="reel-modal__embed">
          {activeUrl && (
            <iframe
              src={getEmbedUrl(activeUrl, platform)}
              className="reel-modal__iframe"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              title={video.title}
            />
          )}
        </div>

        <div className="reel-modal__footer">
          {activeUrl && (
            <Link
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Ver en {platform === "instagram" ? "Instagram" : "TikTok"}
            </Link>
          )}
        </div>
      </m.div>
    </m.div>
  );
}

/**
 * Los videos llegan por props desde el servidor (los carga el panel /admin).
 * Si no hay ninguno, la sección no se dibuja: mejor que mostrar una grilla
 * vacía con el título "El proceso, en video".
 */
export function ReelsSection({ videos }: { videos: VideoSlot[] }) {
  const [activeVideo, setActiveVideo] = useState<VideoSlot | null>(null);

  const openModal = useCallback((video: VideoSlot) => {
    setActiveVideo(video);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setActiveVideo(null);
    document.body.style.overflow = "";
  }, []);

  // Si el modal queda abierto al desmontar, el scroll del body se quedaría
  // bloqueado para siempre.
  useEffect(() => () => {
    document.body.style.overflow = "";
  }, []);

  if (videos.length === 0) return null;

  return (
    <section className="reels section-spacing" aria-label="Videos del taller">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">El taller, en video</h2>
          <p className="section-description">
            Cómo trabajamos, en reels reales del taller. Tocá uno para verlo acá mismo.
          </p>
        </div>

        <div className="reels__grid">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} onClick={openModal} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeVideo && (
          <VideoModal video={activeVideo} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}