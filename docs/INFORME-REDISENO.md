# Informe del rediseño de 369 Detail

Rama `rediseno-2026-12` (18/12/2026). **Nada publicado: `main` no se tocó.**

## En corto

- **El hero ya no se traba en la PC.** Se fue el desenfoque en vivo (ahora viene "horneado" en el archivo), el parallax, los loops y los `will-change`. El scroll del hero tiene 4 veces más margen y la foto del auto sigue en el panel de escritorio.
- **En el celular el inicio pasó de 43 a 82-85 en Lighthouse.** El culpable era framer-motion animando cada sección (10 s de trabajo en la emulación de celular).
- **Servicios con precio y página propia:** la lista del inicio es una "pizarra de precios" y cada fila lleva a `/servicios/<servicio>`, con qué incluye, precios por vehículo, fotos reales, preguntas y WhatsApp con el servicio ya escrito.
- **Páginas nuevas:** `/servicios`, 10 páginas de servicio, `/empresas`, `/privacidad` y `/resena`.
- **WhatsApp medible:** todos los botones arrancan con "Hola! Vengo de la web" + el servicio. Con GA4 y Clarity cargados, el clic se registra como evento, solo si la persona acepta el aviso.
- **SEO local:** schema `AutoWash` con precios, horario, zona CABA + GBA (solo para Google) y `Service` en cada página; sitemap con todo.

## Cómo revisarlo

```bash
cd desarrollo-web/369-detail-studio
git checkout rediseno-2026-12
npm install
npm run dev
```

Abrí http://localhost:3000 y recorré:

| Ruta | Qué mirar |
|---|---|
| `/` | Hero, lista de servicios y precios, trabajos, banda de empresas, contacto |
| `/servicios` | Todos los servicios por grupo + comparación acrílico/cerámico |
| `/servicios/tratamiento-ceramico` | Ejemplo de página de servicio (hay 10) |
| `/servicios/pre-venta` | La de pre-venta ("se entrega al día siguiente") |
| `/empresas` | Agencias, flotas y talleres, sin precios |
| `/privacidad` | El aviso de la Ley 25.326 |
| `/resena` | Redirige al link de reseñas (hoy, al inicio) |
| `/galeria` | La galería completa con el diseño nuevo |

Notas para la prueba local:
- Sin `.env.local`, la galería usa las fotos estáticas del repo (en producción salen del panel).
- `/resena` redirige a `https://369detail.com.ar/`, no a localhost: el destino se arma con la URL del sitio a propósito.
- El cartel de medición **no aparece** hasta que se carguen los IDs de GA4 o Clarity.

## Qué cambió

### Rendimiento (paso 1)
- **Hero** (`src/sections/hero.tsx`, `src/styles/hero.css`):
  - El fondo desenfocado de escritorio viene horneado en un archivo de 2 KB (`scripts/hornear-fondo-hero.mjs`). Antes era `filter: blur(34px)` en vivo sobre fotos que cambiaban.
  - Fotos del hero comprimidas aparte: la del LCP bajó de 179 a 95 KB. Las originales de la galería no se tocaron.
  - Un solo temporizador (antes eran dos, con 6 fotos), que se pausa si el hero no se ve, si la pestaña está oculta o con "reducir movimiento". La foto siguiente se decodifica antes de mostrarse.
  - En el celular el panel de escritorio no baja su foto.
  - Afuera: parallax, ruido, línea de escaneo, luces con blur, el loop del indicador de scroll y los `will-change`.
  - Botón para pausar el cambio de fotos (accesibilidad: lo que se mueve solo más de 5 s tiene que poder frenarse).
- **framer-motion → motion** (`motion/react`), con `LazyMotion` y `reducedMotion="user"`. Solo queda en el menú del celular, el botón flotante y el modal de reels.
- **Sin animaciones de entrada por sección.** Además de pesadas, a 1280 px dejaban **invisibles** la galería y el contacto (se ve en las capturas del antes).
- **Imágenes con `next/image`:** la galería y las miniaturas se achican al tamaño en que se muestran. Antes, una miniatura de 96 px bajaba la foto de 960 px.
- La precarga de la foto del hero estaba en el layout (se bajaba en todas las páginas): ahora va solo en el inicio.
- Navbar y botón flotante sin `backdrop-filter`; el botón flotante, sin el pulso infinito.

