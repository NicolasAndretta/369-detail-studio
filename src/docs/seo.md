# 369 Detail — SEO Strategy

## Estado real — rediseño dic 2026 (manda sobre lo de abajo)

- **Páginas indexables:** `/`, `/servicios`, las 10 `/servicios/<slug>`, `/galeria`, `/empresas`, `/privacidad`. Todas salen en `src/app/sitemap.ts`. `/resena` es una redirección (noindex, fuera del sitemap).
- **Metadata única por página** (title + description + canonical + OG). Los textos de cada servicio salen de `metaDescripcion` en `src/data/servicios.ts`.
- **Schema (src/lib/schema.ts):** `AutoWash` con nombre, dirección, teléfono, horario lunes a sábados 08:30–18:00, coordenadas, `areaServed` CABA y Gran Buenos Aires, `priceRange` y `sameAs` (Instagram, TikTok y `GOOGLE_MAPS_URL` cuando se cargue). `Service` con `AggregateOffer` en ARS en cada página de servicio. `BreadcrumbList` en las internas.
- **NAP:** nombre, dirección y teléfono salen de `BUSINESS` (`src/lib/site.ts`) y tienen que ser idénticos a los del Perfil de Empresa de Google.
- **Zona:** CABA y GBA van **solo** al schema. No hay páginas por barrio ni sección visible de barrios (decisión de Nico, 18/12/2026).
- **Nunca** marcar reseñas propias con schema (`aggregateRating`/`review`).
- Links internos: lista del inicio → servicios, "Se suele sumar con" entre servicios, footer con los 10 servicios, galería → servicio de cada trabajo.

---

## SEO Philosophy

The SEO strategy for 369 Detail must prioritize:

- local visibility
- premium brand positioning
- fast loading performance
- mobile-first indexing
- conversion-oriented traffic

The website should rank for users searching for premium automotive detailing services in:

- Lugano
- Mataderos
- CABA
- surrounding zones

The site must feel premium both to users and search engines.

---

# Primary SEO Goals

## Main Objectives

The website should:

- generate WhatsApp inquiries
- rank locally for detailing searches
- build authority in automotive aesthetics
- improve trust through branding

---

# SEO Positioning

## Target Keywords

Focus on premium intent keywords.

Examples:

- detailing premium en Lugano
- detailing vehicular CABA
- tratamiento cerámico autos
- pulido vehicular premium
- detailing automotor Buenos Aires
- lavado premium autos
- restauración estética vehicular
- paint correction Argentina
- ceramic coating Buenos Aires

---

# Metadata Standards

## Page Titles

Every page must have:

- unique title
- clear service intent
- local relevance
- premium positioning

Examples:

```html
369 Detail | Premium Automotive Detailing en Lugano
```

```html
Tratamiento Cerámico Premium | 369 Detail
```

---

## Meta Descriptions

Descriptions must:

- sound premium
- encourage clicks
- include location
- remain concise

Example:

```txt
Premium automotive detailing studio in Lugano. Ceramic coatings, paint correction and cinematic vehicle care.
```

Avoid:

- keyword stuffing
- robotic SEO language
- excessive emojis

---

# Heading Structure

## Semantic Hierarchy

Every page must follow proper heading structure.

Rules:

- only one `<h1>` per page
- sections use `<h2>`
- sub-sections use `<h3>`
- never skip heading levels

---

# Local SEO Strategy

## Geographic Positioning

The website must reinforce local relevance naturally.

Mention:

- Lugano
- Mataderos
- Buenos Aires
- CABA

Do not overuse keywords unnaturally.

---

# Performance SEO

## Core Web Vitals Priority

The site must optimize:

- Largest Contentful Paint (LCP)
- Interaction to Next Paint (INP)
- Cumulative Layout Shift (CLS)

---

## Performance Rules

### Images

All images must:

- use WebP or AVIF
- include width and height
- support lazy loading
- remain optimized

Avoid:

- oversized JPEG files
- uncompressed assets
- layout shifts

---

### Fonts

Use optimized font loading.

Prefer:

- variable fonts
- `next/font`
- minimal font families

Avoid:

- excessive font weights
- unnecessary font requests

---

# Mobile SEO

## Mobile-First Requirements

The website must feel exceptional on mobile devices.

Priorities:

- large tap targets
- readable typography
- fast interaction
- smooth scrolling
- optimized spacing

The mobile version is the primary experience.

---

# Structured Data

## JSON-LD Strategy

Future implementation should support:

- LocalBusiness schema
- Organization schema
- Service schema
- FAQ schema

Potential properties:

- business name
- location
- social links
- opening hours
- services

---

# URL Structure

## Clean URLs

URLs must remain:

- short
- descriptive
- lowercase
- readable

Examples:

```txt
/services
/gallery
/contact
```

Avoid:

```txt
/page?id=14
```

---

# Image SEO

## Naming Conventions

Images should use descriptive names.

Correct:

```txt
ceramic-coating-bmw.webp
before-after-detailing-audi.webp
```

Avoid:

```txt
IMG_9382.jpg
```

---

## Alt Text Standards

All meaningful images must include descriptive alt text.

Example:

```html
alt="Black BMW after premium ceramic coating treatment"
```

Decorative images may use:

```html
alt=""
```

---

# Technical SEO Standards

## Indexing

The project should support:

- sitemap generation
- robots.txt
- metadata API
- Open Graph tags
- Twitter cards

---

# Open Graph Strategy

Social sharing previews should feel cinematic and premium.

Preview images should feature:

- dramatic lighting
- polished vehicles
- premium typography
- dark cinematic grading

---

# Content Philosophy

SEO content must remain:

- concise
- premium
- human
- visually clean

Avoid:

- long corporate paragraphs
- SEO spam blocks
- low-quality filler text

The site should feel crafted, not optimized artificially.

---

# Future Scalability

The architecture must support future SEO expansion:

- blog articles
- detailing guides
- service pages
- local landing pages
- ecommerce indexing
- customer testimonials
- before/after case studies

---

# SEO Success Criteria

The website succeeds if users instantly understand:

- this is premium
- this is trustworthy
- this is professional
- this is worth contacting

The SEO should attract traffic.

The design should convert it.
