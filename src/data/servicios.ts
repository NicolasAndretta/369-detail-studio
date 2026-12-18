// ============================================================
// Servicios del taller: FUENTE ÚNICA.
//
// De acá salen la lista del inicio, /servicios, cada página de
// servicio, el schema para Google, el footer y el sitemap. Si cambia
// un precio o una descripción, se toca SOLO este archivo.
//
// Archivo de datos puro (sin imports de servidor): lo pueden importar
// componentes de cliente sin arrastrar la clave de Supabase.
//
// Reglas de contenido (definidas por el taller, dic 2026):
//  - Nunca se promete cuánto tarda un trabajo: se combinan servicios y
//    se cotiza cada caso. Única excepción: la pre-venta se entrega al
//    día siguiente (nunca en el día).
//  - Los precios son orientativos: el final se confirma viendo el
//    vehículo. Se cobra por trabajo, no por la gama del auto.
// ============================================================

import type { GalleryCategory } from "@/data/gallery-data";

export interface Precio {
  /** Para qué vehículo (o qué variante) es el precio. */
  etiqueta: string;
  /** En pesos argentinos. */
  monto: number;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export type GrupoServicio = "limpieza" | "brillo" | "venta" | "adicionales";

export type IconoServicio =
  | "droplets"
  | "sparkles"
  | "shield"
  | "shield-check"
  | "armchair"
  | "cog"
  | "car-front"
  | "lightbulb"
  | "tag"
  | "disc";

export interface Servicio {
  slug: string;
  nombre: string;
  /** Nombre corto para botones y migas de pan. */
  nombreCorto?: string;
  grupo: GrupoServicio;
  /** Una línea: qué es, en palabras simples. */
  resumen: string;
  /** Texto de la meta description (≤ 155 caracteres). */
  metaDescripcion: string;
  incluye: string[];
  paraQuien: string;
  /** Cuánto dura el RESULTADO (no cuánto tarda el trabajo). */
  duracion?: string;
  /** Solo la pre-venta tiene un plazo de entrega prometido. */
  entrega?: string;
  cuidados?: string[];
  precios: Precio[];
  /** El "desde" de las tarjetas: el precio de auto (o el único que hay). */
  desde: number;
  /** Categorías de la galería cuyas fotos se muestran en la página. */
  categoriasGaleria: GalleryCategory[];
  preguntas: PreguntaFrecuente[];
  /** Slugs de servicios que se suelen sumar a este. */
  combinaCon: string[];
  icono: IconoServicio;
}

export const GRUPOS: Record<GrupoServicio, string> = {
  limpieza: "Limpieza",
  brillo: "Brillo y protección de la pintura",
  venta: "Para vender el auto",
  adicionales: "Adicionales",
};

/** Lo que distingue al taller de un lavadero. Se usa en varias páginas. */
export const DIFERENCIA =
  "Limpiamos todo de verdad: adentro de las ruedas, los rincones y el aspirado completo. Con desengrasantes de calidad, acondicionador de plásticos y de cuero, y silicona de primera.";

export const AVISO_PRECIO =
  "Precio orientativo: el final se confirma viendo el vehículo.";

export const COBRO_POR_TRABAJO =
  "Se cobra por trabajo, no por la gama del auto.";

const CUIDADOS_PROTECCION = [
  "No necesita un mantenimiento especial, pero sí cuidados.",
  "No lo laves en cualquier lado: un lavado brusco se come la protección.",
  "No uses productos raros ni agresivos. Si tenés dudas con alguno, preguntanos.",
];

/** Preguntas que valen para cualquier servicio (van después de las propias). */
export const PREGUNTAS_GENERALES: PreguntaFrecuente[] = [
  {
    pregunta: "¿Cuánto tarda?",
    respuesta:
      "Depende de lo que pidas. En una misma visita se pueden sumar varios servicios, así que el tiempo se arma según el trabajo. Te lo confirmamos al dar el turno.",
  },
  {
    pregunta: "¿El precio es final?",
    respuesta: `Es orientativo: el final se confirma viendo el vehículo. ${COBRO_POR_TRABAJO}`,
  },
  {
    pregunta: "¿Hace falta turno?",
    respuesta:
      "Preferentemente sí. Si caés sin avisar y se puede, te atendemos igual.",
  },
  {
    pregunta: "¿Puedo dejar el auto de un día para el otro?",
    respuesta: "Sí, si hay lugar en el taller. Avisanos cuando pidas el turno.",
  },
];

export const SERVICIOS: Servicio[] = [
  {
    slug: "lavado-premium",
    nombre: "Lavado premium",
    grupo: "limpieza",
    resumen:
      "Exterior e interior, limpio de verdad: adentro de las ruedas, los rincones y aspirado completo.",
    metaDescripcion:
      "Lavado premium de autos, motos y camionetas en Villa Lugano: exterior e interior, adentro de las ruedas y aspirado completo. Desde $45.000.",
    incluye: [
      "Lavado exterior completo, con llantas y adentro de las ruedas.",
      "Los rincones que un lavadero no toca.",
      "Aspirado completo y limpieza del interior.",
      "Desengrasantes de calidad, acondicionador de plásticos y de cuero, y silicona de primera.",
    ],
    paraQuien:
      "Para el día a día: el auto limpio en serio, por dentro y por fuera, sin hacerle un tratamiento.",
    precios: [
      { etiqueta: "Moto", monto: 25000 },
      { etiqueta: "Auto", monto: 45000 },
      { etiqueta: "Camioneta chica", monto: 55000 },
      { etiqueta: "Camioneta grande", monto: 65000 },
    ],
    desde: 45000,
    categoriasGaleria: ["Lavado"],
    preguntas: [
      {
        pregunta: "¿En qué se diferencia de un lavadero?",
        respuesta: DIFERENCIA,
      },
      {
        pregunta: "¿Incluye el interior?",
        respuesta:
          "Sí, exterior e interior. El interior va menos profundo que en la limpieza de interior o la pre-venta, donde se desarman las butacas.",
      },
    ],
    combinaCon: ["lavado-de-motor", "lavado-de-chasis", "sellado-de-vidrios-y-llantas"],
    icono: "droplets",
  },
  {
    slug: "abrillantado",
    nombre: "Abrillantado",
    grupo: "brillo",
    resumen:
      "Un pulido que levanta el brillo de la pintura, hecho con cuidado y sin apuro.",
    metaDescripcion:
      "Abrillantado de pintura en Villa Lugano: pulido que levanta el brillo, hecho con más cuidado que pasar la máquina. Auto desde $160.000.",
    incluye: [
      "Pulido a máquina que levanta el brillo de toda la pintura.",
      "Hecho con más cuidado que el «pasar la máquina» de otros talleres.",
      "No es una corrección de pintura: levanta el brillo, no promete sacar rayas profundas.",
    ],
    paraQuien:
      "Para la pintura opaca o apagada que querés ver brillar de nuevo. También es el paso previo de los tratamientos acrílico y cerámico.",
    precios: [
      { etiqueta: "Moto", monto: 70000 },
      { etiqueta: "Auto", monto: 160000 },
      { etiqueta: "Camioneta chica", monto: 180000 },
      { etiqueta: "Camioneta grande", monto: 200000 },
    ],
    desde: 160000,
    categoriasGaleria: ["Abrillantado"],
    preguntas: [
      {
        pregunta: "¿Saca las rayas?",
        respuesta:
          "El abrillantado levanta el brillo; no es una corrección de pintura. Si tu auto tiene rayas, traelo y te decimos qué se puede hacer.",
      },
      {
        pregunta: "¿Conviene sumarle un tratamiento?",
        respuesta:
          "Si querés que el brillo dure y la pintura quede protegida, sí: el acrílico protege 1 año y el cerámico de 2 a 5 años. Los dos llevan un pulido antes.",
      },
    ],
    combinaCon: ["tratamiento-acrilico", "tratamiento-ceramico", "restauracion-de-opticas"],
    icono: "sparkles",
  },
  {
    slug: "tratamiento-acrilico",
    nombre: "Tratamiento acrílico",
    nombreCorto: "Acrílico",
    grupo: "brillo",
    resumen: "Prioriza el brillo y protege la pintura durante 1 año.",
    metaDescripcion:
      "Tratamiento acrílico en Villa Lugano: brillo y protección de la pintura por 1 año, con pulido previo. Auto desde $250.000. Turnos por WhatsApp.",
    incluye: [
      "Pulido de la pintura antes de aplicar el acrílico.",
      "Aplicación del acrílico en toda la carrocería.",
      "Una capa que prioriza el brillo y protege durante 1 año.",
    ],
    paraQuien:
      "Para el que quiere el auto brillando y protegido un año, a un precio menor que el cerámico.",
    duracion: "1 año",
    cuidados: CUIDADOS_PROTECCION,
    precios: [
      { etiqueta: "Moto", monto: 120000 },
      { etiqueta: "Auto", monto: 250000 },
      { etiqueta: "Camioneta chica", monto: 280000 },
      { etiqueta: "Camioneta grande", monto: 300000 },
    ],
    desde: 250000,
    categoriasGaleria: ["Acrílico"],
    preguntas: [
      {
        pregunta: "¿Necesita mantenimiento?",
        respuesta:
          "Un mantenimiento especial no, pero sí cuidados: no lavarlo en cualquier lado y no usarle productos raros.",
      },
    ],
    combinaCon: ["limpieza-de-interior", "restauracion-de-opticas", "sellado-de-vidrios-y-llantas"],
    icono: "shield",
  },
  {
    slug: "tratamiento-ceramico",
    nombre: "Tratamiento cerámico",
    nombreCorto: "Cerámico",
    grupo: "brillo",
    resumen:
      "Una capa más dura y resistente que protege la pintura de 2 a 5 años.",
    metaDescripcion:
      "Tratamiento cerámico en Villa Lugano: la capa más dura y resistente, protege la pintura de 2 a 5 años. Con pulido previo. Auto desde $450.000.",
    incluye: [
      "Pulido de la pintura antes de aplicar el cerámico.",
      "Aplicación del cerámico en toda la carrocería.",
      "Una capa más dura y resistente que el acrílico, que protege de 2 a 5 años.",
    ],
    paraQuien:
      "Para el que piensa tener el auto varios años y quiere la protección más resistente.",
    duracion: "De 2 a 5 años",
    cuidados: CUIDADOS_PROTECCION,
    precios: [
      { etiqueta: "Moto", monto: 200000 },
      { etiqueta: "Auto", monto: 450000 },
      { etiqueta: "Camioneta chica", monto: 550000 },
      { etiqueta: "Camioneta grande", monto: 600000 },
    ],
    desde: 450000,
    categoriasGaleria: ["Cerámico"],
    preguntas: [
      {
        pregunta: "¿Necesita mantenimiento?",
        respuesta:
          "Un mantenimiento especial no, pero sí cuidados: no lavarlo en cualquier lado y no usarle productos raros.",
      },
    ],
    combinaCon: ["limpieza-de-interior", "restauracion-de-opticas", "sellado-de-vidrios-y-llantas"],
    icono: "shield-check",
  },
  {
    slug: "limpieza-de-interior",
    nombre: "Limpieza de interior",
    nombreCorto: "Interior",
    grupo: "limpieza",
    resumen: "Desarmamos las butacas para limpiar el interior a fondo.",
    metaDescripcion:
      "Limpieza de interior de autos y camionetas en Villa Lugano: desarmamos las butacas para llegar a todo. Auto desde $160.000. Turnos por WhatsApp.",
    incluye: [
      "Se desarman las butacas para llegar a todo.",
      "Aspirado y limpieza a fondo de tapizados, alfombras, paneles y tablero.",
      "Acondicionador de plásticos y de cuero.",
      "Levantar las alfombras se puede: consultalo.",
      "El techo no está incluido.",
    ],
    paraQuien:
      "Para el interior que ya pide algo más que un aspirado: manchas, olores, mugre acumulada en los rincones.",
    precios: [
      { etiqueta: "Auto", monto: 160000 },
      { etiqueta: "Camioneta", monto: 180000 },
    ],
    desde: 160000,
    categoriasGaleria: ["Interior"],
    preguntas: [
      {
        pregunta: "¿Limpian el techo?",
        respuesta: "No, el techo no está incluido en la limpieza de interior.",
      },
      {
        pregunta: "¿Levantan las alfombras?",
        respuesta: "Se puede, a consultar. Escribinos y lo vemos con tu vehículo.",
      },
    ],
    combinaCon: ["lavado-premium", "tratamiento-acrilico", "lavado-de-motor"],
    icono: "armchair",
  },
  {
    slug: "lavado-de-motor",
    nombre: "Lavado de motor",
    nombreCorto: "Motor",
    grupo: "limpieza",
    resumen: "En frío y sin presión fuerte, protegiendo todo lo eléctrico.",
    metaDescripcion:
      "Lavado de motor en Villa Lugano: en frío, sin presión fuerte ni directa, protegiendo fusilera, computadora, alternador y bujías. $90.000.",
    incluye: [
      "Se lava con el motor frío.",
      "Sin presión fuerte ni directa.",
      "Protegemos lo eléctrico: fusilera, computadora, alternador y bujías.",
      "Desengrasantes de calidad.",
    ],
    paraQuien:
      "Para el motor con grasa y tierra acumulada, para ver mejor si hay pérdidas, o antes de vender el auto.",
    precios: [{ etiqueta: "Precio único", monto: 90000 }],
    desde: 90000,
    categoriasGaleria: ["Motor y Chasis"],
    preguntas: [
      {
        pregunta: "¿No es peligroso lavar el motor?",
        respuesta:
          "Hecho a lo bruto, sí. Por eso lo hacemos en frío, sin presión fuerte ni directa, y cubriendo la fusilera, la computadora, el alternador y las bujías.",
      },
    ],
    combinaCon: ["lavado-de-chasis", "lavado-premium", "pre-venta"],
    icono: "cog",
  },
  {
    slug: "lavado-de-chasis",
    nombre: "Lavado de chasis",
    nombreCorto: "Chasis",
    grupo: "limpieza",
    resumen: "Con una lanza larga de varias salidas que entra por abajo del auto.",
    metaDescripcion:
      "Lavado de chasis en Villa Lugano, CABA: lanza larga de varias salidas que llega por abajo del auto. Auto $90.000, camioneta $120.000.",
    incluye: [
      "Lanza larga de varias salidas que entra por abajo del vehículo.",
      "Saca el barro y la mugre acumulada en la parte de abajo.",
      "Desengrasantes de calidad.",
    ],
    paraQuien:
      "Para después de un viaje o de andar por tierra y barro, y para las camionetas que trabajan.",
    precios: [
      { etiqueta: "Auto", monto: 90000 },
      { etiqueta: "Camioneta", monto: 120000 },
    ],
    desde: 90000,
    categoriasGaleria: ["Motor y Chasis"],
    preguntas: [
      {
        pregunta: "¿Cómo llegan a la parte de abajo?",
        respuesta:
          "Con una lanza larga de varias salidas que entra por abajo del auto y llega a donde una hidrolavadora común no llega.",
      },
    ],
    combinaCon: ["lavado-de-motor", "lavado-premium", "sellado-de-vidrios-y-llantas"],
    icono: "car-front",
  },
  {
    slug: "pre-venta",
    nombre: "Pre-venta",
    grupo: "venta",
    resumen:
      "Interior a fondo, abrillantado y motor, para vender el auto más rápido y mejor.",
    metaDescripcion:
      "Pre-venta en Villa Lugano: interior desarmando butacas, abrillantado y lavado de motor para vender el auto más rápido y mejor. Auto $350.000.",
    incluye: [
      "Limpieza de interior completa, desarmando las butacas.",
      "Abrillantado de toda la pintura.",
      "Lavado de motor en frío, protegiendo lo eléctrico.",
    ],
    paraQuien:
      "Para el que vende su auto y quiere mostrarlo en su mejor estado. También trabajamos con agencias de usados.",
    entrega: "Se entrega al día siguiente",
    precios: [
      { etiqueta: "Auto", monto: 350000 },
      { etiqueta: "Camioneta chica", monto: 400000 },
      { etiqueta: "Camioneta grande", monto: 450000 },
    ],
    desde: 350000,
    categoriasGaleria: ["Interior", "Abrillantado", "Motor y Chasis"],
    preguntas: [
      {
        pregunta: "¿Me lo entregan en el día?",
        respuesta:
          "No: la pre-venta se entrega al día siguiente. Son tres trabajos en uno y hacerlo bien lleva su tiempo.",
      },
      {
        pregunta: "¿Trabajan con agencias de usados?",
        respuesta:
          "Sí. Con 4 o más vehículos por mes hay un 10% menos. Mirá la página de empresas.",
      },
    ],
    combinaCon: ["lavado-de-chasis", "restauracion-de-opticas", "sellado-de-vidrios-y-llantas"],
    icono: "tag",
  },
  {
    slug: "restauracion-de-opticas",
    nombre: "Restauración de ópticas",
    nombreCorto: "Ópticas",
    grupo: "adicionales",
    resumen: "Las ópticas amarillas u opacas vuelven a verse claras.",
    metaDescripcion:
      "Restauración de ópticas en Villa Lugano: las ópticas amarillas u opacas vuelven a verse claras. $90.000 el par. Turnos por WhatsApp.",
    incluye: [
      "Se trabajan las dos ópticas delanteras.",
      "Sacamos lo amarillo y lo opaco para que vuelvan a verse claras.",
    ],
    paraQuien:
      "Para las ópticas amarillentas o quemadas por el sol, que afean el auto y alumbran peor.",
    precios: [{ etiqueta: "El par", monto: 90000 }],
    desde: 90000,
    categoriasGaleria: [],
    preguntas: [],
    combinaCon: ["abrillantado", "pre-venta", "tratamiento-acrilico"],
    icono: "lightbulb",
  },
  {
    slug: "sellado-de-vidrios-y-llantas",
    nombre: "Sellado de vidrios y llantas",
    nombreCorto: "Sellados",
    grupo: "adicionales",
    resumen: "Un sellador para los vidrios y otro para las llantas.",
    metaDescripcion:
      "Sellado de vidrios y de llantas en Villa Lugano: vidrios $25.000, llantas $30.000 la unidad o $90.000 el juego. Turnos por WhatsApp.",
    incluye: [
      "Vidrios: el agua escurre mejor cuando llueve.",
      "Llantas: la mugre y el polvo de freno se pegan menos y se limpian más fácil.",
      "Se suma a cualquier otro servicio.",
    ],
    paraQuien:
      "Para completar un lavado premium o un tratamiento, o para proteger unas llantas nuevas.",
    precios: [
      { etiqueta: "Sellado de vidrios", monto: 25000 },
      { etiqueta: "Sellado de llantas, la unidad", monto: 30000 },
      { etiqueta: "Sellado de llantas, el juego", monto: 90000 },
    ],
    desde: 25000,
    categoriasGaleria: [],
    preguntas: [],
    combinaCon: ["lavado-premium", "tratamiento-acrilico", "tratamiento-ceramico"],
    icono: "disc",
  },
];

export function servicioPorSlug(slug: string): Servicio | undefined {
  return SERVICIOS.find((s) => s.slug === slug);
}

/** Pesos argentinos sin decimales: 45000 → "$45.000". */
export function formatearPrecio(monto: number): string {
  return `$${monto.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`;
}

/** Comparación acrílico / cerámico, para ayudar a elegir. */
export const COMPARACION_PROTECCION = {
  filas: [
    { aspecto: "Prioriza", acrilico: "El brillo", ceramico: "La resistencia" },
    { aspecto: "Dura", acrilico: "1 año", ceramico: "De 2 a 5 años" },
    {
      aspecto: "La capa",
      acrilico: "Brillante, protege la pintura",
      ceramico: "Más dura y resistente",
    },
    { aspecto: "Antes", acrilico: "Lleva pulido", ceramico: "Lleva pulido" },
    {
      aspecto: "Después",
      acrilico: "Sin mantenimiento especial, con cuidados",
      ceramico: "Sin mantenimiento especial, con cuidados",
    },
    { aspecto: "Auto, desde", acrilico: "$250.000", ceramico: "$450.000" },
  ],
  consejo:
    "Si querés brillo y protección por un año a menor precio, el acrílico. Si querés que dure varios años y aguante más, el cerámico.",
};

// ─── Servicios tal como los guarda la galería (panel /admin) ─────────────────
// Son los valores que ya están en la base: NO cambiarlos sin migrar los datos.

export const SERVICIOS_GALERIA: { service: string; category: GalleryCategory }[] = [
  { service: "Lavado detallado", category: "Lavado" },
  { service: "Abrillantado y realce de pintura", category: "Abrillantado" },
  { service: "Tratamiento cerámico", category: "Cerámico" },
  { service: "Tratamiento acrílico", category: "Acrílico" },
  { service: "Limpieza de interior", category: "Interior" },
  { service: "Lavado de motor y chasis", category: "Motor y Chasis" },
];

/** A qué página de servicio lleva cada categoría de la galería. */
export const SLUG_POR_CATEGORIA: Record<GalleryCategory, string> = {
  Lavado: "lavado-premium",
  Abrillantado: "abrillantado",
  Cerámico: "tratamiento-ceramico",
  Acrílico: "tratamiento-acrilico",
  Interior: "limpieza-de-interior",
  "Motor y Chasis": "lavado-de-motor",
};
