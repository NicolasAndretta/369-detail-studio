import { requireCaja } from "@/lib/caja/auth";
import { cargarTrabajos } from "@/lib/caja/datos";
import { hoy } from "@/lib/caja/fechas";
import { ESTADOS, type Estado } from "@/lib/caja/tipos";
import { opcionesDeServicios } from "@/lib/caja/servicios-caja";
import { FormTrabajo } from "../../_components/form-trabajo";

export const dynamic = "force-dynamic";

export default async function CajaTrabajoNuevo({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  const db = await requireCaja();
  const { estado } = await searchParams;
  const trabajos = await cargarTrabajos(db);

  const estadoInicial: Estado = (ESTADOS as readonly string[]).includes(estado ?? "")
    ? (estado as Estado)
    : "agendado";

  // Clientes que ya vinieron, para autocompletar nombre y teléfono.
  const vistos = new Map<string, { nombre: string; telefono: string }>();
  for (const t of trabajos) {
    const k = t.cliente_nombre.toLowerCase();
    if (!vistos.has(k)) vistos.set(k, { nombre: t.cliente_nombre, telefono: t.cliente_telefono ?? "" });
  }

  return (
    <>
      <h1 className="admin-title">Nuevo trabajo</h1>
      <p className="admin-subtitle">Si todavía no es seguro, dejalo en “Consulta”.</p>
      <FormTrabajo
        trabajo={null}
        estadoInicial={estadoInicial}
        hoy={hoy()}
        servicios={opcionesDeServicios()}
        clientes={[...vistos.values()].slice(0, 300)}
      />
    </>
  );
}
