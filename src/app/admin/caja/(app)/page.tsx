import Link from "next/link";
import { requireCaja } from "@/lib/caja/auth";
import { agenda, entregadosDelPeriodo, facturadoSemana, porCobrarDe, resumenMes, ritmoMes } from "@/lib/caja/calculos";
import { cargarConfig, cargarGastos, cargarTrabajos } from "@/lib/caja/datos";
import { hoy, nombreMes, periodoAnterior, periodoDe, inicioMes } from "@/lib/caja/fechas";
import { pesos, porcentaje } from "@/lib/caja/formato";
import { FichaTrabajo } from "./_components/ficha-trabajo";

export const dynamic = "force-dynamic";

export default async function CajaInicio() {
  const db = await requireCaja();
  const fecha = hoy();
  const periodo = periodoDe(fecha);

  const [trabajos, gastos, config] = await Promise.all([
    cargarTrabajos(db),
    cargarGastos(db, inicioMes(periodoAnterior(periodo))),
    cargarConfig(db),
  ]);

  const mes = resumenMes(trabajos, gastos, periodo);
  const ritmo = ritmoMes(mes.facturado, config.meta_mensual, fecha);
  const pct = porcentaje(mes.facturado, config.meta_mensual);
  const semana = facturadoSemana(trabajos, fecha);
  const pctSemana = porcentaje(semana, config.meta_semanal);
  const { enTaller, paraHoy, proximos } = agenda(trabajos, fecha);
  const porCobrar = trabajos.filter((t) => porCobrarDe(t) > 0);
  const totalPorCobrar = porCobrar.reduce((a, t) => a + porCobrarDe(t), 0);
  const nEntregados = entregadosDelPeriodo(trabajos, periodo).length;

  return (
    <>
      <div className="caja-acciones">
        <Link href="/admin/caja/trabajos/nuevo" className="abtn abtn--primary">
          + Trabajo
        </Link>
        <Link href="/admin/caja/gastos" className="abtn">
          + Gasto
        </Link>
      </div>

      <section className="caja-card" aria-label="La meta del mes">
        <h2>{nombreMes(periodo)}</h2>
        <div className="caja-grande">
          {pesos(mes.facturado)} <small>de {pesos(config.meta_mensual)}</small>
        </div>
        <div className="caja-barra" role="progressbar" aria-valuenow={Math.min(pct, 100)} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${Math.min(pct, 100)}%` }} />
        </div>
        <p>
          {pct}% de la meta · {nEntregados} trabajo{nEntregados === 1 ? "" : "s"} entregado{nEntregados === 1 ? "" : "s"}
        </p>
        <p>
          {ritmo.falta === 0
            ? "¡Meta cumplida! Todo lo que venga de acá es ganancia extra."
            : ritmo.diasRestantes > 0
              ? `Faltan ${pesos(ritmo.falta)} en ${ritmo.diasRestantes} día${ritmo.diasRestantes === 1 ? "" : "s"} de trabajo → ${pesos(ritmo.porDia)} por día.`
              : `Faltan ${pesos(ritmo.falta)} y no quedan días de trabajo este mes.`}
        </p>
      </section>

      <section className="caja-card" aria-label="Esta semana">
        <h2>Esta semana</h2>
        <div className="caja-grande">
          {pesos(semana)} <small>de {pesos(config.meta_semanal)}</small>
        </div>
        <div className="caja-barra">
          <span style={{ width: `${Math.min(pctSemana, 100)}%` }} />
        </div>
      </section>

      <section className="caja-card" aria-label="Lo de hoy y lo que viene">
        <h2>Lo de hoy y lo que viene</h2>
        {enTaller.length + paraHoy.length + proximos.length === 0 ? (
          <p className="caja-vacio">No hay autos agendados ni en el taller.</p>
        ) : (
          <>
            {enTaller.length > 0 && <p><strong>En el taller ({enTaller.length})</strong></p>}
            {enTaller.map((t) => <FichaTrabajo key={t.id} t={t} />)}
            {paraHoy.length > 0 && <p><strong>Para hoy o atrasados ({paraHoy.length})</strong></p>}
            {paraHoy.map((t) => <FichaTrabajo key={t.id} t={t} />)}
            {proximos.length > 0 && <p><strong>Próximos ({proximos.length})</strong></p>}
            {proximos.slice(0, 5).map((t) => <FichaTrabajo key={t.id} t={t} />)}
            {proximos.length > 5 && (
              <p><Link href="/admin/caja/trabajos?estado=agendado">Ver los {proximos.length} agendados</Link></p>
            )}
          </>
        )}
      </section>

      <section className="caja-card" aria-label="Plata por cobrar">
        <h2>Plata por cobrar</h2>
        {porCobrar.length === 0 ? (
          <p className="caja-vacio">No hay saldos pendientes.</p>
        ) : (
          <>
            <div className="caja-grande caja-neg">{pesos(totalPorCobrar)}</div>
            <p>entre {porCobrar.length} trabajo{porCobrar.length === 1 ? "" : "s"}</p>
            {porCobrar.slice(0, 6).map((t) => <FichaTrabajo key={t.id} t={t} />)}
          </>
        )}
      </section>
    </>
  );
}
