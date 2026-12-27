"use client";

import { useActionState, useEffect, useRef } from "react";
import { crearGasto, type Resultado } from "../../actions";
import { CATEGORIAS, CATEGORIA_NOMBRE } from "@/lib/caja/tipos";

export function FormGasto({ hoy }: { hoy: string }) {
  const [res, enviar, enviando] = useActionState<Resultado, FormData>(crearGasto, {});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (res.ok) form.current?.reset();
  }, [res]);

  return (
    <form
      ref={form}
      className="caja-form caja-card"
      action={enviar}
    >
      <h2>Cargar un gasto</h2>
      {res.error && <div className="admin-error" role="alert">{res.error}</div>}
      {res.ok && <div className="admin-notice" role="status">Gasto guardado.</div>}

      <div className="admin-field">
        <label htmlFor="g-monto">Monto</label>
        <input id="g-monto" name="monto" inputMode="numeric" className="admin-input" required />
      </div>

      <div className="caja-chips">
        {CATEGORIAS.map((c, i) => (
          <label key={c} className="caja-chip">
            <input type="radio" name="categoria" value={c} defaultChecked={i === 1} />
            {CATEGORIA_NOMBRE[c]}
          </label>
        ))}
      </div>

      <div className="caja-cols">
        <div className="admin-field">
          <label htmlFor="g-fecha">Fecha</label>
          <input id="g-fecha" name="fecha" type="date" className="admin-input" defaultValue={hoy} />
        </div>
        <div className="admin-field">
          <label htmlFor="g-nota">Nota</label>
          <input id="g-nota" name="nota" className="admin-input" placeholder="Opcional" />
        </div>
      </div>

      <button type="submit" className="abtn abtn--primary" style={{ width: "100%", padding: "0.9rem" }} disabled={enviando}>
        {enviando ? "Guardando…" : "Guardar gasto"}
      </button>
    </form>
  );
}
