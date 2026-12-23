import { Clock, MapPin, Navigation } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoInstagram, IconoTikTok, IconoWhatsApp } from "@/components/ui/iconos-marca";
import { BUSINESS, COMO_LLEGAR_URL, redesSociales } from "@/lib/site";

/** Contacto: turno por WhatsApp, cómo se trabaja, dirección, horario y redes. */
export function ContactSection() {
  const redes = redesSociales();

  return (
    <section id="contacto" className="contact section-spacing" aria-labelledby="contacto-titulo">
      <div className="container contact__grid">
        <div className="contact__copy">
          <h2 id="contacto-titulo" className="section-heading">
            Pedí tu turno
          </h2>
          <p className="section-description">
            Escribinos por WhatsApp: contanos qué vehículo tenés y qué querés hacerle, y te
            pasamos precio y día.
          </p>
          <WhatsAppLink ubicacion="contacto" className="btn btn--primary contact__cta">
            <IconoWhatsApp size={20} />
            Escribir por WhatsApp
          </WhatsAppLink>

          <dl className="contact__reglas">
            <div>
              <dt>Con turno</dt>
              <dd>Trabajamos preferentemente con turno.</dd>
            </div>
            <div>
              <dt>Sin avisar</dt>
              <dd>Si caés sin avisar y se puede, te atendemos igual.</dd>
            </div>
            <div>
              <dt>De un día para el otro</dt>
              <dd>Si hay lugar, el auto se puede quedar en el taller.</dd>
            </div>
          </dl>
        </div>

        <div className="contact__datos">
          <address className="contact__fila">
            <MapPin size={20} aria-hidden="true" />
            <span>
              <span className="contact__dato-titulo">{BUSINESS.street}</span>
              <span className="contact__dato-texto">{BUSINESS.locality}, CABA</span>
            </span>
          </address>

          <div className="contact__fila">
            <Clock size={20} aria-hidden="true" />
            <span>
              <span className="contact__dato-titulo">{BUSINESS.horarioTexto}</span>
              <span className="contact__dato-texto">Domingos cerrado</span>
            </span>
          </div>

          <div className="contact__fila">
            <IconoWhatsApp size={20} />
            <span>
              <WhatsAppLink ubicacion="contacto-datos" className="contact__dato-titulo contact__dato-link">
                {BUSINESS.phoneDisplay}
              </WhatsAppLink>
              <span className="contact__dato-texto">
                WhatsApp ·{" "}
                <a href={`tel:${BUSINESS.phone}`} className="contact__dato-link">
                  Llamar
                </a>
              </span>
            </span>
          </div>

          <a href={COMO_LLEGAR_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--block">
            <Navigation size={18} aria-hidden="true" />
            Cómo llegar
          </a>

          {redes.length > 0 && (
            <ul className="contact__redes" aria-label="Redes sociales">
              {redes.map((r) => (
                <li key={r.nombre}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="contact__red">
                    {r.nombre === "Instagram" ? <IconoInstagram size={20} /> : <IconoTikTok size={20} />}
                    <span>
                      {r.nombre} <span className="contact__red-usuario">{r.usuario}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
