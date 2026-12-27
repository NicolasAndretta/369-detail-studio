import { notFound } from "next/navigation";
import { requireCaja } from "@/lib/caja/auth";
import { cargarTrabajo } from "@/lib/caja/datos";
import { hoy } from "@/lib/caja/fechas";
import { opcionesDeServicios } from "@/lib/caja/servicios-caja";
import { borrarTrabajo } from "../../../actions";
import { BotonConfirmar } from "../../_components/boton-confirmar";
import { FormTrabajo } from "../../_components/form-trabajo";

export const dynamic = "force-dynamic";

export default async function CajaTrabajoEditar({ params }: { params: Promise<{ id: string }> }) {
  const db = await requireCaja();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const trabajo = await cargarTrabajo(db, id);
  if (!trabajo) notFound();

  return (
    <>
      <h1 className="admin-title">{trabajo.cliente_nombre}</h1>
      <p className="admin-subtitle">Cambiá la etapa cuando avance: agendado → en el taller → entregado.</p>
      <FormTrabajo
        trabajo={trabajo}
        estadoInicial={trabajo.estado}
        hoy={hoy()}
        servicios={opcionesDeServicios()}
        clientes={[]}
      />
      <form action={borrarTrabajo} style={{ marginTop: "1.5rem" }}>
        <input type="hidden" name="id" value={trabajo.id} />
        <BotonConfirmar texto="Borrar esta ficha" pregunta="¿Seguro que querés borrar esta ficha? No se puede deshacer." />
      </form>
    </>
  );
}
