// ============================================================
// Datos del negocio en un solo lugar.
// Antes estaban repetidos en layout, sitemap, robots y secciones:
// si cambiaba el teléfono había que tocar seis archivos y siempre
// quedaba uno viejo. Google castiga los datos inconsistentes (NAP),
// así que esto también es SEO local.
// ============================================================

/**
 * URL pública del sitio. Se puede pisar con NEXT_PUBLIC_SITE_URL mientras
 * el dominio no esté propagado (poner ahí la URL provisoria de Hostinger).
 * Cuando 369detail.com.ar esté andando, se borra la variable y listo.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://369detail.com.ar"
).replace(/\/+$/, "");

/** Teléfono en formato internacional (el que entiende WhatsApp y schema.org). */
const PHONE_E164 = "+5491154748668";

export const BUSINESS = {
  name: "369 Detail",
  legalName: "369 Detail Studio",
  /** Descripción corta reutilizada en metadata y JSON-LD. */
  description:
    "Taller de detailing familiar en Villa Lugano, CABA. Lavado premium, abrillantado, tratamientos acrílicos y cerámicos, limpieza de interior, motor y chasis.",
  phone: PHONE_E164,
  /** El teléfono como se lee en pantalla. */
  phoneDisplay: "11 5474-8668",
  whatsapp: PHONE_E164.replace("+", ""),
  street: "Dr. Horacio Casco 5140",
  locality: "Villa Lugano",
  region: "Ciudad Autónoma de Buenos Aires",
  postalCode: "C1439",
  country: "AR",
  lat: -34.6677,
  lng: -58.4785,
  /** Redes. Si una queda vacía (""), no se muestra en ningún lado ni va al schema. */
  instagram: "https://www.instagram.com/369detail/",
  tiktok: "https://www.tiktok.com/@369detail",
  /** Barrios y zonas de donde viene la gente (texto visible, sin páginas por barrio). */
  barrios: [
    "Villa Lugano",
    "Mataderos",
    "Liniers",
    "Villa Riachuelo",
    "Parque Avellaneda",
    "Lanús",
    "Zona oeste",
    "Becar",
  ],
  /** Lo que se declara a Google como zona de servicio. */
  areaServed: ["Ciudad Autónoma de Buenos Aires", "Gran Buenos Aires"],
  /** Lunes a sábados. */
  opens: "08:30",
  closes: "18:00",
  horarioTexto: "Lunes a sábados, de 8:30 a 18",
} as const;

/**
 * Link del Perfil de Empresa de Google para dejar reseña
 * (en el Perfil: "Pedir reseñas" → copiar el link). Mientras esté vacío,
 * /resena lleva al inicio.
 */
export const GOOGLE_REVIEW_URL = "";

/**
 * Link del negocio en Google Maps (el del Perfil de Empresa). Va al
 * `sameAs` del schema. Vacío = no se declara.
 */
export const GOOGLE_MAPS_URL = "";

/** "Cómo llegar": búsqueda por dirección, funciona sin el link del Perfil. */
export const COMO_LLEGAR_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `369 Detail, ${BUSINESS.street}, ${BUSINESS.locality}, CABA`
)}`;

/** Todas las redes cargadas (las vacías se descartan). */
export function redesSociales(): { nombre: "Instagram" | "TikTok"; url: string; usuario: string }[] {
  const redes = [
    { nombre: "Instagram" as const, url: BUSINESS.instagram as string, usuario: "@369detail" },
    { nombre: "TikTok" as const, url: BUSINESS.tiktok as string, usuario: "@369detail" },
  ];
  return redes.filter((r) => r.url.trim() !== "");
}

/**
 * Mensaje de WhatsApp. SIEMPRE arranca con "Hola! Vengo de la web" para que
 * en el chat se distinga lo que llega desde el sitio.
 */
export function mensajeWhatsapp(servicio?: string): string {
  return servicio
    ? `Hola! Vengo de la web. Quiero consultar por: ${servicio}.`
    : "Hola! Vengo de la web. Quiero pedir un turno.";
}

export const MENSAJE_EMPRESAS =
  "Hola! Vengo de la web. Soy de una empresa y quiero info para trabajar con ustedes.";

/** Link de WhatsApp con mensaje prellenado. */
export function whatsappUrl(mensaje = mensajeWhatsapp()): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** URL absoluta a partir de una ruta interna (para canonical, sitemap, JSON-LD). */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
