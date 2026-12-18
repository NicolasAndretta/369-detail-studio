import { BUSINESS, GOOGLE_MAPS_URL, absoluteUrl } from "@/lib/site";
import type { GalleryWork } from "@/data/gallery-data";
import { SERVICIOS, type Servicio } from "@/data/servicios";

// ============================================================
// JSON-LD (schema.org).
//
// Es lo que Google lee para entender QUÉ es este negocio, no solo qué
// palabras usa. En un negocio local es lo que habilita el panel de la
// derecha, el mapa y el horario en los resultados.
//
// Regla que no se rompe: acá NO se inventan datos. Nada de estrellas,
// cantidad de reseñas ni precios que no sean los publicados — Google
// penaliza a mano el structured data que miente, y perder la ficha del
// negocio cuesta meses de recuperar.
// ============================================================

/**
 * Serializa el JSON-LD para meterlo en un <script>.
 * Escapa `<` y `&` porque parte del contenido sale de la base (el
 * vehículo y las etiquetas los escribe el primo desde el panel): si
 * alguien escribiera `</script>` en el nombre de un vehículo, cerraría
 * la etiqueta y el resto se ejecutaría como código.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

const ID_NEGOCIO = absoluteUrl("/#negocio");

/** Zona de servicio declarada: CABA y Gran Buenos Aires (sin páginas por barrio). */
const AREA_SERVIDA = BUSINESS.areaServed.map((zona) => ({
  "@type": "AdministrativeArea",
  name: zona,
}));

/** Ofertas de un servicio con sus precios reales (los publicados en la web). */
function ofertas(servicio: Servicio) {
  const montos = servicio.precios.map((p) => p.monto);
  const url = absoluteUrl(`/servicios/${servicio.slug}`);
  if (montos.length === 1) {
    return {
      "@type": "Offer",
      price: montos[0],
      priceCurrency: "ARS",
      url,
      availability: "https://schema.org/InStock",
    };
  }
  return {
    "@type": "AggregateOffer",
    lowPrice: Math.min(...montos),
    highPrice: Math.max(...montos),
    priceCurrency: "ARS",
    offerCount: montos.length,
    url,
    availability: "https://schema.org/InStock",
  };
}

/** Redes y perfiles del negocio. Los vacíos no se declaran. */
function perfiles(): string[] {
  return [BUSINESS.instagram, BUSINESS.tiktok, GOOGLE_MAPS_URL]
    .map((u) => String(u).trim())
    .filter(Boolean);
}

/**
 * Ficha del negocio local. Es el schema que más pesa para búsquedas de zona.
 * Nombre, dirección y teléfono tienen que ser IDÉNTICOS a los del Perfil de
 * Empresa de Google (salen de BUSINESS, en src/lib/site.ts).
 * Sin aggregateRating ni review: marcar reseñas propias para buscar
 * estrellas va contra las reglas de Google.
 */
export function localBusinessSchema() {
  const montos = SERVICIOS.flatMap((s) => s.precios.map((p) => p.monto));
  return {
    "@context": "https://schema.org",
    // Un taller de detailing es AutoWash (subtipo de AutomotiveBusiness).
    "@type": "AutoWash",
    "@id": ID_NEGOCIO,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description: BUSINESS.description,
    url: absoluteUrl("/"),
    telephone: BUSINESS.phone,
    image: absoluteUrl("/images/branding/og-image.jpg"),
    logo: absoluteUrl("/images/branding/logo-369-detail.jpeg"),
    priceRange: `$${Math.min(...montos).toLocaleString("es-AR")} – $${Math.max(...montos).toLocaleString("es-AR")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.lat,
      longitude: BUSINESS.lng,
    },
    areaServed: AREA_SERVIDA,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: BUSINESS.opens,
        closes: BUSINESS.closes,
      },
    ],
    currenciesAccepted: "ARS",
    // Los precios son los publicados en la web (orientativos: el final se
    // confirma viendo el vehículo). Cada servicio apunta a su página.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de detailing",
      itemListElement: SERVICIOS.map((s) => ({
        ...ofertas(s),
        itemOffered: { "@id": absoluteUrl(`/servicios/${s.slug}#servicio`) },
      })),
    },
    sameAs: perfiles(),
  };
}

/** Schema de un servicio, para su página. */
export function serviceSchema(servicio: Servicio) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/servicios/${servicio.slug}#servicio`),
    name: servicio.nombre,
    serviceType: servicio.nombre,
    description: servicio.resumen,
    url: absoluteUrl(`/servicios/${servicio.slug}`),
    provider: { "@id": ID_NEGOCIO },
    areaServed: AREA_SERVIDA,
    offers: ofertas(servicio),
  };
}

/** Migas de pan: le dice a Google la jerarquía de la página. */
export function breadcrumbSchema(
  items: { nombre: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nombre,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Galería de imágenes. Le da contexto a cada foto para búsqueda de
 * imágenes, que en un taller es tráfico real ("antes y después pulido auto").
 */
export function gallerySchema(works: GalleryWork[]) {
  const fotos = works.flatMap((work) =>
    work.angles.flatMap((angle) => {
      const partes = [work.vehicle, work.service, angle.label].filter(Boolean);
      const base = partes.join(" — ");
      const imagenes = [
        {
          url: angle.afterImage,
          caption: `${base} — Después. Trabajo realizado en 369 Detail, ${BUSINESS.locality}.`,
        },
      ];
      if (angle.beforeImage) {
        imagenes.unshift({
          url: angle.beforeImage,
          caption: `${base} — Antes del trabajo en 369 Detail, ${BUSINESS.locality}.`,
        });
      }
      return imagenes.map((img) => ({
        "@type": "ImageObject",
        contentUrl: img.url.startsWith("http") ? img.url : absoluteUrl(img.url),
        caption: img.caption,
        creditText: BUSINESS.name,
      }));
    })
  );

  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": absoluteUrl("/galeria#galeria"),
    name: `Galería de trabajos — ${BUSINESS.name}`,
    description:
      "Antes y después reales de abrillantado, tratamientos cerámicos y acrílicos y detailing en Villa Lugano, CABA.",
    url: absoluteUrl("/galeria"),
    about: { "@id": ID_NEGOCIO },
    // Se recorta para que el JSON no se vaya de tamaño en la página.
    image: fotos.slice(0, 40),
  };
}
