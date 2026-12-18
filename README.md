# 369 Detail Studio — Web profesional de un taller de detailing

Sitio de **369 Detail**, estética vehicular profesional en Villa Lugano, Buenos Aires.

🌐 **[Ver sitio en producción](https://369detail.com.ar)**

---

## ¿Qué problema resuelve?

La mayoría de los talleres de detailing en Argentina depende solo de Instagram, lo que limita su alcance y su credibilidad. 369 Detail necesitaba una presencia web profesional que transmitiera confianza, mostrara resultados reales y convirtiera visitas en consultas por WhatsApp.

---

## Funcionalidades

- **Servicios y precios:** una página por servicio (qué incluye, para quién, tabla de precios por vehículo, cuidados, fotos reales y preguntas frecuentes), todo desde una sola fuente de datos.
- **Galería antes/después** con fotos reales cargadas por el taller desde un panel propio.
- **Página para empresas:** agencias de usados, flotas y talleres.
- **WhatsApp medible:** cada botón arranca el mensaje con "Hola! Vengo de la web" y el servicio, y registra el clic (GA4 + Microsoft Clarity, solo con el permiso de la persona, Ley 25.326).
- **SEO local:** metadata única por página, schema `AutoWash` y `Service`, sitemap completo y links internos.
- **Rendimiento:** hero sin efectos en vivo (desenfoque horneado en el archivo), imágenes achicadas al tamaño en que se muestran y animaciones solo donde la persona toca algo.
- Responsive de 360 px a 1920 px, foco visible, salto al contenido y "reducir movimiento" respetado.

---

## Tecnologías

| Área | Tecnología |
|------|-----------|
| Framework | Next.js 16 con App Router |
| Lenguaje | TypeScript |
| Animaciones | motion (`motion/react`) |
| Estilos | CSS propio (BEM) |
| Tipografía | Archivo (Omnibus-Type) con `next/font` |
| Datos de la galería | Supabase (con respaldo estático) |
| Hosting | Hostinger con Node.js 20 |
| CI/CD | Deploy automático desde GitHub |

---

## Arquitectura

- Servicios y precios: `src/data/servicios.ts` (fuente única).
- Datos del negocio y WhatsApp: `src/lib/site.ts`.
- El contenido de la galería lo carga el taller desde `/admin`: trabajos con pares antes/después, qué se muestra y qué va al inicio, y los reels de Instagram y TikTok. Las fotos se optimizan solas (rotación EXIF, WebP + AVIF) y viven en Supabase Storage.

**Si la base falla, la web no se cae:** cae a la galería estática de `gallery-data.ts` y `video-data.ts`.

Guía del panel: [`docs/PANEL-GALERIA.md`](docs/PANEL-GALERIA.md).

---

## Correr el proyecto localmente

```bash
git clone https://github.com/NicolasAndretta/369-detail-studio
cd 369-detail-studio
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

Variables opcionales en `.env.local` (ver `.env.example`): Supabase para el panel, y `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_CLARITY_ID` para la medición.
