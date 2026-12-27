import Link from "next/link";
import { requireCaja } from "@/lib/caja/auth";
import { cargarTrabajos } from "@/lib/caja/datos";
import { ESTADOS, ESTADO_NOMBRE, type Estado } from "@/lib/caja/tipos";
import { FichaTrabajo } from "../_components/ficha-trabajo";

export const dynamic = "force-dynamic";

const EN_CURSO: Estado[] = ["consulta", "agendado", "en_taller"];
const MAXIMO = 100;

export default async function CajaTrabajos({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  const db = await requireCaja();
  const { estado } = await searchParams;
  const trabajos = await cargarTrabajos(db);

  const filtro: Estado | "todos" | "en_curso" =
    estado === "todos" ? "todos" : (ESTADOS as readonly string[]).includes(estado ?? "") ? (estado as Estado) : "en_curso";

  const lista = trabajos.filter((t) =>
    filtro === "todos" ? true : filtro === "en_curso" ? EN_CURSO.includes(t.estado) : t.estado === filtro,
  );
  const cuenta = (e: Estado) => trabajos.filter((t) => t.estado === e).length;

  const chips: { clave: string; texto: string; n: number }[] = [
    { clave: "en_curso", texto: "En curso", n: trabajos.filter((t) => EN_CURSO.includes(t.estado)).length },
    ...ESTADOS.map((e) => ({ clave: e, texto: ESTADO_NOMBRE[e], n: cuenta(e) })),
    { clave: "todos", texto: "Todos", n: trabajos.length },
  ];

  return (
    <>
      <h1 className="admin-title">Trabajos y consultas</h1>
      <p className="admin-subtitle">Cada ficha va cambiando de etapa: consulta, agendado, en el taller, entregado.</p>

      <div className="caja-acciones">
        <Link href="/admin/caja/trabajos/nuevo" className="abtn abtn--primary">
          + Trabajo
        </Link>
        <Link href="/admin/caja/trabajos/nuevo?estado=consulta" className="abtn">
          + Consulta
        </Link>
      </div>

      <div className="caja-chips">
        {chips.map((c) => (
          <Link
            key={c.clave}
            href={c.clave === "en_curso" ? "/admin/caja/trabajos" : `/admin/caja/trabajos?estado=${c.clave}`}
            className="caja-chip"
            aria-current={filtro === c.clave ? "true" : undefined}
          >
            {c.texto}
            <small>{c.n}</small>
          </Link>
        ))}
      </div>

      {lista.slice(0, MAXIMO).map((t) => (
        <FichaTrabajo key={t.id} t={t} />
      ))}
      {lista.length === 0 && <p className="caja-vacio">No hay nada en esta lista todavía.</p>}
      {lista.length > MAXIMO && <p className="caja-vacio">Se muestran los {MAXIMO} más nuevos.</p>}
    </>
  );
}