### Diseño (paso 2)
- Mismo logo, mismo negro y mismo lima. Tipografía nueva: **Archivo** (Omnibus-Type, una fundidora de Buenos Aires), una sola familia con eje de ancho: títulos extendidos y pesados, texto normal.
- **Servicios:** lista de precios con foto real de la galería (o ícono de Lucide si todavía no hay foto), nombre, una línea de qué es, el "desde" y un link a su página.
- **Galería del inicio:** la misma idea, con un botón real "Ver antes / Ver después", el link al servicio de cada trabajo y "Seguí nuestro trabajo en Instagram y TikTok".
- **Contacto:** turno por WhatsApp, cómo se trabaja (con turno, sin avisar, el auto se puede quedar), dirección, horario, "Cómo llegar" y redes.
- **Navbar:** Servicios, Galería, Empresas y Contacto. **Footer:** los 10 servicios y Privacidad.
- Todos los datos de contacto salen de `BUSINESS` (`src/lib/site.ts`). Antes estaban escritos a mano en 5 archivos.

### Páginas nuevas (paso 3)
- **`/servicios/<slug>`:** `lavado-premium`, `abrillantado`, `tratamiento-acrilico`, `tratamiento-ceramico`, `limpieza-de-interior`, `lavado-de-motor`, `lavado-de-chasis`, `pre-venta`, `restauracion-de-opticas`, `sellado-de-vidrios-y-llantas`.
- **`/servicios`:** índice con los grupos y la comparación acrílico/cerámico.
- **`/empresas`**, **`/privacidad`** y **`/resena`**.
- **Todo el contenido sale de `src/data/servicios.ts`:** cambiar un precio o un texto es tocar ese archivo. El panel y la galería también leen de ahí, con los mismos valores que ya tiene la base.

### SEO (paso 4)
- Title, description, canonical y OG únicos por página.
- **Schema:** `AutoWash` con nombre, dirección, teléfono, horario de 08:30 a 18:00, coordenadas, `areaServed` (CABA y Gran Buenos Aires), `priceRange` y `sameAs` (Instagram, TikTok). `Service` con `AggregateOffer` en cada servicio y `BreadcrumbList` en las páginas internas. Ninguna reseña marcada.
- **Sitemap** con las 15 páginas. Las de servicios se regeneran cada hora y al instante cuando el panel guarda algo.

### Medición (paso 5)
- `src/lib/analytics.ts` + `src/components/analytics/medicion.tsx`.
- GA4 (`@next/third-parties`) y Clarity cargan **solo después de "Aceptar"**. Con los IDs vacíos no se carga nada.
- El CSP habilita los dominios de GA o Clarity solo si su ID está cargado.
- Evento `whatsapp_click`, con `servicio` (o "general" o "empresas") y `ubicacion` (hero, navbar, flotante, pagina-servicio, etc.).

## Números: antes y después

Medido en esta compu con `next start` (sin Supabase), Lighthouse 12 y Chrome 159. Entre corridas, Lighthouse móvil varía ±3 puntos.

| Página | Antes | Después |
|---|---|---|
| Inicio, móvil | **43** · LCP 5,2 s · TBT 1.910 ms · SI 11,5 s | **82–85** · LCP 4,1–4,4 s · TBT 150–170 ms · SI 1,6–2,2 s |
| Inicio, escritorio | 97 · LCP 1,0 s · CLS 0,066 | 98 · LCP 1,1 s · CLS 0,01 |
| Galería, móvil | 75 · LCP 5,5 s · TBT 220 ms | 89 · LCP 3,6 s · TBT 120 ms |
| Galería, escritorio | 95 · LCP 1,5 s | 98 · LCP 1,1 s |
| Servicios, móvil / escritorio | — | 92 / 100 |
| Tratamiento cerámico, móvil / escritorio | — | 90 / 100 |
| Pre-venta, móvil / escritorio | — | 90 / 100 |
| Empresas, móvil / escritorio | — | 88 / 100 |
| Privacidad, móvil / escritorio | — | 93 / 100 |

Accesibilidad, buenas prácticas y SEO: **100 en todas**, antes y después.

**Hero en escritorio** (Chrome real con placa de video, 1920×1080):

| | Antes | Después |
|---|---|---|
| Scroll a 60 Hz | 50 FPS, tirones de hasta 180 ms | 58–59 FPS |
| Scroll sin tope de cuadros (margen) | 220 FPS | 810–940 FPS |
| Quieto sin tope de cuadros | 229 FPS | 195–205 FPS (dentro del ruido) |

**Qué lo trababa** (antes, apagando cada efecto por separado, sin tope de cuadros):
- el `blur(34px)` del fondo: +30% quieto y +47% en scroll al sacarlo;
- los `will-change` en las 6 fotos: +31%;
- después, el parallax, las luces con blur y el `backdrop-filter` del navbar.

**Ruido de medición.** A 60 Hz aparecen cuadros sueltos de 80–100 ms tanto antes como después, incluso con todos los efectos apagados. Son de la ventana de prueba, no del sitio. Por eso la comparación que vale es la sin tope.

## Capturas

