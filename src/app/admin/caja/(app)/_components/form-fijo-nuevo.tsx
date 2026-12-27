"use client";

import { useActionState } from "react";
import { crearFijo, type Resultado } from "../../actions";
import { CATEGORIAS, CATEGORIA_NOMBRE } from "@/lib/caja/tipos";

export function FormFijoNuevo() {
  const [res, enviar, enviando] = useActionState<Resultado, FormData>(crearFijo, {});
  return (
    <form action={enviar} className="caja-form caja-card">
      <h2>Agregar un gasto fijo</h2>
      {res.error && <div className="admin-error" role="alert">{res.error}</div>}
      <div className="admin-field">
        <label htmlFor="f-nombre">Nombre</label>
        <input id="f-nombre" name="nombre" className="admin-input" required />
      </div>
      <div className="caja-cols">
        <div className="admin-field">
          <label htmlFor="f-cat">Categoría</label>
          <select id="f-cat" name="categoria" className="admin-select" defaultValue="otros">
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{CATEGORIA_NOMBRE[c]}</option>
            ))}
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="f-monto">Monto (si ya lo sabés)</label>
          <input id="f-monto" name="monto" inputMode="numeric" className="admin-input" />
        </div>
      </div>
      <button type="submit" className="abtn abtn--primary" disabled={enviando}>
        {enviando ? "Guardando…" : "Agregar"}
      </button>
    </form>
  );
}
