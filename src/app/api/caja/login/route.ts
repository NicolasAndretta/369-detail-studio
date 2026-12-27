import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/admin-session";
import {
  clienteAnonimo,
  clienteDeUsuario,
  COOKIE_ACCESO,
  COOKIE_REFRESCO,
  cookieOpciones,
  esAdminCaja,
} from "@/lib/caja/auth";
import { chequearLimite, clientIp, limpiarFallos, registrarFallo } from "@/lib/rate-limit";

// Redirect relativo (ver el comentario largo en api/admin/login).
function redirectTo(path: string): NextResponse {
  return new NextResponse(null, { status: 303, headers: { Location: path } });
}

export async function POST(req: Request) {
  const clave = `caja:${clientIp(req)}`;

  const limite = chequearLimite(clave);
  if (!limite.permitido) {
    const minutos = Math.ceil(limite.esperaSegundos / 60);
    return redirectTo(`/admin/caja/login?error=bloqueado&min=${minutos}`);
  }

  const anon = clienteAnonimo();
  if (!anon) return redirectTo("/admin/caja/login?error=config");

  const form = await req.formData();
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);

  const { data, error } = await anon.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    registrarFallo(clave);
    await new Promise((r) => setTimeout(r, 500));
    return redirectTo("/admin/caja/login?error=1");
  }

  // Tiene que ser administrador de la caja: lo confirma la base con SU sesión.
  const db = clienteDeUsuario(data.session.access_token);
  if (!db || !(await esAdminCaja(db))) {
    registrarFallo(clave);
    return redirectTo("/admin/caja/login?error=1");
  }

  limpiarFallos(clave);
  const res = redirectTo("/admin/caja");
  res.cookies.set(COOKIE_ACCESO, data.session.access_token, cookieOpciones);
  res.cookies.set(COOKIE_REFRESCO, data.session.refresh_token, cookieOpciones);
  // La misma cuenta abre también el panel de la galería (sin la clave compartida).
  const galeria = createSessionToken();
  if (galeria) res.cookies.set(SESSION_COOKIE, galeria, sessionCookieOptions);
  return res;
}
