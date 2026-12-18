"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { IconoWhatsApp } from "@/components/ui/iconos-marca";
import { BUSINESS } from "@/lib/site";

const LINKS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Galería", href: "/galeria" },
  { label: "Empresas", href: "/empresas" },
  { label: "Contacto", href: "/#contacto" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Con el menú abierto no se scrollea la página de atrás; Escape lo cierra.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const activo = (href: string) =>
    href !== "/#contacto" && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <header className={`navbar ${scrolled || menuOpen ? "navbar--scrolled" : ""}`}>
        <div className="navbar__inner container">
          <Link href="/" className="navbar__logo" aria-label="369 Detail, inicio" onClick={closeMenu}>
            <Image
              src="/images/branding/logo-369-detail.jpeg"
              alt=""
              width={40}
              height={40}
              className="navbar__logo-img"
              priority
            />
            <span className="navbar__logo-text" translate="no">369 Detail</span>
          </Link>

          <nav className="navbar__nav" aria-label="Principal">
            <ul className="navbar__links">
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`navbar__link ${activo(href) ? "navbar__link--active" : ""}`}
                    aria-current={activo(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <WhatsAppLink ubicacion="navbar" className="btn btn--primary navbar__cta">
            <IconoWhatsApp size={18} />
            Solicitar turno
          </WhatsAppLink>

          <button
            type="button"
            className="navbar__hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="menu-celular"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <nav aria-label="Principal">
              <ul className="mobile-menu__links">
                <li>
                  <Link href="/" className="mobile-menu__link" onClick={closeMenu}>
                    Inicio
                  </Link>
                </li>
                {LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`mobile-menu__link ${activo(href) ? "mobile-menu__link--active" : ""}`}
                      aria-current={activo(href) ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu__cta-wrap">
              <WhatsAppLink ubicacion="menu-celular" className="btn btn--primary btn--block">
                <IconoWhatsApp size={20} />
                Solicitar turno
              </WhatsAppLink>
            </div>
            <p className="mobile-menu__datos">
              {BUSINESS.horarioTexto}
              <br />
              {BUSINESS.street}, {BUSINESS.locality}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
