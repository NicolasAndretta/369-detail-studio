# 369 Detail — Conversion Strategy

## Estado real — rediseño dic 2026 (manda sobre lo de abajo)

- **Los precios ahora se muestran** (decisión de Nico, dic 2026): "desde" (precio de auto) en la lista y tabla por vehículo en cada página, siempre con "Precio orientativo: el final se confirma viendo el vehículo" y "Se cobra por trabajo, no por la gama del auto". Lo de "avoid prominently displaying prices" de abajo quedó viejo.
- **WhatsApp:** todos los botones pasan por `WhatsAppLink` (`src/components/ui/whatsapp-link.tsx`). El mensaje arranca con "Hola! Vengo de la web" + el servicio, para distinguir en el chat lo que llega desde el sitio. Empresas: "Hola! Vengo de la web. Soy de una empresa y quiero info para trabajar con ustedes."
- **Medición:** cada clic a WhatsApp es el evento `whatsapp_click` (servicio + ubicación) en GA4 y Clarity, solo si la persona aceptó el aviso.
- **No se promete cuánto tarda un trabajo** (se combinan servicios y se cotiza). Única excepción: la pre-venta se entrega al día siguiente, nunca en el día.
- Orden del inicio: hero → servicios y precios → trabajos → reels (si hay) → banda de empresas → contacto.

---

## Conversion Philosophy

The objective of the website is not only to look visually impressive.

Its primary purpose is to transform visitors into real WhatsApp inquiries while maintaining a premium brand perception.

The experience should never feel:

- desperate
- pushy
- cheap
- sales-heavy
- aggressive marketing oriented

Instead, conversion should happen through:

- visual trust
- emotional impact
- premium presentation
- cinematic storytelling
- perceived expertise
- exclusivity

The visitor should naturally feel:
"I want these people working on my vehicle."

---

# Primary Conversion Goal

Main conversion action:

- WhatsApp contact initiation

The website must guide users toward WhatsApp organically and repeatedly without overwhelming them.

WhatsApp should feel:

- immediate
- personal
- premium
- frictionless

---

# CTA Philosophy

Calls-to-action should feel:

- confident
- premium
- intentional
- aspirational

Avoid:

- spammy CTA wording
- overly promotional language
- exaggerated urgency
- fake scarcity

Preferred CTA examples:

- "Transformá tu vehículo"
- "Solicitar turno"
- "Ver resultados"
- "Hablar por WhatsApp"
- "Reservá tu lugar"

---

# Psychological Conversion Strategy

The website should increase perceived value before discussing pricing.

The user should emotionally conclude:

- the service is premium
- the work is specialized
- attention to detail is obsessive
- the result justifies the price

The goal is to attract:

- quality-oriented clients
- enthusiasts
- premium customers
- repeat clients
- referral clients

Avoid attracting:

- bargain hunters
- low-price-only customers
- users seeking cheap quick washes

---

# Hero Section Strategy

The hero section is the most important conversion area.

It must immediately communicate:

- premium quality
- cinematic atmosphere
- professionalism
- transformation
- exclusivity

The hero should create:

- emotional impact
- curiosity
- trust
- aspiration

The first screen should contain:

- strong cinematic headline
- premium supporting text
- clear CTA
- immersive imagery or motion
- subtle trust signals

---

# Section Flow Strategy

The landing page should follow an emotional progression.

Recommended structure:

1. Hero impact
2. Premium service presentation
3. Visual transformations
4. Why choose us
5. Social proof
6. Workshop philosophy
7. Contact / CTA
8. Final conversion block

Each section should increase:

- trust
- emotional investment
- perceived quality

---

# Trust Building Strategy

Trust should be built visually before verbally.

Key trust signals:

- premium photography
- clean layouts
- smooth animations
- refined typography
- before/after results
- real workshop atmosphere
- authentic branding
- consistent visual language

Avoid:

- excessive paragraphs
- cluttered layouts
- generic stock imagery
- overexplaining services

The website should feel:

- controlled
- deliberate
- professional

---

# WhatsApp Integration Strategy

WhatsApp integration should feel seamless.

Recommended placements:

- hero CTA
- floating mobile CTA
- navbar CTA
- contact section
- final conversion section

WhatsApp buttons should:

- stand out subtly
- remain elegant
- use premium hover states
- feel integrated into the design

Avoid oversized bright-green default WhatsApp buttons.

---

# Mobile Conversion Strategy

Most users will likely discover the business from:

- Instagram
- TikTok
- WhatsApp sharing
- local recommendations

Therefore mobile experience is critical.

The mobile version must prioritize:

- speed
- readability
- CTA visibility
- smooth scrolling
- premium feeling

The experience should feel native and fluid.

---

# Social Media Integration Strategy

Instagram and TikTok are essential trust-building tools.

The website should support:

- social proof
- lifestyle branding
- transformation showcases
- visual credibility

Social integrations should feel:

- premium
- minimal
- visually cohesive

Avoid:

- cluttered embeds
- distracting widgets
- noisy social layouts

---

# Before / After Strategy

Transformation imagery is one of the strongest conversion tools.

Before/after sections should emphasize:

- gloss
- reflections
- paint depth
- cleanliness
- dramatic contrast
- visual satisfaction

The user should instantly perceive:

- transformation quality
- attention to detail
- craftsmanship

---

# Pricing Visibility Strategy

~~Initial versions of the website should avoid prominently displaying prices.~~ (Superado en dic 2026: los precios se muestran. Ver el bloque de arriba.)

The focus should remain on:

- quality perception
- transformation
- professionalism
- premium experience

Pricing discussions can happen naturally inside WhatsApp conversations.

The website should first establish:

- trust
- desire
- perceived value

---

# Visual Hierarchy Strategy

The interface should guide the user's attention intentionally.

High-priority visual elements:

1. Headline
2. Vehicle imagery
3. CTA buttons
4. Transformation results
5. Trust indicators

Avoid:

- overwhelming layouts
- too many competing focal points
- excessive animations
- visual chaos

---

# Scroll Behavior Strategy

Scrolling should feel cinematic and immersive.

The experience should encourage exploration naturally.

Preferred:

- smooth section transitions
- staggered reveals
- subtle motion
- layered depth
- atmospheric composition

Avoid:

- abrupt transitions
- overloaded animations
- constant motion everywhere

---

# Premium Perception Strategy

Every design decision should reinforce perceived value.

The user should subconsciously associate the brand with:

- precision
- professionalism
- luxury
- exclusivity
- obsessive care

The website should feel significantly more premium than:

- generic detailing shops
- local car wash businesses
- template-based automotive websites

---

# Long-Term Brand Strategy

The website should evolve into a premium digital presence for the brand.

Future expansion may include:

- ecommerce
- memberships
- ceramic coating packages
- premium subscriptions
- online reservations
- customer dashboards
- maintenance tracking
- content marketing
- cinematic social campaigns

The initial landing page should already establish this premium foundation.

---

# Final UX Objective

The visitor should leave the website with this exact feeling:

"This place takes automotive care seriously."

And immediately after:

"I want to contact them."
