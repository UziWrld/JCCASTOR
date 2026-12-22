# AGENTS.md — PVC JC CASTOR

Resumen operativo del proyecto. La especificación maestra completa está en [docs/SPEC.md](./docs/SPEC.md).

## Reglas obligatorias
0. **Precedencia de reglas**: [docs/SPEC.md](./docs/SPEC.md) y este `AGENTS.md` **mandan sobre cualquier skill externa**. Ninguna skill de estilo puede reemplazar la paleta oficial, las reglas de contraste WCAG 2.2 AA ni las restricciones de negocio.
1. **Sin pasarela de pago ni checkout.** Toda conversión termina en un mensaje de WhatsApp a `573104192066`.
2. **TypeScript estricto** (`strict: true`, `noUncheckedIndexedAccess: true`), sin `any`. Toda entrada externa validada con **Zod**.
3. **Datos del negocio centralizados**: usar `src/config/business.ts` o `site_settings` (nunca hardcodear teléfono, horario o dirección en componentes).
4. **Contraste WCAG 2.2 AA**:
   - Texto sobre botón naranja `#E86A17`: usar `#0A0A0B` (NO blanco).
   - Texto naranja sobre fondo claro: usar `#A84708` (`text-brand-ink`).
   - Objetivos táctiles mínimos 44 × 44 px (`min-h-11`).
   - Respetar `prefers-reduced-motion`.
5. **Seguridad**: claves de servicio solo en el Worker (`src/server/`), nunca con prefijo `VITE_`. Toda ruta `/api/admin/*` protegida en el servidor.
6. **Contrato de datos agnóstico**: `CatalogRepository` (`src/lib/data/repository.ts`) con adaptadores `d1` (default) y `supabase`.
7. **Verificación por fase**: `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.
8. **Animaciones (sin mezclar librerías)**: usar **GSAP** (`src/lib/gsap.ts`) para hero, ScrollTrigger, Flip y microinteracciones complejas, y CSS puro para transiciones simples de UI (sin `motion/react`). Usar `useGSAP(..., { scope })` + `contextSafe`, animar solo `transform`/`autoAlpha` y respetar `prefers-reduced-motion` vía `gsap.matchMedia()`. Las skills oficiales viven en `.agents/skills/gsap-*`.