En [`docs/rediseno/capturas/`](rediseno/capturas/), en WebP:
- **Antes:** el inicio en los 4 anchos.
- **Después:** el inicio, /servicios, cerámico, pre-venta, ópticas, empresas, privacidad y galería, en los 4 anchos. En 360 y 1280 la página completa; en 768 y 1920, la primera pantalla.

Lo más rápido para ver el cambio:
- Antes: [inicio 1280](rediseno/capturas/antes-inicio-1280.webp) · [inicio 360](rediseno/capturas/antes-inicio-360.webp)
- Después: [inicio 1280, primera pantalla](rediseno/capturas/despues-inicio-1280-pantalla.webp) · [inicio 1280](rediseno/capturas/despues-inicio-1280.webp) · [inicio 360](rediseno/capturas/despues-inicio-360.webp) · [cerámico 1280](rediseno/capturas/despues-servicios_tratamiento-ceramico-1280.webp) · [servicios 360](rediseno/capturas/despues-servicios-360.webp) · [empresas 1280](rediseno/capturas/despues-empresas-1280.webp)

Las **120 capturas completas** (las 15 páginas en los 4 anchos) quedaron en esta compu, en `docs/rediseno/capturas-completas/`, fuera de git. Ninguna página tiene desborde horizontal ni errores de consola en ningún ancho.

> En la captura de página completa de escritorio el panel del hero a veces sale vacío. Es un artefacto de la herramienta (redibuja todo antes de que termine de decodificar la foto). Las capturas `-pantalla` muestran cómo se ve de verdad.

## Datos que me faltan

| Dato | Dónde se carga | Mientras tanto |
|---|---|---|
| Link de reseñas de Google | `GOOGLE_REVIEW_URL` en `src/lib/site.ts` (Perfil de Empresa → "Pedir reseñas") | `/resena` lleva al inicio |
| Link del Perfil en Google Maps | `GOOGLE_MAPS_URL` en `src/lib/site.ts` | No va al `sameAs` del schema |
| ID de GA4 (`G-…`) | `NEXT_PUBLIC_GA_ID` en el hPanel + redeploy | No se mide nada |
| ID de Clarity | `NEXT_PUBLIC_CLARITY_ID` en el hPanel + redeploy | No se mide nada |
| Coordenadas exactas | `lat` / `lng` en `src/lib/site.ts` (clic derecho en el pin de Maps) | Hay 4 decimales; Google recomienda 5 o más |

**Para confirmar contra el Perfil de Empresa (tienen que ser idénticos):**
- el nombre, "369 Detail";
- la dirección, "Dr. Horacio Casco 5140, Villa Lugano" con código postal C1439 (antes el sitio decía "Lugano");
- el teléfono, +54 9 11 5474-8668;
- el horario, lunes a sábados de 8:30 a 18 (antes el sitio decía 9:00).

**TikTok:** el link `@369detail` está cargado y se muestra. Si la cuenta no se va a usar, conviene vaciar `tiktok` en `site.ts` y desaparece de todos lados.

## Qué decidí yo y por qué

- **Archivo como tipografía:** es de una fundidora de Buenos Aires y, en su versión extendida, tiene el aire de la gráfica de un taller sin caer en "agencia de Miami". Es un solo archivo de fuente para todo el sitio.
- **Lista de precios en lugar de tarjetas:** es lo que un taller tiene en la pared, se lee rápido en el celular y cada fila es un link grande, fácil de tocar.
- **"Auto, desde $45.000"** y no "Desde $45.000" a secas: en lavado premium la moto sale $25.000, así que "desde" solo sería engañoso. Con un solo precio dice "Precio único" o "El par".
- **Sellado de vidrios y de llantas juntos** en una página: por separado quedaban dos páginas con muy poco contenido. Ópticas tiene página propia porque es algo que se busca.
- **Motor y chasis en páginas separadas:** las dos muestran las fotos de la categoría "Motor y Chasis" de la galería, porque así están etiquetadas.
- **Pre-venta sin foto de portada:** no hay fotos de una pre-venta como tal. Su página muestra trabajos de interior, abrillantado y motor, y lo dice.
- **`/servicios` como índice:** no estaba pedido, pero es la página "madre" de los 10 servicios (sirve para el menú y para Google).
- **Mensaje de empresas:** "Hola! Vengo de la web. Soy de una empresa y quiero info para trabajar con ustedes." Junté tus dos reglas en un solo mensaje.
- **"Cuánto tarda":** como pediste, no se promete. Cada página dice que el tiempo se arma según lo que se pida y se confirma al dar el turno. Solo la pre-venta dice "al día siguiente, nunca en el día".
- **La zona CABA + GBA solo en el schema:** como pediste, no hay sección de barrios ni nada en el menú.
- **Las categorías de la galería quedaron iguales:** las usa la base. Agregar "Pre-venta" u "Ópticas" al panel es un paso aparte.
- **Páginas de servicio estáticas** (se regeneran cada hora y al guardar en el panel): cargan más rápido que el inicio, que consulta la base en cada visita.
- **`next/image` con interruptor:** si en Hostinger el optimizador de fotos fallara, se carga `IMAGENES_SIN_OPTIMIZAR=1` en el hPanel, se redeploya y vuelven las fotos originales.
- **"Domingos cerrado"** en el contacto: lo deduje de "lunes a sábados".
- **Las secciones "Nuestro espacio" y "Estado de la orden"** siguen apagadas como estaban (`src/config/features.ts`).

