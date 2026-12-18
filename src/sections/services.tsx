import Link from "next/link";
import type { GalleryWork } from "@/data/gallery-data";
import { AVISO_PRECIO, COBRO_POR_TRABAJO, DIFERENCIA, SERVICIOS } from "@/data/servicios";
import { ListaServicios } from "@/components/servicios/lista-servicios";

/** Servicios y precios en el inicio: la lista completa, cada fila a su página. */
export function ServicesSection({ works }: { works: GalleryWork[] }) {
  return (
    <section id="servicios" className="servicios section-spacing" aria-labelledby="servicios-titulo">
      <div className="container">
        <header className="servicios__cabecera">
          <h2 id="servicios-titulo" className="section-heading">
            Servicios y precios
          </h2>
          <p className="section-description">{DIFERENCIA}</p>
        </header>

        <ListaServicios servicios={SERVICIOS} works={works} />

        <div className="servicios__pie">
          <p>
            {AVISO_PRECIO} {COBRO_POR_TRABAJO} Se pueden combinar varios servicios en una misma
            visita.
          </p>
          <Link href="/servicios" className="btn btn--ghost">
            Comparar servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
