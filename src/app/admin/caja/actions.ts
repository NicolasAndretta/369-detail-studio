"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireCajaAccion } from "@/lib/caja/auth";
import { aEntero, aTexto } from "@/lib/caja/formato";
import { esFecha, esPeriodo, hoy } from "@/lib/caja/fechas";
import {
  CATEGORIAS,
  ESTADOS,
  HECHO_POR,
  MEDIOS,
  MOTIVOS,
  ORIGENES,
  type Categoria,
} from "@/lib/caja/tipos";

// Acciones de la caja. Cada una vuelve a comprobar la sesión (requireCajaAccion)
// y habla con la base como Nico: si no es administrador, la base rechaza todo.

export interface Resultado {
  error?: string;
  ok?: boolean;
}

const enLista = <T extends string>(lista: readonly T[], v: FormDataEntryValue | null): T | null => {
  const t = v === null ? "" : String(v);
  return (lista as readonly string[]).includes(t) ? (t as T) : null;
};

const esUuid = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

function refrescar() {
  revalidatePath("/admin/caja", "layout");
}

// ── Trabajos y consultas ────────────────────────────────────

export async function guardarTrabajo(
  id: string | null,
  _previo: Resultado,
  form: FormData,
): Promise<Resultado> {
  const db = await requireCajaAccion();

  const estado = enLista(ESTADOS, form.get("estado"));
  if (!estado) return { error: "Elegí en qué etapa está." };

  const nombre = aTexto(form.get("cliente_nombre"), 120);
  if (!nombre) return { error: "Falta el nombre del cliente." };

  const anio = aEntero(form.get("auto_anio"));
  if (anio !== null && (anio < 1950 || anio > 2100)) return { error: "El año del auto no parece bien." };

  const precioLista = aEntero(form.get("precio_lista"));
  const precioFinal = aEntero(form.get("precio_final"));
  const cobrado = aEntero(form.get("monto_cobrado")) ?? 0;
  const fechaTurno = esFecha(form.get("fecha_turno")) ? String(form.get("fecha_turno")) : null;
  const fechaEntrega = esFecha(form.get("fecha_entrega")) ? String(form.get("fecha_entrega")) : null;
  const motivo = enLista(MOTIVOS, form.get("motivo_perdida"));
  const horasTxt = aTexto(form.get("horas"), 8)?.replace(",", ".") ?? null;
  const horas = horasTxt !== null ? Number(horasTxt) : null;
  if (horas !== null && (!Number.isFinite(horas) || horas < 0 || horas > 999)) {
    return { error: "Las horas no parecen bien (ejemplo: 3,5)." };
  }

  if (estado === "perdido" && !motivo) return { error: "Contanos por qué se perdió: sirve para aprender." };
  if (estado === "entregado" && precioFinal === null) return { error: "Para entregar hace falta el precio final." };
  if (estado === "agendado" && !fechaTurno) return { error: "Poné la fecha del turno." };
  if (id !== null && !esUuid(id)) return { error: "No encuentro ese trabajo." };

  const fila = {
    estado,
    cliente_nombre: nombre,
    cliente_telefono: aTexto(form.get("cliente_telefono"), 40),
    auto_marca: aTexto(form.get("auto_marca"), 60),
    auto_modelo: aTexto(form.get("auto_modelo"), 60),
    auto_anio: anio,
    patente: aTexto(form.get("patente"), 12)?.toUpperCase() ?? null,
    servicio_slug: aTexto(form.get("servicio_slug"), 80),
    servicio_nombre: aTexto(form.get("servicio_nombre"), 120),
    precio_lista: precioLista,
    precio_final: precioFinal,
    origen: enLista(ORIGENES, form.get("origen")),
    monto_cobrado: cobrado,
    medio_pago: enLista(MEDIOS, form.get("medio_pago")),
    horas,
    hecho_por: enLista(HECHO_POR, form.get("hecho_por")),
    motivo_perdida: estado === "perdido" ? motivo : null,
    fecha_turno: fechaTurno,
    fecha_entrega: estado === "entregado" ? (fechaEntrega ?? hoy()) : null,
    notas: aTexto(form.get("notas"), 1000),
  };

  const { error } = id
    ? await db.from("caja_trabajos").update(fila).eq("id", id)
    : await db.from("caja_trabajos").insert(fila);

  if (error) return { error: "No se pudo guardar. Probá de nuevo en un momento." };

  refrescar();
  redirect("/admin/caja/trabajos");
}

export async function borrarTrabajo(form: FormData): Promise<void> {
  const db = await requireCajaAccion();
  const id = String(form.get("id") ?? "");
  if (!esUuid(id)) return;
  await db.from("caja_trabajos").delete().eq("id", id);
  refrescar();
  redirect("/admin/caja/trabajos");
}

