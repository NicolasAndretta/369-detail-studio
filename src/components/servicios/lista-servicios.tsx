import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GalleryWork } from "@/data/gallery-data";
import { formatearPrecio, type Servicio } from "@/data/servicios";
import { etiquetaDesde, portadaDe } from "@/lib/servicios-fotos";
import { Foto } from "@/components/ui/foto";
import { IconoServicio } from "@/components/ui/icono-servicio";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

interface ListaServiciosProps {
  servicios: Servicio[];
  works: GalleryWork[];
  /** Nivel del título de cada fila (h3 en el inicio, h3 dentro de cada grupo). */
  nivel?: "h3" | "h4";
}

/**
 * La lista de precios del taller: cada fila es un link a la página del
 * servicio, con una foto real de la galería (o el ícono si todavía no hay).
 * Al lado va un botón de WhatsApp con el mensaje armado para ese servicio,
 * así se puede consultar directo sin entrar a la página.
 */
export function ListaServicios({ servicios, works, nivel = "h3" }: ListaServiciosProps) {
  const Titulo = nivel;
  return (
    <ul className="lista-servicios">
      {servicios.map((s) => {
        const portada = portadaDe(works, s);
        return (
          <li key={s.slug} className="lista-servicios__item">
            <Link href={`/servicios/${s.slug}`} className="fila-servicio">
              <span className={`fila-servicio__media ${portada ? "" : "fila-servicio__media--icono"}`}>
                {portada ? (
                  <Foto src={portada.src} alt="" sizes="(min-width: 768px) 96px, 64px" className="fila-servicio__foto" />
                ) : (
                  <IconoServicio nombre={s.icono} size={28} />
                )}
              </span>

              <span className="fila-servicio__texto">
                <Titulo className="fila-servicio__nombre">{s.nombre}</Titulo>
                <span className="fila-servicio__resumen">{s.resumen}</span>
              </span>

              <span className="fila-servicio__precio">
                <span className="fila-servicio__precio-etiqueta">{etiquetaDesde(s.precios)}</span>
                <span className="fila-servicio__precio-monto">{formatearPrecio(s.desde)}</span>
              </span>

              <ArrowUpRight className="fila-servicio__flecha" size={22} aria-hidden="true" />
            </Link>

            <WhatsAppLink
              servicio={s.nombre}
              ubicacion="lista-servicios"
              className="fila-servicio__whatsapp"
              ariaLabel={`Consultar por WhatsApp: ${s.nombre}`}
            >
              <IconoWhatsApp size={18} />
              Consultar
            </WhatsAppLink>
          </li>
        );
      })}
    </ul>
  );
}
