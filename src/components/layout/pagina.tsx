import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppSticky } from "@/components/ui/whatsapp-sticky";

/** Armazón de las páginas internas: salto al contenido, navbar, footer y botón flotante. */
export function Pagina({
  children,
  servicio,
}: {
  children: React.ReactNode;
  /** Si la página es de un servicio, el botón flotante lo lleva escrito. */
  servicio?: string;
}) {
  return (
    <>
      <a href="#contenido" className="saltar-al-contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="pagina">
        {children}
      </main>
      <Footer />
      <WhatsAppSticky servicio={servicio} />
    </>
  );
}

/** Migas de pan visibles (las de Google van por JSON-LD con los mismos pasos). */
export function Migas({ pasos }: { pasos: { nombre: string; path: string }[] }) {
  return (
    <nav aria-label="Estás en" className="migas">
      <ol>
        {pasos.map((paso, i) => {
          const ultimo = i === pasos.length - 1;
          return (
            <li key={paso.path}>
              {ultimo ? (
                <span aria-current="page">{paso.nombre}</span>
              ) : (
                <Link href={paso.path}>{paso.nombre}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
