import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin-session";
import { COOKIE_ACCESO, COOKIE_REFRESCO } from "@/lib/caja/auth";

export async function POST() {
  const res = new NextResponse(null, {
    status: 303,
    headers: { Location: "/admin/caja/login" },
  });
  res.cookies.delete(COOKIE_ACCESO);
  res.cookies.delete(COOKIE_REFRESCO);
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
