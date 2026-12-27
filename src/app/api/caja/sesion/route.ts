import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  COOKIE_ACCESO,
  COOKIE_REFRESCO,
  cookieOpciones,
  destinoSeguro,
  renovarSesion,
} from "@/lib/caja/auth";

// Renueva la sesión de la caja (el acceso de Supabase dura ~1 hora).
// GET: lo usan las páginas cuando el acceso venció; vuelve a donde estaba.
// POST: lo usa la pantalla abierta para mantenerse al día (responde JSON).

async function renovar() {
  const store = await cookies();
  const refresco = store.get(COOKIE_REFRESCO)?.value;
  return refresco ? await renovarSesion(refresco) : null;
}

export async function GET(req: Request) {
  const destino = destinoSeguro(new URL(req.url).searchParams.get("next"));
  const nueva = await renovar();
  if (!nueva) {
    const res = new NextResponse(null, { status: 303, headers: { Location: "/admin/caja/login" } });
    res.cookies.delete(COOKIE_ACCESO);
    res.cookies.delete(COOKIE_REFRESCO);
    return res;
  }
  const res = new NextResponse(null, { status: 303, headers: { Location: destino } });
  res.cookies.set(COOKIE_ACCESO, nueva.access_token, cookieOpciones);
  res.cookies.set(COOKIE_REFRESCO, nueva.refresh_token, cookieOpciones);
  return res;
}

export async function POST() {
  const nueva = await renovar();
  if (!nueva) return NextResponse.json({ ok: false }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_ACCESO, nueva.access_token, cookieOpciones);
  res.cookies.set(COOKIE_REFRESCO, nueva.refresh_token, cookieOpciones);
  return res;
}
