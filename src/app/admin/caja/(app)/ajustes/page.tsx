import { requireCaja } from "@/lib/caja/auth";
import { cargarConfig, cargarFijos } from "@/lib/caja/datos";
import { CATEGORIAS, CATEGORIA_NOMBRE } from "@/lib/caja/tipos";
import { guardarFijo } from "../../actions";
import { FormFijoNuevo } from "../_components/form-fijo-nuevo";
import { FormMetas } from "../_components/form-metas";

export const dynamic = "force-dynamic";

export default async function CajaAjustes() {
  const db = await requireCaja();
  const [config, fijos] = await Promise.all([cargarConfig(db), cargarFijos(db)]);

  return (
    <>
      <h1 className="admin-title">Ajustes</h1>
      <p className="admin-subtitle">La meta y los gastos que se repiten todos los meses.</p>

      <FormMetas mensual={config.meta_mensual} semanal={config.meta_semanal} />

      <section className="caja-card">
        <h2>Gastos fijos</h2>
        <p style={{ marginBottom: "0.75rem" }}>
          Cada mes aparecen en “Gastos” para confirmarlos. Si un fijo no tiene monto (como el wifi), lo ponés al confirmar.
        </p>
        {fijos.map((f) => (
          <form key={f.id} action={guardarFijo} className="caja-form" style={{ marginBottom: "1rem" }}>
            <input type="hidden" name="id" value={f.id} />
            <div className="caja-cols caja-cols--3">
              <div className="admin-field" style={{ marginBottom: 0 }}>
                <label htmlFor={`n-${f.id}`}>Nombre</label>
                <input id={`n-${f.id}`} name="nombre" className="admin-input" defaultValue={f.nombre} />
              </div>
              <div className="admin-field" style={{ marginBottom: 0 }}>
                <label htmlFor={`m-${f.id}`}>Monto</label>
                <input
                  id={`m-${f.id}`}
                  name="monto"
                  inputMode="numeric"
                  className="admin-input"
                  defaultValue={f.monto ?? ""}
                  placeholder="Sin monto"
                />
              </div>
              <div className="admin-field" style={{ marginBottom: 0 }}>
                <label htmlFor={`c-${f.id}`}>Categoría</label>
                <select id={`c-${f.id}`} name="categoria" className="admin-select" defaultValue={f.categoria}>
                  {CATEGORIAS.map((c) => (
                    <option key={c} value={c}>{CATEGORIA_NOMBRE[c]}</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.6rem" }}>
              <label className="admin-check">
                <input type="checkbox" name="activo" defaultChecked={f.activo} /> Se cobra todos los meses
              </label>
              <button type="submit" className="abtn">Guardar</button>
            </div>
          </form>
        ))}
      </section>

      <FormFijoNuevo />
    </>
  );
}
