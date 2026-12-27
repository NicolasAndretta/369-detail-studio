/** Pesos sin decimales: 45000 → "$45.000" (negativos: "-$1.000"). */
export function pesos(monto: number): string {
  const abs = Math.abs(Math.round(monto)).toLocaleString("es-AR", { maximumFractionDigits: 0 });
  return `${monto < 0 ? "-" : ""}$${abs}`;
}

export function porcentaje(parte: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((parte / total) * 100);
}

/** Texto de un input → entero en pesos, o null si está vacío o no sirve. */
export function aEntero(valor: FormDataEntryValue | null): number | null {
  if (valor === null) return null;
  const limpio = String(valor).replace(/[^\d]/g, "");
  if (!limpio) return null;
  const n = Number(limpio);
  return Number.isSafeInteger(n) ? n : null;
}

export function aTexto(valor: FormDataEntryValue | null, max = 300): string | null {
  if (valor === null) return null;
  const t = String(valor).trim().slice(0, max);
  return t || null;
}
