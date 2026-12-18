import { NextResponse } from "next/server";
import { GOOGLE_REVIEW_URL, SITE_URL } from "@/lib/site";

// /resena → el link para dejar reseña en Google (es lo que se manda por
// WhatsApp o va en un QR del taller). Mientras GOOGLE_REVIEW_URL esté
// vacía, lleva al inicio.
//
// 307 (temporal) y no 308: el destino va a cambiar cuando se cargue el
// link, y un 308 los navegadores lo guardan para siempre.
// El destino se arma con SITE_URL y NO con el host del pedido: detrás del
// proxy de Hostinger el pedido llega como localhost (bug ya vivido en el panel).
export function GET() {
  const destino = GOOGLE_REVIEW_URL.trim() || `${SITE_URL}/`;
  return NextResponse.redirect(destino, {
    status: 307,
    headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" },
  });
}
