import type { Metadata } from "next";
import Link from "next/link";
import { requireCaja } from "@/lib/caja/auth";
import { MantenerSesion } from "./_components/mantener-sesion";
import { NavCaja } from "./_components/nav-caja";
import "@/styles/admin.css";
import "@/styles/caja.css";

export const metadata: Metadata = {
  title: "La caja — 369 Detail",
  robots: { index: false, follow: false },
};

export default async function CajaLayout({ children }: { children: React.ReactNode }) {
  // La guardia de verdad está también en cada página (ver auth.ts).
  await requireCaja();

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <Link href="/admin/caja" className="admin-header__brand">
          369 <span>CAJA</span>
        </Link>
        <div className="admin-header__nav">
          {/* <a> y no <Link>: es una ruta de API (abre el panel con la cuenta). */}
          <a href="/api/caja/galeria" className="abtn">
            Galería
          </a>
          <form action="/api/caja/logout" method="post">
            <button type="submit" className="abtn">
              Salir
            </button>
          </form>
        </div>
      </header>
      <NavCaja />
      <div className="admin-container">{children}</div>
      <MantenerSesion />
    </div>
  );
}
