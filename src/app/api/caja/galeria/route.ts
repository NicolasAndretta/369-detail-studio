import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/admin-session";
import {
  clienteDeUsuario,
  COOKIE_ACCESO,
  COOKIE_REFRESCO,
  cookieOpciones,
  esAdminCaja,
  renovarSesion,
  vencimientoMs,
  type SesionTokens,
} from "@/lib/caja/auth";

// Entrar al panel de la galería con la cuenta de la caja (Nico), sin la clave
// compartida del panel (la de Cris). Si la sesión de la caja no sirve, va al
// login de la caja; la base confirma que el usuario es administrador.

// Redirect relativo (ver el comentario largo en api/admin/login).
function redirectTo(path: string): NextResponse {
  return new NextResponse(null, { status: 303, headers: { Location: path } });
}

export async function GET() {
  const store = await cookies();
  let acceso = store.get(COOKIE_ACCESO)?.value;
  const refresco = store.get(COOKIE_REFRESCO)?.value;

  let renovada: SesionTokens | null = null;
  if (!acceso || vencimientoMs(acceso) < Date.now() + 15_000) {
    renovada = refresco ? await renovarSesion(refresco) : null;
    if (!renovada) return redirectTo("/admin/caja/login");
    acceso = renovada.access_token;
  }

  const db = clienteDeUsuario(acceso);
  if (!db || !(await esAdminCaja(db))) return redirectTo("/admin/caja/login?error=acceso");

  const token = createSessionToken();
  if (!token) return redirectTo("/admin/login?error=config");

  const res = redirectTo("/admin");
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  if (renovada) {
    res.cookies.set(COOKIE_ACCESO, renovada.access_token, cookieOpciones);
    res.cookies.set(COOKIE_REFRESCO, renovada.refresh_token, cookieOpciones);
  }
  return res;
}
