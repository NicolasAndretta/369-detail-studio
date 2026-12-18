# Rediseño 369 — progreso (rama `rediseno-2026-12`)

> Si la sesión se corta, retomar desde el primer casillero sin tildar.
> Plan completo: `C:\Users\delfi\.claude\plans\te-voy-a-dejar-floating-bumblebee-of-0b49b698-1530-4bf2-b9d1-5aeb9f18e51e.md`
> Reglas: nunca push a `main` (deploya solo). Commits con
> `git -c user.name="Nicolas Andretta" -c user.email="nicolasandretta1234@gmail.com" commit`, sin mención a IA.

## Hecho
- [x] Paso 0: plugins (chrome-devtools-mcp y frontend-design a nivel usuario, claude-seo solo en este repo) y skills (en `.claude/skills`, ignoradas por git).
- [x] Paso 1: medición de antes (`docs/rediseno/mediciones/`, ignorada por git; números abajo).
- [x] Fuente única de servicios: `src/data/servicios.ts` (panel y galería ya la usan).
- [x] `site.ts`: horario 8:30, zona CABA y GBA, `GOOGLE_REVIEW_URL`, `GOOGLE_MAPS_URL`, `mensajeWhatsapp()`.
- [x] Medición con consentimiento: `src/lib/analytics.ts`, `src/components/analytics/medicion.tsx`, CSP.
- [x] `WhatsAppLink` (`src/components/ui/whatsapp-link.tsx`).

## Falta
- [ ] Tipografía (Archivo) + tokens + globals.
- [ ] Hero nuevo (fondo horneado, un temporizador, sin parallax ni loops).
- [ ] Servicios del inicio (lista de precios con links y fotos).
- [ ] Galería del inicio pulida + Instagram y TikTok.
- [ ] Sección zona (CABA y GBA) + banda empresas.
- [ ] Contacto, navbar, footer, sticky con WhatsAppLink.
- [ ] framer-motion → motion (`motion/react`), sacar framer-motion.
- [ ] Páginas: /servicios, /servicios/[slug], /empresas, /privacidad, /resena.
- [ ] SEO: schema AutoWash, Service, sitemap, metadata.
- [ ] revalidatePath de /servicios en las rutas del panel.
- [ ] Verificar: build, lint, Lighthouse, traza del hero, capturas, web-design-guidelines.
- [ ] Docs (`src/docs/*`, README) + `docs/INFORME-REDISENO.md`.

## Números de antes (18/12, `next start` local, sin Supabase)
- Lighthouse inicio móvil 43 (LCP 5,2 s · TBT 1.910 ms · SI 11,5 s) · escritorio 97.
- Lighthouse galería móvil 75 (LCP 5,5 s · TBT 220 ms) · escritorio 95.
- Hero escritorio, Chrome real 60 Hz: scroll 50 FPS con tirones de 180 ms; con los efectos
  apagados, 60 FPS y 0 cuadros lentos. Sin tope de cuadros: base 220 FPS → 300 sin el blur
  del fondo y los `will-change` (los dos más caros).
- Móvil: framer-motion se come ~10 s de hilo principal en la emulación (chunk 778).
- A 1280 px la galería y el contacto quedaban invisibles (animaciones que esperan "verse").
