"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";

/**
 * Botón flotante de WhatsApp. Aparece después de bajar un poco (en el
 * hero ya está el botón grande). Sin pulso infinito ni desenfoque: no
 * gasta nada mientras está quieto.
 */
export function WhatsAppSticky({ servicio }: { servicio?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className="whatsapp-sticky-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <WhatsAppLink
            servicio={servicio}
            ubicacion="flotante"
            className="whatsapp-sticky"
            ariaLabel="Solicitar turno por WhatsApp"
          >
            <IconoWhatsApp size={20} />
            <span className="whatsapp-sticky__label">Solicitar turno</span>
          </WhatsAppLink>
        </m.div>
      )}
    </AnimatePresence>
  );
}
