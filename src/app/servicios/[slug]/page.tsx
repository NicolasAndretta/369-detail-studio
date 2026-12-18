import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Check, ShieldCheck } from "lucide-react";
import { Pagina, Migas } from "@/components/layout/pagina";
import { ListaServicios } from "@/components/servicios/lista-servicios";
import { ComparacionProteccion } from "@/components/servicios/comparacion-proteccion";
import { GaleriaServicio } from "@/components/servicios/galeria-servicio";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";
import { Foto } from "@/components/ui/foto";
import { IconoServicio } from "@/components/ui/icono-servicio";
import {
  AVISO_PRECIO,
  COBRO_POR_TRABAJO,
  PREGUNTAS_GENERALES,
  SERVICIOS,
  formatearPrecio,
  servicioPorSlug,
} from "@/data/servicios";
import { getGalleryWorks } from "@/lib/galeria";
import { etiquetaDesde, portadaDe, trabajosDe } from "@/lib/servicios-fotos";
import { breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

// Las 10 páginas se generan al compilar; una URL que no existe da 404.
export const dynamicParams = false;
// Las fotos salen de la galería: se regenera cada hora y al instante
// cuando el panel guarda algo (revalidatePath en las rutas del panel).
export const revalidate = 3600;

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const servicio = servicioPorSlug(slug);
  if (!servicio) return {};
  const url = absoluteUrl(`/servicios/${servicio.slug}`);
  return {
    title: `${servicio.nombre} en Villa Lugano`,
    description: servicio.metaDescripcion,
    alternates: { canonical: url },
    openGraph: {
      title: `${servicio.nombre} | 369 Detail, Villa Lugano`,
      description: servicio.metaDescripcion,
      url,
      type: "website",
      images: [{ url: "/images/branding/og-image.jpg", width: 1200, height: 630, alt: "369 Detail" }],
    },
  };
}

