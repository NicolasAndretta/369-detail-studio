import { requireCaja } from "@/lib/caja/auth";
import { embudo, porOrigen, porServicio, resumenMes } from "@/lib/caja/calculos";
import { cargarConfig, cargarGastos, cargarTrabajos } from "@/lib/caja/datos";
import { esPeriodo, hoy, inicioMes, periodoAnterior, periodoDe } from "@/lib/caja/fechas";
import { pesos, porcentaje } from "@/lib/caja/formato";
import { MOTIVO_NOMBRE, ORIGEN_NOMBRE } from "@/lib/caja/tipos";
import { SelectorMes } from "../_components/selector-mes";

export const dynamic = "force-dynamic";

function Comparacion({ ahora, antes, inverso = false }: { ahora: number; antes: number; inverso?: boolean }) {
  if (antes === 0 && ahora === 0) return null;
  if (antes === 0) return <small>el mes anterior: sin datos</small>;
  const dif = ahora - antes;
  const bien = inverso ? dif <= 0 : dif >= 0;
  return (
    <small className={bien ? "caja-pos" : "caja-neg"}>
      {dif >= 0 ? "▲" : "▼"} {Math.abs(Math.round((dif / antes) * 100))}% vs. mes anterior
    </small>
  );
}

export default async function CajaNumeros({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const db = await requireCaja();
  const { mes } = await searchParams;
  const actual = periodoDe(hoy());
  const periodo = esPeriodo(mes) ? mes : actual;
  const anterior = periodoAnterior(periodo);

  const [trabajos, gastos, config] = await Promise.all([
    cargarTrabajos(db),
    cargarGastos(db, inicioMes(anterior)),
    cargarConfig(db),
  ]);

  const m = resumenMes(trabajos, gastos, periodo);
  const a = resumenMes(trabajos, gastos, anterior);
  const servicios = porServicio(trabajos, periodo);
  const origenes = porOrigen(trabajos, periodo);
  const e = embudo(trabajos, periodo);

  return (
    <>
      <h1 className="admin-title">Los números</h1>
      <SelectorMes base="/admin/caja/numeros" periodo={periodo} actual={actual} />

      <section className="caja-card">
        <h2>Resultado del mes</h2>
        <div className={`caja-grande ${m.resultado >= 0 ? "caja-pos" : "caja-neg"}`}>{pesos(m.resultado)}</div>
        <p>
          {m.resultado >= 0
            ? "Es lo que sobra después de los gastos."
            : "Es lo que falta poner para cubrir los gastos."}
        </p>
        <div style={{ marginTop: "0.75rem" }}>
          <div className="caja-fila">
            <span>
              Facturado
              <Comparacion ahora={m.facturado} antes={a.facturado} />
            </span>
            <strong>
              {pesos(m.facturado)} <small>({porcentaje(m.facturado, config.meta_mensual)}% de la meta)</small>
            </strong>
          </div>
          <div className="caja-fila">
            <span>
              Gastos
              <Comparacion ahora={m.gastos} antes={a.gastos} inverso />
            </span>
            <strong>{pesos(m.gastos)}</strong>
          </div>
          <div className="caja-fila">
            <span>
              Trabajos entregados
              <Comparacion ahora={m.trabajos} antes={a.trabajos} />
            </span>
            <strong>{m.trabajos}</strong>
          </div>
          <div className="caja-fila">
            <span>
              Ticket promedio
              <Comparacion ahora={m.ticket} antes={a.ticket} />
            </span>
            <strong>{pesos(m.ticket)}</strong>
          </div>
        </div>
      </section>

      <section className="caja-card">
        <h2>Por servicio</h2>
        {servicios.length === 0 ? (
          <p className="caja-vacio">Todavía no hay trabajos entregados este mes.</p>
        ) : (
          <div className="caja-scroll">
            <table className="caja-tabla">
              <thead>
                <tr>
                  <th>Servicio</th>
                  <th>Cant.</th>
                  <th>Facturó</th>
                  <th>Por hora</th>
                </tr>
              </thead>
              <tbody>
                {servicios.map((s) => (
                  <tr key={s.nombre}>
                    <td>{s.nombre}</td>
                    <td>{s.cantidad}</td>
                    <td>{pesos(s.facturado)}</td>
                    <td>{s.porHora !== null ? pesos(s.porHora) : "sin horas"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p style={{ marginTop: "0.6rem" }}>“Por hora” se calcula solo con los trabajos que tienen las horas cargadas.</p>
      </section>

      <section className="caja-card">
        <h2>De dónde vienen los clientes</h2>
        {origenes.length === 0 ? (
          <p className="caja-vacio">Sin datos este mes.</p>
        ) : (
          <div className="caja-scroll">
            <table className="caja-tabla">
              <thead>
                <tr>
                  <th>Origen</th>
                  <th>Fichas</th>
                  <th>Entregados</th>
                  <th>Facturó</th>
                </tr>
              </thead>
              <tbody>
                {origenes.map((o) => (
                  <tr key={o.origen}>
                    <td>{o.origen === "sin_dato" ? "Sin cargar" : ORIGEN_NOMBRE[o.origen]}</td>
                    <td>{o.fichas}</td>
                    <td>{o.entregados}</td>
                    <td>{pesos(o.facturado)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="caja-card">
        <h2>Consultas contra trabajos cerrados</h2>
        {e.consultas === 0 ? (
          <p className="caja-vacio">No se cargaron consultas este mes.</p>
        ) : (
          <>
            <div className="caja-fila"><span>Consultas del mes</span><strong>{e.consultas}</strong></div>
            <div className="caja-fila">
              <span>Se cerraron (agendadas, en el taller o entregadas)</span>
              <strong>{e.cerradas} · {porcentaje(e.cerradas, e.consultas)}%</strong>
            </div>
            <div className="caja-fila"><span>Siguen abiertas</span><strong>{e.abiertas}</strong></div>
            <div className="caja-fila"><span>Se perdieron</span><strong>{e.perdidas}</strong></div>
            {e.motivos.length > 0 && (
              <>
                <p style={{ margin: "0.75rem 0 0.25rem" }}><strong>¿Por qué se perdieron?</strong></p>
                {e.motivos.map((x) => (
                  <div key={x.motivo} className="caja-fila">
                    <span>{MOTIVO_NOMBRE[x.motivo]}</span>
                    <strong>{x.cantidad}</strong>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
