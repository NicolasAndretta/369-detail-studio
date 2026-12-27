import type { Metadata } from "next";
import "@/styles/admin.css";

export const metadata: Metadata = {
  title: "La caja — 369 Detail",
  robots: { index: false, follow: false },
};

export default async function CajaLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; min?: string }>;
}) {
  const { error, min } = await searchParams;
  const minutos = Number(min) > 0 ? Math.min(Number(min), 60) : 10;

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <h1>
          369 <span style={{ color: "var(--accent-primary)" }}>Caja</span>
        </h1>
        <p>Cuentas del taller — acceso privado</p>

        {error === "1" && <div className="admin-error">Mail o clave incorrectos, o esta cuenta no tiene acceso.</div>}
        {error === "acceso" && (
          <div className="admin-error">Esta cuenta no tiene acceso a la caja.</div>
        )}
        {error === "bloqueado" && (
          <div className="admin-error">
            Demasiados intentos fallidos. Probá de nuevo en {minutos} minuto{minutos === 1 ? "" : "s"}.
          </div>
        )}
        {error === "config" && (
          <div className="admin-error">
            Falta conectar la caja: faltan los datos de Supabase del servidor (mirá docs/CAJA.md).
          </div>
        )}

        <form action="/api/caja/login" method="post">
          <div className="admin-field">
            <label htmlFor="email">Mail</label>
            <input
              id="email"
              name="email"
              type="email"
              className="admin-input"
              autoComplete="username"
              autoFocus
              required
            />
          </div>
          <div className="admin-field">
            <label htmlFor="password">Clave</label>
            <input
              id="password"
              name="password"
              type="password"
              className="admin-input"
              autoComplete="current-password"
              required
            />
          </div>
          <button
            type="submit"
            className="abtn abtn--primary"
            style={{ width: "100%", justifyContent: "center", padding: "0.7rem" }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
