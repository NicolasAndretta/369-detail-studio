import { requireCaja } from "@/lib/caja/auth";
import { gastosDelPeriodo } from "@/lib/caja/calculos";
import { cargarFijos, cargarGastos } from "@/lib/caja/datos";
import { diaMes, esPeriodo, nombreMes, hoy, inicioMes, periodoDe } from "@/lib/caja/fechas";
import { pesos } from "@/lib/caja/formato";
import { CATEGORIA_NOMBRE } from "@/lib/caja/tipos";
import { borrarGasto, confirmarFijo } from "../../actions";
import { BotonConfirmar } from "../_components/boton-confirmar";
import { FormGasto } from "../_components/form-gasto";
import { SelectorMes } from "../_components/selector-mes";

export const dynamic = "force-dynamic";

export default async function CajaGastos({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const db = await requireCaja();
  const { mes } = await searchParams;
  const actual = periodoDe(hoy());
  const periodo = esPeriodo(mes) ? mes : actual;

  const [todos, fijos] = await Promise.all([cargarGastos(db, inicioMes(periodo)), cargarFijos(db)]);
  const gastos = gastosDelPeriodo(todos, periodo);
  const total = gastos.reduce((a, g) => a + g.monto, 0);
  const confirmados = new Set(gastos.filter((g) => g.fijo_id).map((g) => g.fijo_id));
  const pendientes = fijos.filter((f) => f.activo && !confirmados.has(f.id));

  return (
    <>
      <h1 className="admin-title">Gastos</h1>
      <SelectorMes base="/admin/caja/gastos" periodo={periodo} actual={actual} />

      {pendientes.length > 0 && (
        <section className="caja-card">
          <h2>Fijos del mes para confirmar</h2>
          {pendientes.map((f) => (
            <form key={f.id} action={confirmarFijo} className="caja-fila" style={{ alignItems: "center" }}>
              <input type="hidden" name="fijo_id" value={f.id} />
              <input type="hidden" name="periodo" value={periodo} />
              <span style={{ flex: 1 }}>
                {f.nombre}
                <small>{CATEGORIA_NOMBRE[f.categoria]}{f.monto ? "" : " · poné el monto de este mes"}</small>
              </span>
              <input
                name="monto"
                inputMode="numeric"
                className="admin-input"
                style={{ width: "9rem", minHeight: 44 }}
                defaultValue={f.monto ?? ""}
                aria-label={`Monto de ${f.nombre}`}
                required
              />
              <button type="submit" className="abtn abtn--primary">
                Confirmar
              </button>
            </form>
          ))}
        </section>
      )}

      {periodo === actual && <FormGasto hoy={hoy()} />}

      <section className="caja-card">
        <h2>Gastos de {nombreMes(periodo)}</h2>
        <div className="caja-grande">{pesos(total)}</div>
        {gastos.length === 0 && <p className="caja-vacio">Todavía no hay gastos cargados este mes.</p>}
        {gastos.map((g) => (
          <div key={g.id} className="caja-fila">
            <span>
              {g.nota || CATEGORIA_NOMBRE[g.categoria]}
              <small>
                {diaMes(g.fecha)} · {CATEGORIA_NOMBRE[g.categoria]}
              </small>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <strong>{pesos(g.monto)}</strong>
              <form action={borrarGasto}>
                <input type="hidden" name="id" value={g.id} />
                <BotonConfirmar texto="✕" pregunta="¿Borrar este gasto?" className="abtn abtn--danger" />
              </form>
            </span>
          </div>
        ))}
      </section>
    </>
  );
}
