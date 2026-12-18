// ============================================================
// Hornea el fondo desenfocado del hero de escritorio.
//
// Antes el desenfoque era un `filter: blur(34px) brightness()` en vivo
// sobre fotos que cambian cada 4,5 s: la GPU lo recalculaba en cada
// cuadro y el hero se trababa en PC. Ahora el desenfoque y el
// oscurecido vienen "de fábrica" en un archivo chico (≈10 KB): el
// navegador dibuja una imagen común. Mismo resultado visual, costo cero.
//
// Uso (cuando cambien las fotos del hero):
//   node scripts/hornear-fondo-hero.mjs
// Lee public/images/gallery/hero-*.webp → escribe public/images/hero/fondo-*.{webp,avif}
// ============================================================

import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ORIGEN = path.join("public", "images", "gallery");
const DESTINO = path.join("public", "images", "hero");
mkdirSync(DESTINO, { recursive: true });

const heroes = readdirSync(ORIGEN).filter((f) => /^hero-.*\.webp$/.test(f));

for (const archivo of heroes) {
  const nombre = archivo.replace(/^hero-/, "fondo-").replace(/\.webp$/, "");
  const base = sharp(path.join(ORIGEN, archivo))
    // Chico a propósito: al estirarse a pantalla completa ya se ve suave.
    .resize({ width: 420 })
    .blur(14)
    // El mismo oscurecido que hacía el CSS (brightness .32 + un toque de saturación).
    .modulate({ brightness: 0.34, saturation: 1.05 });

  await base.clone().webp({ quality: 60 }).toFile(path.join(DESTINO, `${nombre}.webp`));
  await base.clone().avif({ quality: 45 }).toFile(path.join(DESTINO, `${nombre}.avif`));
  console.log("ok", nombre);
}
