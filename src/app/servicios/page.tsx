import type { Metadata } from "next";
import { Pagina, Migas } from "@/components/layout/pagina";
import { ListaServicios } from "@/components/servicios/lista-servicios";
import { ComparacionProteccion } from "@/components/servicios/comparacion-proteccion";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";
import {
  AVISO_PRECIO,
  COBRO_POR_TRABAJO,
  DIFERENCIA,
  GRUPOS,
  SERVICIOS,
  type GrupoServicio,
} from "@/data/servicios";
import { getGalleryWorks } from "@/lib/galeria";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios y precios de detailing en Villa Lugano",
  description:
    "Precios de lavado premium, abrillantado, tratamiento acrílico y cerámico, limpieza de interior, motor, chasis, ópticas y pre-venta en Villa Lugano, CABA.",
  alternates: { canonical: absoluteUrl("/servicios") },
  openGraph: {
    title: "Servicios y precios | 369 Detail, Villa Lugano",
    description:
      "Lavado premium, abrillantado, acrílico, cerámico, interior, motor, chasis y pre-venta. Precios orientativos por vehículo.",
    url: absoluteUrl("/servicios"),
    type: "website",
    images: [{ url: "/images/branding/og-image.jpg", width: 1200, height: 630, alt: "369 Detail" }],
  },
};

// Las fotos salen de la galería: se regenera cada hora y al instante
// cuando el panel guarda algo (revalidatePath en las rutas del panel).
export const revalidate = 3600;

const ORDEN: GrupoServicio[] = ["limpieza", "brillo", "venta", "adicionales"];
const MIGAS = [
  { nombre: "Inicio", path: "/" },
  { nombre: "Servicios", path: "/servicios" },
];

export default async function ServiciosPage() {
  const works = await getGalleryWorks();

  return (
    <Pagina>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(MIGAS)) }}
      />
      <div className="container pagina__cuerpo">
        <Migas pasos={MIGAS} />
        <header className="pagina__cabecera">
          <h1 className="pagina__h1 display">Servicios y precios</h1>
          <p className="pagina__bajada">{DIFERENCIA}</p>
          <p className="pagina__nota">
            {AVISO_PRECIO} {COBRO_POR_TRABAJO} En una misma visita se pueden sumar varios
            servicios.
          </p>
        </header>

        {ORDEN.map((grupo) => {
          const servicios = SERVICIOS.filter((s) => s.grupo === grupo);
          return (
            <section key={grupo} className="pagina__seccion" aria-labelledby={`grupo-${grupo}`}>
              <h2 id={`grupo-${grupo}`} className="pagina__h2">
                {GRUPOS[grupo]}
              </h2>
              <ListaServicios servicios={servicios} works={works} />
              {grupo === "brillo" && (
                <div className="pagina__seccion pagina__seccion--pegada">
                  <ComparacionProteccion nivel="h3" />
                </div>
              )}
            </section>
          );
        })}

        <section className="cierre" aria-labelledby="cierre-titulo">
          <h2 id="cierre-titulo" className="cierre__titulo">
            ¿No sabés qué hacerle?
          </h2>
          <p className="cierre__texto">
            Mandanos una foto por WhatsApp y te decimos qué le conviene y cuánto sale.
          </p>
          <WhatsAppLink ubicacion="servicios-indice" className="btn btn--primary">
            <IconoWhatsApp size={20} />
            Consultar por WhatsApp
          </WhatsAppLink>
        </section>
      </div>
    </Pagina>
  );
}
