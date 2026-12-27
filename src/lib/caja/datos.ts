import type { SupabaseClient } from "@supabase/supabase-js";
import { CONFIG_POR_DEFECTO, type Config, type Gasto, type GastoFijo, type Trabajo } from "./tipos";

// Lecturas de la caja. Todas van con la sesión de Nico (RLS decide qué se ve).
// Para un taller el volumen es chico (unos cientos de fichas al año): se trae todo
// y las cuentas se hacen en el servidor.

export async function cargarTrabajos(db: SupabaseClient): Promise<Trabajo[]> {
  const { data, error } = await db
    .from("caja_trabajos")
    .select("*")
    .order("creado_en", { ascending: false })
    .limit(5000);
  if (error) throw new Error(error.message);
  return (data ?? []) as Trabajo[];
}

export async function cargarTrabajo(db: SupabaseClient, id: string): Promise<Trabajo | null> {
  const { data, error } = await db.from("caja_trabajos").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Trabajo | null) ?? null;
}

export async function cargarGastos(db: SupabaseClient, desde: string): Promise<Gasto[]> {
  const { data, error } = await db
    .from("caja_gastos")
    .select("*")
    .gte("fecha", desde)
    .order("fecha", { ascending: false })
    .order("creado_en", { ascending: false })
    .limit(5000);
  if (error) throw new Error(error.message);
  return (data ?? []) as Gasto[];
}

export async function cargarFijos(db: SupabaseClient): Promise<GastoFijo[]> {
  const { data, error } = await db.from("caja_gastos_fijos").select("*").order("orden").order("creado_en");
  if (error) throw new Error(error.message);
  return (data ?? []) as GastoFijo[];
}

export async function cargarConfig(db: SupabaseClient): Promise<Config> {
  const { data } = await db.from("caja_config").select("meta_mensual, meta_semanal").eq("id", 1).maybeSingle();
  return (data as Config | null) ?? CONFIG_POR_DEFECTO;
}
