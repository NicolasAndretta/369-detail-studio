import Link from "next/link";
import { nombreMes, periodoAnterior, periodoSiguiente } from "@/lib/caja/fechas";

/** Flechas para ir al mes anterior y al siguiente (el siguiente, solo hasta hoy). */
export function SelectorMes({ base, periodo, actual }: { base: string; periodo: string; actual: string }) {
  return (
    <div className="caja-mes">
      <Link href={`${base}?mes=${periodoAnterior(periodo)}`} className="abtn" aria-label="Mes anterior">
        ←
      </Link>
      <strong>{nombreMes(periodo)}</strong>
      {periodo < actual ? (
        <Link href={`${base}?mes=${periodoSiguiente(periodo)}`} className="abtn" aria-label="Mes siguiente">
          →
        </Link>
      ) : (
        <span className="abtn" style={{ visibility: "hidden" }} aria-hidden>
          →
        </span>
      )}
    </div>
  );
}
