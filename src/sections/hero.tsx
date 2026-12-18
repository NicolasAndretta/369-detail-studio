"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Pause, Play } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { BUSINESS, COMO_LLEGAR_URL } from "@/lib/site";

// ─── Fotos del hero ───────────────────────────────────────────────────────────
// `foto`: la foto nítida (celular: de fondo; escritorio: en el panel).
// `fondo`: la misma foto ya desenfocada y oscurecida en el archivo
// (scripts/hornear-fondo-hero.mjs). Solo se usa en escritorio.

const FOTOS = [
  { foto: "/images/hero/foto-1-amarok", fondo: "/images/hero/fondo-1-amarok", vehiculo: "VW Amarok" },
  { foto: "/images/hero/foto-2-bmw", fondo: "/images/hero/fondo-2-bmw", vehiculo: "BMW S1000R" },
  { foto: "/images/hero/foto-3-mercedes", fondo: "/images/hero/fondo-3-mercedes", vehiculo: "Mercedes-Benz 300 CE" },
] as const;

const CADA_MS = 5000;
const ESCRITORIO = "(min-width: 1024px)";
// 1×1 transparente: en el celular el panel no existe y así no baja su foto.
const PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * Un solo temporizador para las dos capas. Se pausa si el hero no se ve,
 * si la pestaña está oculta o si la persona pidió menos movimiento.
 */
function useFotoActiva(ref: React.RefObject<HTMLElement | null>, pausado: boolean) {
  const [activa, setActiva] = useState(0);
  const actual = useRef(0);
  // Las fotos 2 y 3 se montan un rato después de cargar: no le compiten al LCP.
  const [todas, setTodas] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || pausado) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const montar = window.setTimeout(() => setTodas(true), 2200);
    let visible = true;
    let timer: number | undefined;

    // Antes de mostrar la foto siguiente se decodifica (fuera del hilo
    // principal): si no, se decodifica en el cuadro en que aparece y ese
    // cuadro tarda ~100 ms (un tirón visible en PC).
    const avanzar = () => {
      const siguiente = (actual.current + 1) % FOTOS.length;
      const imgs = el.querySelectorAll<HTMLImageElement>(`img[data-indice="${siguiente}"]`);
      Promise.all([...imgs].map((img) => img.decode().catch(() => undefined))).then(() => {
        actual.current = siguiente;
        setActiva(siguiente);
      });
    };

    const arrancar = () => {
      if (timer !== undefined || !visible || document.hidden) return;
      timer = window.setInterval(avanzar, CADA_MS);
    };
    const parar = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };

    const io = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible) arrancar();
      else parar();
    });
    io.observe(el);

    const alCambiarPestana = () => (document.hidden ? parar() : arrancar());
    document.addEventListener("visibilitychange", alCambiarPestana);
    arrancar();

    return () => {
      window.clearTimeout(montar);
      parar();
      io.disconnect();
      document.removeEventListener("visibilitychange", alCambiarPestana);
    };
  }, [ref, pausado]);

  return { activa, todas };
}

/** Pausar el cambio de fotos (lo que se mueve solo más de 5 s tiene que poder frenarse). */
function BotonPausa({ pausado, alternar, className }: { pausado: boolean; alternar: () => void; className: string }) {
  return (
    <button
      type="button"
      className={`hero__pausa ${className}`}
      onClick={alternar}
      aria-pressed={pausado}
      aria-label={pausado ? "Reanudar el cambio de fotos" : "Pausar el cambio de fotos"}
    >
      {pausado ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [pausado, setPausado] = useState(false);
  const { activa, todas } = useFotoActiva(ref, pausado);
  const visibles = todas ? FOTOS : FOTOS.slice(0, 1);
  const alternar = () => setPausado((p) => !p);

  return (
    <section id="inicio" ref={ref} className="hero" aria-labelledby="hero-titulo">
      {/* Capa de fondo: foto nítida en el celular, desenfocada (horneada) en PC. */}
      <div className="hero__fondo" aria-hidden="true">
        {visibles.map((f, i) => (
          <picture key={f.foto}>
            <source media={ESCRITORIO} srcSet={`${f.fondo}.avif`} type="image/avif" />
            <source media={ESCRITORIO} srcSet={`${f.fondo}.webp`} type="image/webp" />
            <source srcSet={`${f.foto}.avif`} type="image/avif" />
            <source srcSet={`${f.foto}.webp`} type="image/webp" />
            <img
              src={`${f.foto}.webp`}
              alt=""
              className={`hero__img ${i === activa ? "hero__img--activa" : ""}`}
              data-indice={i}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
            />
          </picture>
        ))}
      </div>
      <div className="hero__velo" aria-hidden="true" />

      <div className="hero__contenido container">
        <div className="hero__texto">
          <h1 id="hero-titulo" className="hero__h1">
            <span className="hero__bajada">Detailing en Villa Lugano, CABA</span>
            <span className="hero__titulo display">Cuidado automotriz de precisión</span>
          </h1>

          <p className="hero__descripcion">
            Estética vehicular profesional en Villa Lugano. Lavado premium, abrillantado,
            tratamientos acrílicos y cerámicos, y detailing especializado.
          </p>

          <div className="hero__acciones">
            <WhatsAppLink ubicacion="hero" className="btn btn--primary">
              <MessageCircle size={20} aria-hidden="true" />
              Solicitar turno
            </WhatsAppLink>
            <Link href="/servicios" className="btn btn--ghost">
              Ver servicios y precios
            </Link>
          </div>

          <ul className="hero__datos">
            <li>
              <Clock size={18} aria-hidden="true" />
              <span>{BUSINESS.horarioTexto}</span>
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <a href={COMO_LLEGAR_URL} target="_blank" rel="noopener noreferrer" className="link">
                {BUSINESS.street}, {BUSINESS.locality}
              </a>
            </li>
          </ul>
        </div>

        {/* Panel con la foto nítida: solo escritorio (en el celular baja un pixel). */}
        <figure className="hero__panel">
          <div className="hero__panel-fotos">
            {visibles.map((f, i) => (
              <picture key={f.foto}>
                <source media={ESCRITORIO} srcSet={`${f.foto}.avif`} type="image/avif" />
                <source media={ESCRITORIO} srcSet={`${f.foto}.webp`} type="image/webp" />
                <img
                  src={PIXEL}
                  alt={`${f.vehiculo}, trabajo de 369 Detail en Villa Lugano`}
                  className={`hero__img ${i === activa ? "hero__img--activa" : ""}`}
              data-indice={i}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  width={960}
                  height={1280}
                />
              </picture>
            ))}
          </div>
          <figcaption className="hero__panel-pie">
            <span>{FOTOS[activa].vehiculo}</span>
            <BotonPausa pausado={pausado} alternar={alternar} className="hero__pausa--escritorio" />
          </figcaption>
        </figure>
      </div>

      <BotonPausa pausado={pausado} alternar={alternar} className="hero__pausa--celular" />
    </section>
  );
}
