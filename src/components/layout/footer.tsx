import Link from "next/link";
import Image from "next/image";
import { SERVICIOS } from "@/data/servicios";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { BUSINESS, COMO_LLEGAR_URL, redesSociales } from "@/lib/site";

export function Footer() {
  const redes = redesSociales();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Link href="/" className="footer__logo" aria-label="369 Detail, inicio">
            <Image
              src="/images/branding/logo-369-detail.jpeg"
              alt=""
              width={36}
              height={36}
              className="footer__logo-img"
            />
            <span className="footer__logo-text" translate="no">369 Detail</span>
          </Link>
          <p className="footer__tagline">
            Estética vehicular profesional en {BUSINESS.locality}, CABA.
          </p>
          <address className="footer__direccion">
            <a href={COMO_LLEGAR_URL} target="_blank" rel="noopener noreferrer" className="footer__link">
              {BUSINESS.street}, {BUSINESS.locality}
            </a>
            <span>{BUSINESS.horarioTexto}</span>
          </address>
        </div>

        <nav className="footer__links-group" aria-labelledby="footer-servicios">
          <h2 id="footer-servicios" className="footer__title">
            Servicios
          </h2>
          <ul className="footer__links footer__links--servicios">
            {SERVICIOS.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="footer__link">
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__links-group" aria-labelledby="footer-taller">
          <h2 id="footer-taller" className="footer__title">
            El taller
          </h2>
          <ul className="footer__links">
            <li>
              <Link href="/servicios" className="footer__link">
                Servicios y precios
              </Link>
            </li>
            <li>
              <Link href="/galeria" className="footer__link">
                Galería de trabajos
              </Link>
            </li>
            <li>
              <Link href="/empresas" className="footer__link">
                Empresas
              </Link>
            </li>
            <li>
              <WhatsAppLink ubicacion="footer" className="footer__link">
                WhatsApp {BUSINESS.phoneDisplay}
              </WhatsAppLink>
            </li>
            <li>
              <a href={`tel:${BUSINESS.phone}`} className="footer__link">
                Llamar al {BUSINESS.phoneDisplay}
              </a>
            </li>
            {redes.map((r) => (
              <li key={r.nombre}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="footer__link">
                  {r.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom container">
        <p className="footer__copyright">
          © {new Date().getFullYear()} 369 Detail ·{" "}
          <Link href="/privacidad" className="footer__link">
            Privacidad
          </Link>
        </p>
        <p className="footer__developer">
          Web por{" "}
          <a
            href="https://www.instagram.com/andmar.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__developer-link"
          >
            andmar.studio
          </a>
        </p>
      </div>
    </footer>
  );
}
