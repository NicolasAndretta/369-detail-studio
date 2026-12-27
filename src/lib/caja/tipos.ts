// Constantes y tipos de la caja. Datos puros: los usan servidor y cliente.

export const ESTADOS = ["consulta", "agendado", "en_taller", "entregado", "perdido"] as const;
export type Estado = (typeof ESTADOS)[number];

export const ESTADO_NOMBRE: Record<Estado, string> = {
  consulta: "Consulta",
  agendado: "Agendado",
  en_taller: "En el taller",
  entregado: "Entregado",
  perdido: "Perdido",
};

export const ORIGENES = [
  "instagram",
  "web",
  "google_maps",
  "recomendacion",
  "ya_era_cliente",
  "agencia_empresa",
  "promo",
  "puerta",
  "otro",
] as const;
export type Origen = (typeof ORIGENES)[number];

export const ORIGEN_NOMBRE: Record<Origen, string> = {
  instagram: "Instagram",
  web: "La web",
  google_maps: "Google Maps",
  recomendacion: "Recomendación",
  ya_era_cliente: "Ya era cliente",
  agencia_empresa: "Agencia o empresa",
  promo: "Promo",
  puerta: "Pasaba por la puerta",
  otro: "Otro",
};

export const MEDIOS = ["efectivo", "transferencia", "mercado_pago"] as const;
export type Medio = (typeof MEDIOS)[number];
export const MEDIO_NOMBRE: Record<Medio, string> = {
  efectivo: "Efectivo",
  transferencia: "Transferencia",
  mercado_pago: "Mercado Pago",
};

export const HECHO_POR = ["nico", "cris", "los_dos"] as const;
export type HechoPor = (typeof HECHO_POR)[number];
export const HECHO_POR_NOMBRE: Record<HechoPor, string> = {
  nico: "Nico",
  cris: "Cris",
  los_dos: "Los dos",
};

export const MOTIVOS = ["caro", "no_contesto", "eligio_otro", "fecha", "otro"] as const;
export type Motivo = (typeof MOTIVOS)[number];
export const MOTIVO_NOMBRE: Record<Motivo, string> = {
  caro: "Le pareció caro",
  no_contesto: "No contestó más",
  eligio_otro: "Eligió otro taller",
  fecha: "No coincidió la fecha",
  otro: "Otro motivo",
};

export const CATEGORIAS = [
  "sueldos",
  "productos",
  "videos",
  "publicidad",
  "servicios",
  "arreglos",
  "otros",
] as const;
export type Categoria = (typeof CATEGORIAS)[number];
export const CATEGORIA_NOMBRE: Record<Categoria, string> = {
  sueldos: "Sueldos",
  productos: "Productos",
  videos: "Videos",
  publicidad: "Publicidad",
  servicios: "Luz, agua, wifi",
  arreglos: "Arreglos",
  otros: "Otros",
};

export interface Trabajo {
  id: string;
  estado: Estado;
  cliente_nombre: string;
  cliente_telefono: string | null;
  auto_marca: string | null;
  auto_modelo: string | null;
  auto_anio: number | null;
  patente: string | null;
  servicio_slug: string | null;
  servicio_nombre: string | null;
  precio_lista: number | null;
  precio_final: number | null;
  origen: Origen | null;
  monto_cobrado: number;
  medio_pago: Medio | null;
  horas: number | null;
  hecho_por: HechoPor | null;
  motivo_perdida: Motivo | null;
  fecha_consulta: string;
  fecha_turno: string | null;
  fecha_entrega: string | null;
  notas: string | null;
  creado_en: string;
}

export interface Gasto {
  id: string;
  fecha: string;
  monto: number;
  categoria: Categoria;
  nota: string | null;
  fijo_id: string | null;
  periodo: string | null;
}

export interface GastoFijo {
  id: string;
  nombre: string;
  categoria: Categoria;
  monto: number | null;
  activo: boolean;
  orden: number;
}

export interface Config {
  meta_mensual: number;
  meta_semanal: number;
}

export const CONFIG_POR_DEFECTO: Config = { meta_mensual: 4_000_000, meta_semanal: 1_000_000 };

/** Texto con el auto: "Volkswagen Golf 2018". */
export function nombreAuto(t: Pick<Trabajo, "auto_marca" | "auto_modelo" | "auto_anio">): string {
  return [t.auto_marca, t.auto_modelo, t.auto_anio].filter(Boolean).join(" ") || "Auto sin cargar";
}