export default async function ServicioPage({ params }: Props) {
  const { slug } = await params;
  const servicio = servicioPorSlug(slug);
  if (!servicio) notFound();

  const works = await getGalleryWorks();
  const portada = portadaDe(works, servicio);
  const trabajos = trabajosDe(works, servicio.categoriasGaleria).slice(0, 6);
  const combina = servicio.combinaCon
    .map((s) => servicioPorSlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const esProteccion =
    servicio.slug === "tratamiento-acrilico" || servicio.slug === "tratamiento-ceramico";
  const preguntas = [...servicio.preguntas, ...PREGUNTAS_GENERALES];

  const migas = [
    { nombre: "Inicio", path: "/" },
    { nombre: "Servicios", path: "/servicios" },
    { nombre: servicio.nombre, path: `/servicios/${servicio.slug}` },
  ];

  return (
    <Pagina servicio={servicio.nombre}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema(servicio)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(migas)) }}
      />

      <div className="container pagina__cuerpo">
        <Migas pasos={migas} />

        {/* ── Cabecera ── */}
        <header className={`servicio__cabecera ${portada ? "" : "servicio__cabecera--sin-foto"}`}>
          <div className="servicio__intro">
            <h1 className="pagina__h1 display">{servicio.nombre}</h1>
            <p className="pagina__bajada">{servicio.resumen}</p>

            <div className="servicio__datos">
              <p className="servicio__desde">
                <span className="servicio__desde-etiqueta">{etiquetaDesde(servicio.precios)}</span>
                <span className="servicio__desde-monto">{formatearPrecio(servicio.desde)}</span>
              </p>
              {servicio.duracion && (
                <p className="servicio__dato">
                  <ShieldCheck size={20} aria-hidden="true" />
                  Protege {servicio.duracion.toLowerCase()}
                </p>
              )}
              {servicio.entrega && (
                <p className="servicio__dato">
                  <CalendarCheck size={20} aria-hidden="true" />
                  {servicio.entrega}
                </p>
              )}
            </div>

            <WhatsAppLink
              servicio={servicio.nombre}
              ubicacion="servicio-cabecera"
              className="btn btn--primary"
            >
              <IconoWhatsApp size={20} />
              Consultar por WhatsApp
            </WhatsAppLink>
          </div>

          {portada ? (
            <div className="servicio__foto">
              <Foto src={portada.src} alt={portada.alt} sizes="(min-width: 900px) 45vw, 100vw" priority />
            </div>
          ) : (
            <div className="servicio__icono" aria-hidden="true">
              <IconoServicio nombre={servicio.icono} size={56} />
            </div>
          )}
        </header>

        {/* ── Qué incluye / para quién ── */}
        <section className="pagina__seccion servicio__detalle" aria-labelledby="incluye-titulo">
          <div>
            <h2 id="incluye-titulo" className="pagina__h2">
              Qué incluye
            </h2>
            <ul className="lista-check">
              {servicio.incluye.map((item) => (
                <li key={item}>
                  <Check size={20} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="servicio__para">
            <h2 className="pagina__h2">Para quién es</h2>
            <p>{servicio.paraQuien}</p>
            {!servicio.entrega && (
              <p className="servicio__tiempo">
                El tiempo depende de lo que pidas: en una misma visita se pueden sumar varios
                servicios. Te lo confirmamos al dar el turno.
              </p>
            )}
          </div>
        </section>

        {/* ── Precios ── */}
        <section className="pagina__seccion" aria-labelledby="precios-titulo">
          <h2 id="precios-titulo" className="pagina__h2">
            Precios
          </h2>
          <div className="tabla-scroll">
            <table className="tabla tabla--precios">
              <caption className="sr-only">Precios de {servicio.nombre} por vehículo</caption>
              <thead>
                <tr>
                  <th scope="col">Vehículo</th>
                  <th scope="col">Precio</th>
                </tr>
              </thead>
              <tbody>
                {servicio.precios.map((p) => (
                  <tr key={p.etiqueta}>
                    <th scope="row">{p.etiqueta}</th>
                    <td>{formatearPrecio(p.monto)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pagina__nota">
            {AVISO_PRECIO} {COBRO_POR_TRABAJO}
          </p>
        </section>

        {/* ── Cuidados (acrílico y cerámico) ── */}
        {servicio.cuidados && (
          <section className="pagina__seccion" aria-labelledby="cuidados-titulo">
            <h2 id="cuidados-titulo" className="pagina__h2">
              Cuidados después
            </h2>
            <ul className="lista-check">
              {servicio.cuidados.map((c) => (
                <li key={c}>
                  <Check size={20} aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {esProteccion && (
          <div className="pagina__seccion">
            <ComparacionProteccion />
          </div>
        )}

        {/* ── Fotos de la galería ── */}
        {trabajos.length > 0 && (
          <section className="pagina__seccion" aria-labelledby="trabajos-titulo">
            <h2 id="trabajos-titulo" className="pagina__h2">
              {servicio.grupo === "venta" ? "Lo que incluye, en trabajos reales" : "Trabajos reales"}
            </h2>
            {servicio.grupo === "venta" && (
              <p className="pagina__nota">
                Trabajos de interior, abrillantado y motor hechos en el taller: lo que lleva una
                pre-venta.
              </p>
            )}
            <GaleriaServicio works={trabajos} />
            <p className="pagina__nota">
              <Link href="/galeria" className="link">
                Ver toda la galería
              </Link>
            </p>
          </section>
        )}

        {/* ── Preguntas frecuentes ── */}
        <section className="pagina__seccion" aria-labelledby="preguntas-titulo">
          <h2 id="preguntas-titulo" className="pagina__h2">
            Preguntas frecuentes
          </h2>
          <div className="preguntas">
            {preguntas.map((p) => (
              <details key={p.pregunta} className="pregunta">
                <summary>{p.pregunta}</summary>
                <p>{p.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Combinalo con ── */}
        {combina.length > 0 && (
          <section className="pagina__seccion" aria-labelledby="combina-titulo">
            <h2 id="combina-titulo" className="pagina__h2">
              Se suele sumar con
            </h2>
            <ListaServicios servicios={combina} works={works} />
          </section>
        )}

        <section className="cierre" aria-labelledby="cierre-titulo">
          <h2 id="cierre-titulo" className="cierre__titulo">
            Pedí turno para {servicio.nombreCorto?.toLowerCase() ?? servicio.nombre.toLowerCase()}
          </h2>
          <p className="cierre__texto">
            Escribinos por WhatsApp con el vehículo que tenés. El mensaje ya va con el servicio
            escrito.
          </p>
          <WhatsAppLink servicio={servicio.nombre} ubicacion="servicio-cierre" className="btn btn--primary">
            <IconoWhatsApp size={20} />
            Consultar por {servicio.nombreCorto ?? servicio.nombre}
          </WhatsAppLink>
        </section>
      </div>
    </Pagina>
  );
}
