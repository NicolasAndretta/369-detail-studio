import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// La zona de servicio (CABA y Gran Buenos Aires) va SOLO al schema para
// Google (src/lib/schema.ts → areaServed). Decisión de Nico (18/12/2026):
// en pantalla no se muestra ninguna sección de barrios; alcanza con decir
// dónde está el taller (Villa Lugano).

/** Banda corta que lleva a /empresas. */
export function EmpresasBanda() {
  return (
    <section className="empresas-banda" aria-labelledby="empresas-banda-titulo">
      <div className="container">
        <Link href="/empresas" className="empresas-banda__link">
          <span className="empresas-banda__texto">
            <span id="empresas-banda-titulo" className="empresas-banda__titulo">
              ¿Tenés una agencia, una flota o un taller?
            </span>
            <span className="empresas-banda__bajada">
              Pre-venta para agencias de usados, planes mensuales para flotas y precio de colega
              para talleres. Con 4 o más vehículos por mes, 10% menos.
            </span>
          </span>
          <span className="empresas-banda__cta">
            Trabajar con nosotros
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
