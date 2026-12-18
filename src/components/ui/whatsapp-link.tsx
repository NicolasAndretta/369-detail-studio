"use client";

import { registrarClicWhatsapp } from "@/lib/analytics";
import { mensajeWhatsapp, whatsappUrl } from "@/lib/site";

interface WhatsAppLinkProps {
  /** Servicio consultado: va al mensaje ("Quiero consultar por: …") y a la medición. */
  servicio?: string;
  /** Mensaje completo, para los casos que no son un servicio (empresas). */
  mensaje?: string;
  /** Dónde está el botón, para saber cuál convierte (hero, navbar, footer…). */
  ubicacion: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

/**
 * ÚNICO camino para linkear a WhatsApp: arma el mensaje con
 * "Hola! Vengo de la web" y registra el clic (si la persona aceptó la medición).
 */
export function WhatsAppLink({
  servicio,
  mensaje,
  ubicacion,
  className,
  ariaLabel,
  children,
}: WhatsAppLinkProps) {
  const texto = mensaje ?? mensajeWhatsapp(servicio);
  const etiquetaMedicion = servicio ?? (mensaje ? "empresas" : "general");

  return (
    <a
      href={whatsappUrl(texto)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => registrarClicWhatsapp(etiquetaMedicion, ubicacion)}
    >
      {children}
    </a>
  );
}
