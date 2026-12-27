import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// ============================================================
// Sesión de la caja. Es APARTE de la clave compartida del panel
// de galería: la caja se entra con un usuario de Supabase (mail y
// clave de Nico) y todas las consultas viajan con SU sesión, no con
// la service_role. Así la base misma (RLS + caja_admins) decide quién
// lee y quién escribe: la clave compartida del panel no sirve acá.
// ============================================================

export const COOKIE_ACCESO = "caja_at_369";
export const COOKIE_REFRESCO = "caja_rt_369";
const DIAS_COOKIE = 30;

export const cookieOpciones = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: DIAS_COOKIE * 24 * 60 * 60,
};

function config(): { url: string; anon: string } | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && anon ? { url, anon } : null;
}

export function cajaConfigurada(): boolean {
  return config() !== null;
}

const opcionesBase = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  // Sin realtime: el transport vacío evita que reviente en Node sin WebSocket.
  realtime: { transport: class {} as unknown as new (...args: unknown[]) => WebSocket },
};

/** Cliente anónimo (para iniciar y renovar sesión). */
export function clienteAnonimo(): SupabaseClient | null {
  const c = config();
  return c ? createClient(c.url, c.anon, opcionesBase) : null;
}

/** Cliente que habla con la base COMO el usuario de esa sesión (RLS aplica). */
export function clienteDeUsuario(token: string): SupabaseClient | null {
  const c = config();
  if (!c) return null;
  return createClient(c.url, c.anon, {
    ...opcionesBase,
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
}

/** Vencimiento (ms) del token de acceso, sin verificar la firma (eso lo hace la base). */
export function vencimientoMs(token: string): number {
  try {
    const payload = token.split(".")[1];
    if (!payload) return 0;
    const json = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: number };
    return typeof json.exp === "number" ? json.exp * 1000 : 0;
  } catch {
    return 0;
  }
}

export interface SesionTokens {
  access_token: string;
  refresh_token: string;
}

/** Renueva la sesión con el refresh token. null si ya no sirve. */
export async function renovarSesion(refreshToken: string): Promise<SesionTokens | null> {
  const anon = clienteAnonimo();
  if (!anon || !refreshToken) return null;
  const { data, error } = await anon.auth.refreshSession({ refresh_token: refreshToken });
  if (error || !data.session) return null;
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}

/** ¿Este token es de un administrador de la caja? La base lo confirma (valida firma y lista). */
export async function esAdminCaja(db: SupabaseClient): Promise<boolean> {
  const { data, error } = await db.rpc("caja_es_admin");
  return !error && data === true;
}

/** Para el menú del panel: ¿hay una sesión de caja guardada en este navegador? */
export async function hayCookieDeCaja(): Promise<boolean> {
  const store = await cookies();
  return Boolean(store.get(COOKIE_REFRESCO)?.value);
}

/**
 * Guardia de TODA página de la caja. Devuelve el cliente de base ya autenticado
 * como Nico. Si no hay sesión, está vencida o el usuario no es administrador,
 * redirige y no consulta nada.
 */
export async function requireCaja(): Promise<SupabaseClient> {
  if (!cajaConfigurada()) redirect("/admin/caja/login?error=config");

  const store = await cookies();
  const acceso = store.get(COOKIE_ACCESO)?.value;
  const refresco = store.get(COOKIE_REFRESCO)?.value;

  if (!acceso || vencimientoMs(acceso) < Date.now() + 15_000) {
    // En una página no se pueden guardar cookies: se renueva en una ruta aparte.
    if (refresco) redirect("/api/caja/sesion?next=/admin/caja");
    redirect("/admin/caja/login");
  }

  const db = clienteDeUsuario(acceso);
  if (!db || !(await esAdminCaja(db))) redirect("/admin/caja/login?error=acceso");
  return db;
}

/**
 * Igual que requireCaja pero para acciones de formulario: ahí sí se pueden
 * guardar cookies, así que si el acceso venció se renueva sin perder lo escrito.
 */
export async function requireCajaAccion(): Promise<SupabaseClient> {
  if (!cajaConfigurada()) redirect("/admin/caja/login?error=config");

  const store = await cookies();
  let acceso = store.get(COOKIE_ACCESO)?.value;
  const refresco = store.get(COOKIE_REFRESCO)?.value;

  if (!acceso || vencimientoMs(acceso) < Date.now() + 15_000) {
    const nueva = refresco ? await renovarSesion(refresco) : null;
    if (!nueva) redirect("/admin/caja/login");
    store.set(COOKIE_ACCESO, nueva.access_token, cookieOpciones);
    store.set(COOKIE_REFRESCO, nueva.refresh_token, cookieOpciones);
    acceso = nueva.access_token;
  }

  const db = clienteDeUsuario(acceso);
  if (!db || !(await esAdminCaja(db))) redirect("/admin/caja/login?error=acceso");
  return db;
}

/** Lo que valida un redirect interno de la caja (nunca a otro sitio). */
export function destinoSeguro(next: string | null): string {
  if (next && next.startsWith("/admin/caja") && !next.startsWith("//") && !next.includes("\\")) {
    return next;
  }
  return "/admin/caja";
}
