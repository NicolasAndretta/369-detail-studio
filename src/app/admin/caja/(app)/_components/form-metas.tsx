"use client";

import { useActionState } from "react";
import { guardarMetas, type Resultado } from "../../actions";

export function FormMetas({ mensual, semanal }: { mensual: number; semanal: number }) {
  const [res, enviar, enviando] = useActionState<Resultado, FormData>(guardarMetas, {});
  return (
    <form action={enviar} className="caja-form caja-card">
      <h2>Metas</h2>
      {res.error && <div className="admin-error" role="alert">{res.error}</div>}
      {res.ok && <div className="admin-notice" role="status">Metas guardadas.</div>}
      <div className="caja-cols">
        <div className="admin-field">
          <label htmlFor="meta_mensual">Meta del mes</label>
          <input id="meta_mensual" name="meta_mensual" inputMode="numeric" className="admin-input" defaultValue={mensual} />
        </div>
        <div className="admin-field">
          <label htmlFor="meta_semanal">Meta de la semana</label>
          <input id="meta_semanal" name="meta_semanal" inputMode="numeric" className="admin-input" defaultValue={semanal} />
        </div>
      </div>
      <button type="submit" className="abtn abtn--primary" disabled={enviando}>
        {enviando ? "Guardando…" : "Guardar metas"}
      </button>
    </form>
  );
}
