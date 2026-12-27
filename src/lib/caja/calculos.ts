// Cuentas de la caja. Funciones puras: reciben las filas y devuelven números.

import { diasDeTrabajo, finMes, inicioMes, lunesDe, sumarDias, periodoDe } from "./fechas";
import type { Gasto, Motivo, Origen, Trabajo } from "./tipos";

const ACTIVOS = ["agendado", "en_taller", "entregado"] as const;

/** Lo que vale el trabajo: el precio final, o el de lista si todavía no hay final. */
export function valorDe(t: Trabajo): number {
  return t.precio_final ?? t.precio_lista ?? 0;
}

/** Lo que falta cobrar de un trabajo (0 si no corresponde cobrarlo todavía). */
export function porCobrarDe(t: Trabajo): number {
  if (!(ACTIVOS as readonly string[]).includes(t.estado)) return 0;
  return Math.max(0, valorDe(t) - t.monto_cobrado);
}

export function entregadosDelPeriodo(trabajos: Trabajo[], periodo: string): Trabajo[] {
  return trabajos.filter(
    (t) => t.estado === "entregado" && t.fecha_entrega && periodoDe(t.fecha_entrega) === periodo,
  );
}

export function gastosDelPeriodo(gastos: Gasto[], periodo: string): Gasto[] {
  return gastos.filter((g) => periodoDe(g.fecha) === periodo);
}

const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export interface ResumenMes {
  facturado: number;
  gastos: number;
  resultado: number;
  trabajos: number;
  ticket: number;
}

export function resumenMes(trabajos: Trabajo[], gastos: Gasto[], periodo: string): ResumenMes {
  const ent = entregadosDelPeriodo(trabajos, periodo);
  const facturado = suma(ent.map(valorDe));
  const g = suma(gastosDelPeriodo(gastos, periodo).map((x) => x.monto));
  return {
    facturado,
    gastos: g,
    resultado: facturado - g,
    trabajos: ent.length,
    ticket: ent.length ? Math.round(facturado / ent.length) : 0,
  };
}

export interface Ritmo {
  facturado: number;
  falta: number;
  diasRestantes: number;
  porDia: number;
}

/** Cuánto falta para la meta y cuánto hay que hacer por día de trabajo (lun-sáb). */
export function ritmoMes(facturado: number, meta: number, hoy: string): Ritmo {
  const periodo = periodoDe(hoy);
  const falta = Math.max(0, meta - facturado);
  // Cuenta el día de hoy si todavía es día de trabajo.
  const diasRestantes = diasDeTrabajo(hoy, finMes(periodo));
  return {
    facturado,
    falta,
    diasRestantes,
    porDia: diasRestantes > 0 ? Math.ceil(falta / diasRestantes) : falta,
  };
}

/** Facturado de lunes a sábado de la semana de `hoy`. */
export function facturadoSemana(trabajos: Trabajo[], hoy: string): number {
  const lunes = lunesDe(hoy);
  const domingo = sumarDias(lunes, 6);
  return suma(
    trabajos
      .filter(
        (t) =>
          t.estado === "entregado" &&
          t.fecha_entrega &&
          t.fecha_entrega >= lunes &&
          t.fecha_entrega <= domingo,
      )
      .map(valorDe),
  );
}

export interface FilaServicio {
  nombre: string;
  cantidad: number;
  facturado: number;
  horas: number;
  /** Pesos por hora, solo con los trabajos que tienen horas cargadas. null si no hay datos. */
  porHora: number | null;
}

export function porServicio(trabajos: Trabajo[], periodo: string): FilaServicio[] {
  const mapa = new Map<string, { n: number; f: number; h: number; fConHoras: number }>();
  for (const t of entregadosDelPeriodo(trabajos, periodo)) {
    const nombre = t.servicio_nombre ?? "Sin servicio";
    const fila = mapa.get(nombre) ?? { n: 0, f: 0, h: 0, fConHoras: 0 };
    fila.n++;
    fila.f += valorDe(t);
    if (t.horas && t.horas > 0) {
      fila.h += t.horas;
      fila.fConHoras += valorDe(t);
    }
    mapa.set(nombre, fila);
  }
  return [...mapa.entries()]
    .map(([nombre, v]) => ({
      nombre,
      cantidad: v.n,
      facturado: v.f,
      horas: v.h,
      porHora: v.h > 0 ? Math.round(v.fConHoras / v.h) : null,
    }))
    .sort((a, b) => b.facturado - a.facturado);
}

export interface FilaOrigen {
  origen: Origen | "sin_dato";
  fichas: number;
  entregados: number;
  facturado: number;
}

export function porOrigen(trabajos: Trabajo[], periodo: string): FilaOrigen[] {
  const mapa = new Map<string, FilaOrigen>();
  const get = (o: Origen | "sin_dato") => {
    const f = mapa.get(o) ?? { origen: o, fichas: 0, entregados: 0, facturado: 0 };
    mapa.set(o, f);
    return f;
  };
  for (const t of trabajos) {
    if (periodoDe(t.fecha_consulta) === periodo) get(t.origen ?? "sin_dato").fichas++;
  }
  for (const t of entregadosDelPeriodo(trabajos, periodo)) {
    const f = get(t.origen ?? "sin_dato");
    f.entregados++;
    f.facturado += valorDe(t);
  }
  return [...mapa.values()].sort((a, b) => b.facturado - a.facturado || b.fichas - a.fichas);
}

export interface Embudo {
  consultas: number;
  abiertas: number;
  cerradas: number;
  perdidas: number;
  motivos: { motivo: Motivo; cantidad: number }[];
}

/** Las fichas que nacieron en el mes: cuántas se cerraron y cuántas se perdieron. */
export function embudo(trabajos: Trabajo[], periodo: string): Embudo {
  const delMes = trabajos.filter((t) => periodoDe(t.fecha_consulta) === periodo);
  const motivos = new Map<Motivo, number>();
  for (const t of delMes) {
    if (t.estado === "perdido" && t.motivo_perdida) {
      motivos.set(t.motivo_perdida, (motivos.get(t.motivo_perdida) ?? 0) + 1);
    }
  }
  return {
    consultas: delMes.length,
    abiertas: delMes.filter((t) => t.estado === "consulta").length,
    cerradas: delMes.filter((t) => (ACTIVOS as readonly string[]).includes(t.estado)).length,
    perdidas: delMes.filter((t) => t.estado === "perdido").length,
    motivos: [...motivos.entries()]
      .map(([motivo, cantidad]) => ({ motivo, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad),
  };
}

/** Fechas que el tablero necesita para "lo de hoy y lo que viene". */
export function agenda(trabajos: Trabajo[], hoy: string) {
  const enTaller = trabajos.filter((t) => t.estado === "en_taller");
  const agendados = trabajos
    .filter((t) => t.estado === "agendado")
    .sort((a, b) => (a.fecha_turno ?? "9999").localeCompare(b.fecha_turno ?? "9999"));
  return {
    enTaller,
    paraHoy: agendados.filter((t) => t.fecha_turno && t.fecha_turno <= hoy),
    proximos: agendados.filter((t) => !t.fecha_turno || t.fecha_turno > hoy),
  };
}

export { inicioMes };
