"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { guardarTrabajo, type Resultado } from "../../actions";
import {
  ESTADOS,
  ESTADO_NOMBRE,
  HECHO_POR,
  HECHO_POR_NOMBRE,
  MEDIOS,
  MEDIO_NOMBRE,
  MOTIVOS,
  MOTIVO_NOMBRE,
  ORIGENES,
  ORIGEN_NOMBRE,
  type Estado,
  type Trabajo,
} from "@/lib/caja/tipos";
import type { OpcionServicio } from "@/lib/caja/servicios-caja";

interface Props {
  trabajo: Trabajo | null;
  estadoInicial: Estado;
  hoy: string;
  servicios: OpcionServicio[];
  clientes: { nombre: string; telefono: string }[];
}

const num = (n: number | null | undefined) => (n === null || n === undefined ? "" : String(n));
const pesos = (n: number) => `$${n.toLocaleString("es-AR")}`;

export function FormTrabajo({ trabajo, estadoInicial, hoy, servicios, clientes }: Props) {
  const [estado, setEstado] = useState<Estado>(estadoInicial);
  const [slug, setSlug] = useState(trabajo?.servicio_slug ?? "");
  const [servicioNombre, setServicioNombre] = useState(trabajo?.servicio_nombre ?? "");
  const [precioLista, setPrecioLista] = useState(num(trabajo?.precio_lista));
  const [precioFinal, setPrecioFinal] = useState(num(trabajo?.precio_final));
  const [cobrado, setCobrado] = useState(num(trabajo?.monto_cobrado || null));
  const [telefono, setTelefono] = useState(trabajo?.cliente_telefono ?? "");
  const [nombre, setNombre] = useState(trabajo?.cliente_nombre ?? "");

  const accion = guardarTrabajo.bind(null, trabajo?.id ?? null);
  const [res, enviar, enviando] = useActionState<Resultado, FormData>(accion, {});

  const servicio = servicios.find((s) => s.slug === slug);

  function elegirServicio(s: OpcionServicio) {
    setSlug(s.slug);
    setServicioNombre(s.nombre);
    // Si tiene un solo precio, se completa solo; si tiene varios, se elige abajo.
    if (s.precios.length === 1) ponerPrecio(s.precios[0]!.monto);
  }

  function ponerPrecio(monto: number) {
    setPrecioLista(String(monto));
    setPrecioFinal(String(monto));
  }

  function alEscribirNombre(valor: string) {
    setNombre(valor);
    const conocido = clientes.find((c) => c.nombre.toLowerCase() === valor.trim().toLowerCase());
    if (conocido && !telefono) setTelefono(conocido.telefono);
  }

  const mostrarTurno = estado === "agendado" || estado === "en_taller";

  return (
    <form action={enviar} className="caja-form">
      {res.error && <div className="admin-error" role="alert">{res.error}</div>}

      <fieldset>
        <legend>¿En qué etapa está?</legend>
        <div className="caja-chips" style={{ marginBottom: 0 }}>
          {ESTADOS.map((e) => (
            <label key={e} className="caja-chip">
              <input type="radio" name="estado" value={e} checked={estado === e} onChange={() => setEstado(e)} />
              {ESTADO_NOMBRE[e]}
            </label>
          ))}
        </div>

        {mostrarTurno && (
          <div className="admin-field" style={{ marginTop: "1rem" }}>
            <label htmlFor="fecha_turno">Fecha del turno</label>
            <input
              id="fecha_turno"
              name="fecha_turno"
              type="date"
              className="admin-input"
              defaultValue={trabajo?.fecha_turno ?? ""}
              required={estado === "agendado"}
            />
          </div>
        )}

        {estado === "perdido" && (
          <div className="admin-field" style={{ marginTop: "1rem" }}>
            <label htmlFor="motivo_perdida">¿Por qué se perdió?</label>
            <select
              id="motivo_perdida"
              name="motivo_perdida"
              className="admin-select"
              defaultValue={trabajo?.motivo_perdida ?? ""}
              required
            >
              <option value="" disabled>Elegí el motivo</option>
              {MOTIVOS.map((m) => (
                <option key={m} value={m}>{MOTIVO_NOMBRE[m]}</option>
              ))}
            </select>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend>Cliente</legend>
        <div className="admin-field">
          <label htmlFor="cliente_nombre">Nombre</label>
          <input
            id="cliente_nombre"
            name="cliente_nombre"
            className="admin-input"
            value={nombre}
            onChange={(e) => alEscribirNombre(e.target.value)}
            list="caja-clientes"
            autoComplete="off"
            required
          />
          <datalist id="caja-clientes">
            {clientes.map((c) => (
              <option key={c.nombre} value={c.nombre} />
            ))}
          </datalist>
        </div>
        <div className="admin-field">
          <label htmlFor="cliente_telefono">Teléfono (WhatsApp)</label>
          <input
            id="cliente_telefono"
            name="cliente_telefono"
            type="tel"
            inputMode="tel"
            className="admin-input"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>Auto</legend>
        <div className="caja-cols">
          <div className="admin-field">
            <label htmlFor="auto_marca">Marca</label>
            <input id="auto_marca" name="auto_marca" className="admin-input" defaultValue={trabajo?.auto_marca ?? ""} />
          </div>
          <div className="admin-field">
            <label htmlFor="auto_modelo">Modelo</label>
            <input id="auto_modelo" name="auto_modelo" className="admin-input" defaultValue={trabajo?.auto_modelo ?? ""} />
          </div>
        </div>
        <div className="caja-cols">
          <div className="admin-field">
            <label htmlFor="auto_anio">Año</label>
            <input
              id="auto_anio"
              name="auto_anio"
              inputMode="numeric"
              maxLength={4}
              className="admin-input"
              defaultValue={num(trabajo?.auto_anio)}
            />
          </div>
          <div className="admin-field">
            <label htmlFor="patente">Patente (opcional)</label>
            <input id="patente" name="patente" className="admin-input" defaultValue={trabajo?.patente ?? ""} />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Servicio y precio</legend>
        <div className="caja-chips">
          {servicios.map((s) => (
            <button
              key={s.slug}
              type="button"
              className="caja-chip"
              aria-pressed={slug === s.slug}
              onClick={() => elegirServicio(s)}
            >
              {s.nombre}
            </button>
          ))}
          <button
            type="button"
            className="caja-chip"
            aria-pressed={slug === "" && servicioNombre !== ""}
            onClick={() => {
              setSlug("");
              if (servicios.some((s) => s.nombre === servicioNombre)) setServicioNombre("Otro");
            }}
          >
            Otro / varios
          </button>
        </div>

        <input type="hidden" name="servicio_slug" value={slug} />
        <div className="admin-field">
          <label htmlFor="servicio_nombre">Qué se hace</label>
          <input
            id="servicio_nombre"
            name="servicio_nombre"
            className="admin-input"
            value={servicioNombre}
            onChange={(e) => setServicioNombre(e.target.value)}
            placeholder="Ej.: Pulido + cerámico"
          />
        </div>

        {servicio && servicio.precios.length > 1 && (
          <>
            <p className="admin-hint" style={{ margin: "0 0 0.5rem" }}>Precio de lista según el vehículo:</p>
            <div className="caja-chips">
              {servicio.precios.map((p) => (
                <button
                  key={p.etiqueta}
                  type="button"
                  className="caja-chip"
                  aria-pressed={precioLista === String(p.monto)}
                  onClick={() => ponerPrecio(p.monto)}
                >
                  {p.etiqueta} · {pesos(p.monto)}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="caja-cols">
          <div className="admin-field">
            <label htmlFor="precio_lista">Precio de lista</label>
            <input
              id="precio_lista"
              name="precio_lista"
              inputMode="numeric"
              className="admin-input"
              value={precioLista}
              onChange={(e) => setPrecioLista(e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label htmlFor="precio_final">Precio final</label>
            <input
              id="precio_final"
              name="precio_final"
              inputMode="numeric"
              className="admin-input"
              value={precioFinal}
              onChange={(e) => setPrecioFinal(e.target.value)}
              required={estado === "entregado"}
            />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>¿De dónde vino?</legend>
        <div className="caja-chips" style={{ marginBottom: 0 }}>
          {ORIGENES.map((o) => (
            <label key={o} className="caja-chip">
              <input type="radio" name="origen" value={o} defaultChecked={trabajo?.origen === o} />
              {ORIGEN_NOMBRE[o]}
            </label>
          ))}
        </div>
      </fieldset>

      {estado !== "consulta" && estado !== "perdido" && (
        <fieldset>
          <legend>Cobro</legend>
          <div className="caja-chips">
            <button type="button" className="caja-chip" onClick={() => setCobrado("")}>Todavía nada</button>
            <button
              type="button"
              className="caja-chip"
              onClick={() => precioFinal && setCobrado(precioFinal)}
            >
              Cobré todo
            </button>
          </div>
          <div className="caja-cols">
            <div className="admin-field">
              <label htmlFor="monto_cobrado">Cuánto cobré (seña o total)</label>
              <input
                id="monto_cobrado"
                name="monto_cobrado"
                inputMode="numeric"
                className="admin-input"
                value={cobrado}
                onChange={(e) => setCobrado(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="medio_pago">Cómo</label>
              <select id="medio_pago" name="medio_pago" className="admin-select" defaultValue={trabajo?.medio_pago ?? ""}>
                <option value="">—</option>
                {MEDIOS.map((m) => (
                  <option key={m} value={m}>{MEDIO_NOMBRE[m]}</option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>
      )}

      {estado === "entregado" && (
        <fieldset>
          <legend>Al entregar</legend>
          <div className="caja-cols">
            <div className="admin-field">
              <label htmlFor="fecha_entrega">Fecha de entrega</label>
              <input
                id="fecha_entrega"
                name="fecha_entrega"
                type="date"
                className="admin-input"
                defaultValue={trabajo?.fecha_entrega ?? hoy}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="horas">Horas que llevó</label>
              <input
                id="horas"
                name="horas"
                inputMode="decimal"
                className="admin-input"
                placeholder="Ej.: 6,5"
                defaultValue={num(trabajo?.horas)}
              />
            </div>
          </div>
          <p className="admin-hint" style={{ margin: "0 0 0.5rem" }}>¿Quién lo hizo?</p>
          <div className="caja-chips" style={{ marginBottom: 0 }}>
            {HECHO_POR.map((h) => (
              <label key={h} className="caja-chip">
                <input type="radio" name="hecho_por" value={h} defaultChecked={trabajo?.hecho_por === h} />
                {HECHO_POR_NOMBRE[h]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>Notas</legend>
        <div className="admin-field" style={{ marginBottom: 0 }}>
          <textarea name="notas" className="admin-input" defaultValue={trabajo?.notas ?? ""} />
        </div>
      </fieldset>

      <div className="caja-form__pie">
        <Link href="/admin/caja/trabajos" className="abtn">
          Cancelar
        </Link>
        <button type="submit" className="abtn abtn--primary" disabled={enviando}>
          {enviando ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}
