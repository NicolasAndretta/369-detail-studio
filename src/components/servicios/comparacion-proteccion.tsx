import Link from "next/link";
import { COMPARACION_PROTECCION } from "@/data/servicios";

/** Acrílico vs. cerámico, lado a lado, para ayudar a elegir. */
export function ComparacionProteccion({ nivel = "h2" }: { nivel?: "h2" | "h3" }) {
  const Titulo = nivel;
  return (
    <section className="comparacion" aria-labelledby="comparacion-titulo">
      <Titulo id="comparacion-titulo" className="pagina__h2">
        ¿Acrílico o cerámico?
      </Titulo>
      <p className="comparacion__consejo">{COMPARACION_PROTECCION.consejo}</p>
      <div className="tabla-scroll">
        <table className="tabla comparacion__tabla">
          <thead>
            <tr>
              <td />
              <th scope="col">
                <Link href="/servicios/tratamiento-acrilico">Acrílico</Link>
              </th>
              <th scope="col">
                <Link href="/servicios/tratamiento-ceramico">Cerámico</Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARACION_PROTECCION.filas.map((fila) => (
              <tr key={fila.aspecto}>
                <th scope="row">{fila.aspecto}</th>
                <td>{fila.acrilico}</td>
                <td>{fila.ceramico}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
