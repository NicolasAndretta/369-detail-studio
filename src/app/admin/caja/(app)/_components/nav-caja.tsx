"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin/caja", texto: "Inicio", exacto: true },
  { href: "/admin/caja/trabajos", texto: "Trabajos" },
  { href: "/admin/caja/gastos", texto: "Gastos" },
  { href: "/admin/caja/numeros", texto: "Números" },
  { href: "/admin/caja/ajustes", texto: "Ajustes" },
];

export function NavCaja() {
  const ruta = usePathname();
  return (
    <nav className="caja-nav" aria-label="Secciones de la caja">
      {ITEMS.map((i) => {
        const activo = i.exacto ? ruta === i.href : ruta.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className="abtn" aria-current={activo ? "page" : undefined}>
            {i.texto}
          </Link>
        );
      })}
    </nav>
  );
}
