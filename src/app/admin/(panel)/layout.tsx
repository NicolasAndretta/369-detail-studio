import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { hayCookieDeCaja } from "@/lib/caja/auth";
import "@/styles/admin.css";

export const metadata: Metadata = {
  title: "Panel de galería — 369 Detail",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  // El acceso a la caja solo aparece si este navegador ya entró a la caja
  // (Nico). Quien entra con la clave del panel (Cris) no ve nada de eso.
  const verCaja = await hayCookieDeCaja();

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <Link href="/admin" className="admin-header__brand">
          369 <span>PANEL</span>
        </Link>
        <nav className="admin-header__nav">
          {verCaja && (
            <Link href="/admin/caja" className="abtn">
              Caja
            </Link>
          )}
          <Link href="/admin/videos" className="abtn">
            Videos
          </Link>
          <Link href="/admin/nuevo" className="abtn abtn--primary">
            + Nuevo trabajo
          </Link>
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="abtn">
              Salir
            </button>
          </form>
        </nav>
      </header>
      <div className="admin-container">{children}</div>
    </div>
  );
}
