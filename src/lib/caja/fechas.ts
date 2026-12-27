// Fechas en hora argentina. Las fechas se manejan como texto "AAAA-MM-DD".

const ZONA = "America/Argentina/Buenos_Aires";

/** Hoy en Buenos Aires, "AAAA-MM-DD". */
export function hoy(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** "AAAA-MM" de una fecha. */
export function periodoDe(fecha: string): string {
  return fecha.slice(0, 7);
}

export function sumarDias(fecha: string, dias: number): string {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** Lunes de la semana de esa fecha. */
export function lunesDe(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00Z`);
  const dia = (d.getUTCDay() + 6) % 7; // 0 = lunes
  return sumarDias(fecha, -dia);
}

export function periodoAnterior(periodo: string): string {
  const [a, m] = periodo.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(a, m - 2, 1));
  return d.toISOString().slice(0, 7);
}

export function periodoSiguiente(periodo: string): string {
  const [a, m] = periodo.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(a, m, 1));
  return d.toISOString().slice(0, 7);
}

/** Primer día del mes siguiente (para filtrar con "menor que"). */
export function inicioMes(periodo: string): string {
  return `${periodo}-01`;
}

export function esPeriodo(valor: unknown): valor is string {
  return typeof valor === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(valor);
}

export function esFecha(valor: unknown): valor is string {
  return typeof valor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(valor) && !Number.isNaN(Date.parse(valor));
}

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export function nombreMes(periodo: string): string {
  const [a, m] = periodo.split("-").map(Number) as [number, number];
  return `${MESES[m - 1]} ${a}`;
}

/** "2026-12-26" → "26/12". */
export function diaMes(fecha: string): string {
  const [, m, d] = fecha.split("-");
  return `${d}/${m}`;
}

/** Días de trabajo (lunes a sábado) entre dos fechas, ambas incluidas. */
export function diasDeTrabajo(desde: string, hasta: string): number {
  if (desde > hasta) return 0;
  let n = 0;
  for (let f = desde; f <= hasta; f = sumarDias(f, 1)) {
    const dia = new Date(`${f}T12:00:00Z`).getUTCDay();
    if (dia !== 0) n++;
  }
  return n;
}

/** Último día del mes, "AAAA-MM-DD". */
export function finMes(periodo: string): string {
  return sumarDias(inicioMes(periodoSiguiente(periodo)), -1);
}
