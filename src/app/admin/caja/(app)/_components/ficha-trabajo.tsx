import Link from "next/link";
import { atajoTrabajo } from "../../actions";
import { porCobrarDe, valorDe } from "@/lib/caja/calculos";
import { diaMes } from "@/lib/caja/fechas";
import { pesos } from "@/lib/caja/formato";
import { ESTADO_NOMBRE, MOTIVO_NOMBRE, nombreAuto, type Trabajo } from "@/lib/caja/tipos";

/** Tarjeta de un trabajo o consulta, con los atajos más usados. */
export function FichaTrabajo({ t }: { t: Trabajo }) {
  const valor = valorDe(t);
  const falta = porCobrarDe(t);
  const wsp = t.cliente_telefono?.replace(/[^\d]/g, "");

  return (
    <article className="caja-ficha">
      <div className="caja-ficha__top">
        <div>
          <p className="caja-ficha__titulo">{t.cliente_nombre}</p>
          <p className="caja-ficha__meta">
            {nombreAuto(t)}
            {t.servicio_nombre ? ` · ${t.servicio_nombre}` : ""}
          </p>
        </div>
        {valor > 0 && <span className="caja-ficha__precio">{pesos(valor)}</span>}
      </div>

      <p className="caja-ficha__meta">
        <span className={`caja-estado caja-estado--${t.estado}`}>{ESTADO_NOMBRE[t.estado]}</span>
        {t.fecha_turno && (t.estado === "agendado" || t.estado === "en_taller") && ` · turno ${diaMes(t.fecha_turno)}`}
        {t.fecha_entrega && t.estado === "entregado" && ` · entregado ${diaMes(t.fecha_entrega)}`}
        {t.motivo_perdida && ` · ${MOTIVO_NOMBRE[t.motivo_perdida]}`}
        {falta > 0 && ` · falta cobrar ${pesos(falta)}`}
      </p>

      <div className="caja-ficha__acciones">
        <Link href={`/admin/caja/trabajos/${t.id}`} className="abtn">
          Abrir
        </Link>
        {t.estado === "agendado" && (
          <form action={atajoTrabajo}>
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="que" value="en_taller" />
            <button type="submit" className="abtn">
              Llegó al taller
            </button>
          </form>
        )}
        {falta > 0 && (
          <form action={atajoTrabajo}>
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="que" value="cobrar_saldo" />
            <button type="submit" className="abtn">
              Ya cobré todo
            </button>
          </form>
        )}
        {wsp && (
          <a className="abtn" href={`https://wa.me/${wsp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}