## Textos que escribí yo y conviene que mires

Los precios, plazos y condiciones son los tuyos, palabra por palabra. Estos detalles los completé con criterio general de taller:

- **Sellado:** "Vidrios: el agua escurre mejor cuando llueve" y "Llantas: la mugre y el polvo de freno se pegan menos".
- **Ópticas:** "Sacamos lo amarillo y lo opaco para que vuelvan a verse claras".
- **Chasis:** "Saca el barro y la mugre acumulada" y "para después de un viaje o de andar por tierra y barro".
- **Motor:** "para ver mejor si hay pérdidas".
- **Interior:** en "Qué incluye" puse "Aspirado y limpieza a fondo de tapizados, alfombras, paneles y tablero".
- **Lavado premium:** "Los rincones que un lavadero no toca".
- **/servicios:** "Mandanos una foto por WhatsApp y te decimos qué le conviene y cuánto sale".
- **Empresas:** "El auto queda listo para la foto y para mostrarlo"; para talleres, "lavado, interior, motor o lo que necesites antes de entregarlos".

## Herramientas (paso 0)

- **Plugins:** se instalaron con el CLI de Claude que trae la extensión de VS Code (los `/plugin` se escriben a mano en la terminal).
  - **chrome-devtools-mcp:** a nivel usuario. Sus estadísticas se apagan con `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS=1` en `~/.claude/settings.json`, el equivalente a `--no-usage-statistics`.
  - **frontend-design:** desde `anthropic-plugin-directory`. El marketplace `claude-plugins-official` no existe en esta versión.
  - **claude-seo:** **solo en este repo** (scope local), porque agrega hooks que corren en cada lectura y edición de archivos. DataForSEO no se conectó.
- **Un plugin recién instalado carga en la sesión siguiente.** Por eso esta noche medí con Lighthouse por línea de comandos y Playwright con el Chrome real, que es el mismo motor que el MCP de Chrome DevTools.
- Ojo: un MCP prendido cobra contexto en todas las sesiones. Para apagar el de Chrome cuando no se use: `claude plugin disable chrome-devtools-mcp@chrome-devtools-plugins`.
- **Skills (`npx skills add`):** quedaron en `.claude/skills/`, fuera de git: web-design-guidelines, copywriting, copy-editing, cro, schema y site-architecture.
  - **Las que usé de verdad:** frontend-design (dirección del diseño), web-design-guidelines (la revisión de accesibilidad y foco) y el SEO local de claude-seo (como checklist).
  - **Instaladas pero sin leer a fondo:** las cinco de marketing.

## Para publicarlo (cuando lo apruebes)

1. Probarlo en local (arriba) y avisarme qué cambiar.
2. Publicar: `git push origin rediseno-2026-12:main`. En Hostinger, el push a `main` deploya solo.
3. **Después del deploy:**
   - fijarse que las variables sigan en el hPanel;
   - abrir `/api/health`;
   - mirar que carguen las fotos de la galería y de los servicios. Si no cargan, `IMAGENES_SIN_OPTIMIZAR=1` y redeploy.
4. Cargar los IDs de GA4 y Clarity en el hPanel y redeployar (las `NEXT_PUBLIC_*` se meten al compilar).
5. En Search Console, volver a enviar el sitemap: ahora tiene 15 páginas.
6. En el universo, actualizar la decisión del 29/11 ("la web queda como está, sin páginas por servicio"), que este rediseño reemplaza.

## Pendientes que no entraron

- **Seguridad:** `npm audit` marca una falla crítica en Next 16.3.6 (GHSA-h694-7cp9-m8p3). Es sobre `'use cache'`, que este sitio no usa, así que no le aplica. Igual conviene subir a Next 16.4.5 o más en un paso aparte, como se hizo con Roble.
- **El LCP del inicio en celular** sigue en ~4 s en la simulación de 4G lento. El próximo paso sería servir la foto del hero en un tamaño menor para celulares con poca densidad de pantalla.
- **Fotos propias para pre-venta, ópticas y sellados**, y sumar esas categorías al panel.
- **Reseñas:** con `GOOGLE_REVIEW_URL` cargado, `/resena` sirve para un QR en el taller o para mandar por WhatsApp después de cada trabajo.
