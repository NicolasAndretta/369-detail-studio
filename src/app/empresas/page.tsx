import type { Metadata } from "next";
import Link from "next/link";
import { Check, Store, Truck, Wrench } from "lucide-react";
import { Pagina, Migas } from "@/components/layout/pagina";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { MENSAJE_EMPRESAS, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Detailing para empresas: agencias, flotas y talleres",
  description:
    "Pre-venta para agencias de usados, plan mensual de lavados para fletes, logísticas y autoescuelas, y precio de colega para talleres. Villa Lugano, CABA.",
  alternates: { canonical: absoluteUrl("/empresas") },
  openGraph: {
    title: "Detailing para empresas | 369 Detail, Villa Lugano",
    description:
      "Agencias de usados, flotas y talleres: pre-venta al día siguiente, planes mensuales y 10% menos con 4 o más vehículos por mes.",
    url: absoluteUrl("/empresas"),
    type: "website",
    images: [{ url: "/images/branding/og-image.jpg", width: 1200, height: 630, alt: "369 Detail" }],
  },
};

const MIGAS = [
  { nombre: "Inicio", path: "/" },
  { nombre: "Empresas", path: "/empresas" },
];

// Acrílico y cerámico NO se ofrecen en esta página (decisión del taller).
const RUBROS = [
  {
    id: "agencias",
    icono: Store,
    titulo: "Agencias de usados",
    texto:
      "Pre-venta completa: interior desarmando butacas, abrillantado y motor. El auto queda listo para la foto y para mostrarlo. Se entrega al día siguiente.",
    link: { href: "/servicios/pre-venta", texto: "Qué incluye la pre-venta" },
  },
  {
    id: "flotas",
    icono: Truck,
    titulo: "Fletes, logísticas y autoescuelas",
    texto:
      "Plan mensual de 4 lavados premium por vehículo, con días fijos. Las unidades siempre presentables, sin tener que pensar cuándo llevarlas.",
    link: { href: "/servicios/lavado-premium", texto: "Qué incluye el lavado premium" },
  },
  {
    id: "talleres",
    icono: Wrench,
    titulo: "Talleres mecánicos y de chapa",
    texto:
      "Precio de colega para los autos de tus clientes: lavado, interior, motor o lo que necesites antes de entregarlos.",
    link: null,
  },
] as const;

const CONDICIONES = [
  "10% menos con 4 o más vehículos por mes.",
  "La pre-venta se entrega al día siguiente.",
  "Los precios se pasan por WhatsApp, según cuántos vehículos son y qué trabajo necesitan.",
];

export default function EmpresasPage() {
  return (
    <Pagina>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(MIGAS)) }}
      />
      <div className="container pagina__cuerpo">
        <Migas pasos={MIGAS} />

        <header className="pagina__cabecera">
          <h1 className="pagina__h1 display">Trabajamos con empresas</h1>
          <p className="pagina__bajada">
            Agencias de usados, flotas y talleres: los vehículos limpios de verdad, con condiciones
            para el que trae varios por mes.
          </p>
          <WhatsAppLink mensaje={MENSAJE_EMPRESAS} ubicacion="empresas-cabecera" className="btn btn--primary">
            <IconoWhatsApp size={20} />
            Pedir info para empresas
          </WhatsAppLink>
        </header>

        <section className="pagina__seccion" aria-labelledby="rubros-titulo">
          <h2 id="rubros-titulo" className="sr-only">
            Con quién trabajamos
          </h2>
          <ul className="rubros">
            {RUBROS.map(({ id, icono: Icono, titulo, texto, link }) => (
              <li key={id} className="rubro">
                <span className="rubro__icono" aria-hidden="true">
                  <Icono size={26} strokeWidth={1.6} />
                </span>
                <h3 className="rubro__titulo">{titulo}</h3>
                <p className="rubro__texto">{texto}</p>
                {link && (
                  <Link href={link.href} className="link rubro__link">
                    {link.texto}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="pagina__seccion" aria-labelledby="condiciones-titulo">
          <h2 id="condiciones-titulo" className="pagina__h2">
            Condiciones
          </h2>
          <ul className="lista-check">
            {CONDICIONES.map((c) => (
              <li key={c}>
                <Check size={20} aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cierre" aria-labelledby="cierre-titulo">
          <h2 id="cierre-titulo" className="cierre__titulo">
            Contanos qué necesitás
          </h2>
          <p className="cierre__texto">
            Cuántos vehículos son, de qué tipo y cada cuánto. Te pasamos los precios por WhatsApp.
          </p>
          <WhatsAppLink mensaje={MENSAJE_EMPRESAS} ubicacion="empresas-cierre" className="btn btn--primary">
            <IconoWhatsApp size={20} />
            Pedir info para empresas
          </WhatsAppLink>
        </section>
      </div>
    </Pagina>
  );
}