/** Atajo de las tarjetas: pasar a "en el taller" o cobrar el saldo. */
export async function atajoTrabajo(form: FormData): Promise<void> {
  const db = await requireCajaAccion();
  const id = String(form.get("id") ?? "");
  const que = String(form.get("que") ?? "");
  if (!esUuid(id)) return;

  if (que === "en_taller") {
    await db.from("caja_trabajos").update({ estado: "en_taller" }).eq("id", id).eq("estado", "agendado");
  } else if (que === "cobrar_saldo") {
    const { data } = await db
      .from("caja_trabajos")
      .select("precio_final, precio_lista")
      .eq("id", id)
      .maybeSingle();
    const valor = (data?.precio_final ?? data?.precio_lista ?? 0) as number;
    if (valor > 0) await db.from("caja_trabajos").update({ monto_cobrado: valor }).eq("id", id);
  }
  refrescar();
}

// ── Gastos ──────────────────────────────────────────────────

export async function crearGasto(_previo: Resultado, form: FormData): Promise<Resultado> {
  const db = await requireCajaAccion();
  const monto = aEntero(form.get("monto"));
  const categoria = enLista(CATEGORIAS, form.get("categoria"));
  const fechaTxt = form.get("fecha");
  const fecha = esFecha(fechaTxt) ? String(fechaTxt) : hoy();

  if (!monto || monto <= 0) return { error: "Poné cuánto fue." };
  if (!categoria) return { error: "Elegí la categoría." };

  const { error } = await db
    .from("caja_gastos")
    .insert({ fecha, monto, categoria, nota: aTexto(form.get("nota"), 200) });
  if (error) return { error: "No se pudo guardar. Probá de nuevo." };

  refrescar();
  return { ok: true };
}

export async function borrarGasto(form: FormData): Promise<void> {
  const db = await requireCajaAccion();
  const id = String(form.get("id") ?? "");
  if (!esUuid(id)) return;
  await db.from("caja_gastos").delete().eq("id", id);
  refrescar();
}

/** Confirma un gasto fijo en un mes (con el monto de ese mes). */
export async function confirmarFijo(form: FormData): Promise<void> {
  const db = await requireCajaAccion();
  const fijoId = String(form.get("fijo_id") ?? "");
  const periodo = form.get("periodo");
  const monto = aEntero(form.get("monto"));
  if (!esUuid(fijoId) || !esPeriodo(periodo) || !monto) return;

  const { data: fijo } = await db
    .from("caja_gastos_fijos")
    .select("nombre, categoria")
    .eq("id", fijoId)
    .maybeSingle();
  if (!fijo) return;

  const hoyTxt = hoy();
  // Si es el mes en curso cae hoy; si es otro mes, el día 1 de ese mes.
  const fecha = hoyTxt.startsWith(periodo) ? hoyTxt : `${periodo}-01`;

  await db.from("caja_gastos").insert({
    fecha,
    monto,
    categoria: fijo.categoria as Categoria,
    nota: fijo.nombre,
    fijo_id: fijoId,
    periodo,
  });
  refrescar();
}

// ── Ajustes: meta y gastos fijos ────────────────────────────

export async function guardarMetas(_previo: Resultado, form: FormData): Promise<Resultado> {
  const db = await requireCajaAccion();
  const mensual = aEntero(form.get("meta_mensual"));
  const semanal = aEntero(form.get("meta_semanal"));
  if (!mensual || !semanal) return { error: "Poné las dos metas en pesos." };
  const { error } = await db
    .from("caja_config")
    .update({ meta_mensual: mensual, meta_semanal: semanal })
    .eq("id", 1);
  if (error) return { error: "No se pudo guardar. Probá de nuevo." };
  refrescar();
  return { ok: true };
}

export async function guardarFijo(form: FormData): Promise<void> {
  const db = await requireCajaAccion();
  const id = String(form.get("id") ?? "");
  if (!esUuid(id)) return;
  const nombre = aTexto(form.get("nombre"), 80);
  if (!nombre) return;
  await db
    .from("caja_gastos_fijos")
    .update({
      nombre,
      monto: aEntero(form.get("monto")),
      categoria: enLista(CATEGORIAS, form.get("categoria")) ?? "otros",
      activo: form.get("activo") === "on",
    })
    .eq("id", id);
  refrescar();
}

export async function crearFijo(_previo: Resultado, form: FormData): Promise<Resultado> {
  const db = await requireCajaAccion();
  const nombre = aTexto(form.get("nombre"), 80);
  if (!nombre) return { error: "Falta el nombre." };
  const categoria = enLista(CATEGORIAS, form.get("categoria")) ?? "otros";
  const { error } = await db
    .from("caja_gastos_fijos")
    .insert({ nombre, categoria, monto: aEntero(form.get("monto")), orden: 99 });
  if (error) return { error: "No se pudo guardar. Probá de nuevo." };
  refrescar();
  return { ok: true };
}
