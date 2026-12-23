---
name: persona-buyer-sim
description: "Simulates N diverse, realistic synthetic buyer personas evaluating a web app, catalog, or landing page to measure purchase/quote intent (Sí / Tal vez / No), trust score (1–10), exact friction points, objections, and prioritized conversion improvements. Use whenever the user asks to simulate users, test whether people would buy/quote, run synthetic user testing, or evaluate conversion from multiple customer perspectives."
---

# Persona Buyer Simulator (`persona-buyer-sim`)

Simulate **N independent, realistic buyers** walking through the real product (source code, real prices, real copy, real conversion flow — e.g. WhatsApp quote, checkout, or lead form) and synthesize honest purchase/quote verdicts and prioritized conversion fixes.

## Core Principles

1. **Anti-sycophancy first.** Real shoppers are skeptical, rushed, price-sensitive, and distracted on mobile. Never make all personas say "Sí compraría". Include tough skeptics, budget-constrained shoppers, hurried pros, and non-technical first-timers.
2. **Ground every reaction in real evidence.** Every persona must cite actual pages, labels, prices, SKUs, missing information, or UI controls observed in the project — never generic marketing platitudes.
3. **Isolate persona evaluations when subagents are available.** Split the N personas into independent parallel subagent panels (e.g., 2–5 personas per subagent, or 1 per subagent for small N) so personas don't anchor on each other's opinions.
4. **Match the real market.** Tailor demographics, devices (Android mid-range on 4G vs desktop), language, buying habits, and local trust signals (e.g., physical address, WhatsApp response expectations, payment/delivery clarity, wholesale pricing transparency) to the business's actual region and category.

## Workflow

### Step 1: Extract Ground Truth
Inspect the live product context before designing personas:
- Business identity, location, hours, conversion channel (e.g. WhatsApp quote vs checkout)
- Real catalog items, prices, variants, missing fields (e.g. missing wholesale prices, missing delivery/installation info, missing real job-site photos, stock ambiguity)
- Primary conversion flow from Home → Catalog → Product Detail → Cart/Quote Drawer → WhatsApp/Checkout

### Step 2: Build a Balanced Cohort of N Personas
Default `N = 10` if the user doesn't specify a number. Distribute across realistic customer segments:
- **~40% End Consumers / Homeowners** (first-time buyer, budget-conscious remodeler, impatient mobile shopper, skeptical buyer needing proof/reviews/installation guidance)
- **~30% Trades / Installers / Maestros de obra** (wants fast SKU lookup, exact measurements, bulk pricing, stock availability, zero fluff)
- **~20% B2B / Procurement / Architects / Constructoras** (wants downloadable/PDF quote, clear wholesale tiers, technical specs, NIT/facturación electrónica, delivery lead times)
- **~10% Edge / Skeptic / Low-tech / Accessibility** (older user, low-end phone, confused by jargon like WPC/SPC/PS/UV)

Each persona MUST have:
- Name, age, city/neighborhood, role, device (e.g., Samsung Galaxy A54 on 4G, desktop Chrome), budget & urgency
- Primary task they attempt on the site

### Step 3: Evaluate Each Persona Independently
For each persona, record:
1. **Veredicto:** `Sí compraría / cotizaría` | `Tal vez (con dudas)` | `No compraría`
2. **Confianza (1–10):** numerical score
3. **Qué la enganchó:** specific element that worked
4. **Principal fricción / objeción real:** exact point where doubt or drop-off happens
5. **Qué le faltó para cerrar hoy:** single concrete change that would convert them

### Step 4: Synthesize Report + Actionable Conversion Roadmap
Present:
1. **Resumen cuantitativo:** % Sí / % Tal vez / % No, promedio de confianza (X/10), y tasa de conversión por segmento.
2. **Tabla de los N compradores simulados:** Persona · Perfil/Dispositivo · Veredicto · Confianza · Objeción principal.
3. **Top 5 bloqueos de conversión (ordenados por impacto en ventas):** cuántas de las N personas mencionaron cada bloqueo (ej. `7/10 personas`).
4. **Plan de mejoras priorizado (Quick Wins vs Alto Impacto):** cambios concretos en UI, copy, confianza y flujo para subir la tasa de conversión.
