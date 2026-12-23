# Auditoría de Experiencia y Simulación de 10 Compradores — PVC JC CASTOR

**Fecha:** 23 de diciembre de 2026  
**Alcance:** Home, Catálogo, Ficha de producto, Cotizador WhatsApp, Contacto, accesibilidad WCAG 2.2 AA, rendimiento WebGL/GSAP y simulación de 10 compradores reales en Colombia.

> **Resumen ejecutivo (diagnóstico previo a las correcciones aplicadas):**
> - **Crítica UX / Heurísticas de Nielsen (Evaluación A — `impeccable critique`):** **17 / 40** · Carga cognitiva: **Alta (6/8 fallos)**.
> - **Auditoría Técnica, WCAG 2.2 AA y Rendimiento (Evaluación B — `impeccable audit`):** **10 / 20** (1 hallazgo P0, 14 P1, 9 P2, 2 P3).
> - **Simulación de 10 compradores reales (`persona-buyer-sim`):** **0 / 10 (0%) Sí compraría sin fricción · 5 / 10 (50%) Tal vez · 5 / 10 (50%) No compraría · Confianza promedio: 5,2 / 10**.
> - **Decisión de negocio ya aplicada:** Se eliminó la modalidad *"Al detal / Por mayor"* de toda la tienda pública para operar con **precio estándar único** (elimina de raíz la objeción #1 de los compradores simulados).

---

## 1. Anatomía del Espacio — Cambio de 3D a Fotografía Arquitectónica

Se eliminó `src/components/home/AnatomyShowcase3D.tsx` y se reescribió [`src/components/home/AnatomyShowcase.tsx`](../src/components/home/AnatomyShowcase.tsx) para mostrar **4 fotografías arquitectónicas** (*Techos en PVC*, *Iluminación LED*, *Paredes y Láminas WPC/UV*, *Pisos SPC*) con:
- Cambio fluido con crossfade GSAP al hacer clic en los chips superiores o en cualquiera de las 4 tarjetas (sin secuestrar el scroll en escritorio ni en celular).
- Enlace directo a la categoría correspondiente y formato visible por sistema constructivo.
- Semántica HTML5 válida (se corrigió el botón que envolvía `<h3>`/`<ul>` usando enlace estirado accesible) y objetivos táctiles `min-h-11` (44 px).

---

## 2. Evaluación A — Crítica de Experiencia (`impeccable critique`)

**Puntaje Heurísticas de Nielsen: 17 / 40**

| Heurística | Puntaje | Hallazgo principal |
|---|---:|---|
| H1. Visibilidad del estado del sistema | 2 / 4 | Al mezclar un SKU sin precio (`T01-CAJA`) el total se borraba a *"A confirmar"*; en modo *Por mayor* todos los precios eran iguales al detal sin explicación. |
| H2. Correspondencia con el mundo real | 2 / 4 | Jerga técnica sin traducir (WPC, PS, UV, SPC, PVC espumado) y copy *"carrito"* en un sitio sin pasarela de pago. |
| H3. Control y libertad del usuario | 2 / 4 | El 3D del Hero secuestraba el scroll vertical en celular y devolvía la cámara al soltar el arrastre; *"Limpiar todo"* no funcionaba en `/categoria/:slug`. |
| H4. Consistencia y estándares | 2 / 4 | Nomenclatura mixta (*"lista"*, *"cotización"*, *"carrito"*) y fotos reutilizadas entre productos distintos (`Rollos 60×3`, `WPC Exterior`). |
| H5. Prevención de errores | 1 / 4 | **P0 crítico:** navegar de un producto a otro retenía la variante y cantidad del producto anterior; en `SP01` convivían *"2,233 m²"* y *"nuevo 2 mt"* sin aclarar. |
| H6. Reconocimiento antes que recuerdo | 2 / 4 | Las variantes solo decían *"Vetas / Tonos surtidos"* sin muestras visuales reales ni ficha de espesor/unidades por caja en la tabla técnica. |
| H7. Flexibilidad y eficiencia | 1 / 4 | Búsqueda por código exacto (`LA`, `T01`) enterrada; sin botón rápido para imprimir/guardar PDF de la cotización B2B; sin paginación visible. |
| H8. Estética y diseño minimalista | 2 / 4 | Dos bloques 3D competían en Home (resuelto dejando solo el Hero 3D) y faltaba información operativa real (pagos, fletes, instalación). |
| H9. Recuperación de errores | 2 / 4 | En la calculadora de desperdicio, valores inválidos no mostraban mensaje claro; input numérico de cantidad impedía borrar y escribir libremente. |
| H10. Ayuda y documentación | 1 / 4 | Faltaban guías de rendimiento (`Pegante SJ`, `Cinta P09`, temperatura Kelvin LED), política de facturación/IVA y enlace telefónico `tel:` directo. |

---

## 3. Evaluación B — Auditoría Técnica, WCAG 2.2 AA y Rendimiento

**Puntaje técnico: 10 / 20** (Accesibilidad 2/4 · Rendimiento 2/4 · Tokens/Contraste 2/4 · Responsive/Táctil 2/4 · Integridad 2/4).

> *Nota metodológica:* El binario CLI externo `impeccable detect` no pudo descargarse por bloqueo de revocación de certificado offline (`curl exit 35: CRYPT_E_REVOCATION_OFFLINE`). La Evaluación B se ejecutó mediante inspección directa de código, validación de ratios de contraste WCAG 2.2 AA y auditoría de accesibilidad/rendimiento archivo por archivo.

Principales hallazgos técnicos detectados:
1. **P0 — Estado obsoleto al cambiar entre productos** en [`src/pages/ProductDetail.tsx`](../src/pages/ProductDetail.tsx) (`selectedVariantId`, `qty`, `calcMeta` no se reiniciaban).
2. **P0 — Pérdida de total estimado** en [`src/features/quote/selectors.ts`](../src/features/quote/selectors.ts) y [`src/lib/quote/whatsapp.ts`](../src/lib/quote/whatsapp.ts) cuando un ítem no tenía precio.
3. **P1 — Contraste WCAG AA fallido** en 4 superficies: `text-ochre-500` (3,05:1) y `text-brand-500` (2,80:1) sobre `bg-slate-brand` en [`src/pages/Home.tsx`](../src/pages/Home.tsx), `text-success` (3,73:1) en [`src/components/layout/StoreStatusBadge.tsx`](../src/components/layout/StoreStatusBadge.tsx), y `text-warning` en [`src/components/quote/QuoteLineItem.tsx`](../src/components/quote/QuoteLineItem.tsx).
4. **P1 — WCAG 2.2.2 (Pausar movimiento):** [`src/components/home/MaterialMarquee.tsx`](../src/components/home/MaterialMarquee.tsx) no tenía control visible de pausa/reanudar.
5. **P1 — Rendimiento WebGL y CSS:** `HeroShowroom3D` mantenía `frameloop="always"` fuera de pantalla y `will-change` permanente en decenas de tarjetas y galerías.
6. **P1 — Objetivos táctiles menores a 44 px (`min-h-11`):** presets 3D, filtros, pestañas de galería, calculadora, eliminar ítem y enlaces del footer.
7. **P1 — Rutas 404 a `.svg` eliminados:** en `QuoteLineItem.tsx`, `admin/Products.tsx`, `admin/Categories.tsx` e `ImageUploader.tsx`.

---

## 4. Simulación de 10 Compradores Reales (`persona-buyer-sim`)

Metodología guardada en [`.agents/skills/persona-buyer-sim/SKILL.md`](../.agents/skills/persona-buyer-sim/SKILL.md). Se ejecutaron **2 paneles independientes de 5 personas** (5 clientes hogar + 5 profesionales/B2B de Bucaramanga, área metropolitana y Santander).

### Resultados consolidados (10 personas)
- **Sí compraría / cotizaría sin dudas:** **0 / 10 (0%)**
- **Tal vez (con dudas o fricción):** **5 / 10 (50%)**
- **No compraría / abandonaría:** **5 / 10 (50%)**
- **Confianza promedio:** **5,2 / 10**

| # | Persona (Perfil y contexto) | Veredicto | Confianza | Principal razón de fricción / abandono |
|---|---|---|---:|---|
| 1 | **Carolina Méndez** (34, Cabecera, iPhone 13, presupuesto COP 1,8M baño + muro TV) | **Tal vez** | 6 / 10 | Solo dice *"Vetas / Tonos surtidos"* sin ver colores reales; jerga WPC/PS/UV sin explicar; no sabe si instalan o llevan a domicilio. |
| 2 | **Don Hernando Rojas** (58, Floridablanca, Android 4G, techo 24 m²) | **No** | 4 / 10 | Quiere kit completo (láminas + perfiles + tornillería); `T01-CAJA` sin precio le borró el total; sin fotos reales del local ni flete para láminas de 5,95 m. |
| 3 | **Valentina Suárez** (27, Piedecuesta, celular en bus, COP 450K rollos) | **Tal vez** | 5 / 10 | `Rollos Decorativos 60×3` recicla foto de pared WPC; no aclara si `RW01` es autoadhesivo ni costo de envío a Piedecuesta. |
| 4 | **Andrés Felipe Gómez** (41, Lagos del Cacique, Desktop, 45 m² SPC vs Homecenter) | **No** | 5 / 10 | Contradicción en `SP01` (*2,233 m²* vs *nuevo 2 mt* = COP 268.000 de diferencia); faltan espesor, capa de uso, garantía y medios de pago; *Por mayor* vacío. |
| 5 | **Sra. Luz Marina Díaz** (64, Girón, Android letra grande, techo blanco cocina) | **Tal vez** | 6 / 10 | Abrumada por jerga técnica y 3D; no veía explícitamente variante *"Blanco"*; faltaba enlace `tel:` para llamar y texto *"WhatsApp"* en el botón móvil. |
| 6 | **Maestro Luis Carlos "Lucho" Torres** (47, instalador en obra, Android) | **Tal vez** | 6 / 10 | Activa *Por mayor* y ve el mismo precio de detal; `T01-CAJA` sin precio ni cantidad por caja; búsqueda de códigos cortos (`LA`) era lenta. |
| 7 | **Arq. Sofía Castellanos** (31, estudio interiorismo, MacBook) | **No** | 5 / 10 | Sin muestrario fotográfico de acabados, foto equivocada de techo en `WPC Exterior (P15)`, sin fichas técnicas PDF ni fotos de obras reales. |
| 8 | **Ing. Mauricio Paredes** (39, compras constructora 12 aptos, Desktop) | **No** | 4 / 10 | Sin cotización formal imprimible/PDF, cero información de NIT/IVA/facturación electrónica; ambigüedad en `SP01`. |
| 9 | **Camila Herrera** (29, peluquería Sotomayor, celular) | **Tal vez** | 7 / 10 | No sabe cuántos paneles rinde `Pegante SJ`, cuántos metros trae `Cinta Dorada P09` ni si el LED es luz cálida o fría; sin info de medios de pago. |
| 10 | **Jairo Serrano** (36, ferretero en Barrancabermeja, celular) | **No** | 4 / 10 | Modo *Por mayor* idéntico al detal en los 43 SKUs y cero información de despachos por transportadora fuera de Bucaramanga. |

### Top 5 objeciones transversales
1. **Promesa rota de precio *Por mayor*** (6/10 personas) — **RESUELTO:** se retiró la modalidad mayorista de la tienda pública para manejar exclusivamente **precio estándar**.
2. **Incertidumbre operativa y logística** (8/10 personas): la página aún no detalla medios de pago (Nequi, Bancolombia, datáfono), domicilios/transportadoras ni instaladores recomendados.
3. **Falta de fotos reales de acabados y tienda física** (7/10 personas): *"Vetas / Tonos surtidos"* sin galería de colores reales y fotos recicladas en `Rollos 60×3` y `WPC Exterior`.
4. **Vacíos técnicos en SKUs clave** (6/10 personas): contradicción `2,233 m²` vs `nuevo 2 mt` en `SP01`, precios vacíos en `T01-CAJA`/`T02-CAJA`/`E04-BOLSA`, y falta de rendimiento/largo/Kelvin en `Pegante SJ`, `Cinta P09` y LEDs.
5. **Fricción técnica en cotizador y móvil** (5/10 personas) — **RESUELTO:** total conservado con ítems *"A consultar"*, 3D sin secuestro de scroll en celular, botón Imprimir/PDF y búsqueda exacta por SKU.

---

## 5. Mejoras Ya Implementadas en el Código

- **Precio estándar único (sin modalidad *Por mayor* en tienda pública):** retirado el selector *Al detal / Por mayor* de Home, Catálogo, Ficha de producto y Cotizador, limpiado el copy comercial/SEO y eliminado el renglón `Modalidad:` del mensaje de WhatsApp.
- **Anatomía con fotografías reales:** [`src/components/home/AnatomyShowcase.tsx`](../src/components/home/AnatomyShowcase.tsx) muestra imágenes arquitectónicas limpias y se eliminó el segundo canvas 3D.
- **Hero 3D corregido en móvil y escritorio:** [`src/components/home/HeroShowroom3D.tsx`](../src/components/home/HeroShowroom3D.tsx) y [`src/components/home/HeroShowroom.tsx`](../src/components/home/HeroShowroom.tsx) conservan la rotación del usuario, pausan WebGL fuera de pantalla (`frameloop="never"`) y dejan libre el scroll vertical táctil con botón *"Activar giro 3D"*.
- **Cotizador y WhatsApp sin pérdida de totales:** [`src/features/quote/selectors.ts`](../src/features/quote/selectors.ts), [`src/components/quote/QuoteSummary.tsx`](../src/components/quote/QuoteSummary.tsx), [`src/components/quote/QuoteDrawer.tsx`](../src/components/quote/QuoteDrawer.tsx) y [`src/lib/quote/whatsapp.ts`](../src/lib/quote/whatsapp.ts) muestran `COP X + N ítems por confirmar`, persisten notas, reemplazan *"carrito"* por *"lista"* e incluyen botón **"Imprimir / Guardar PDF"**.
- **Ficha de producto y calculadora corregidas:** [`src/pages/ProductDetail.tsx`](../src/pages/ProductDetail.tsx) reinicia estado al cambiar de `/producto/:slug`, corrige complementos sugeridos, permite editar cantidad libremente, muestra *"WhatsApp"* en la barra fija móvil e inyecta medidas/espesor/unidades por caja en [`src/components/catalog/SpecsTable.tsx`](../src/components/catalog/SpecsTable.tsx). [`src/components/quote/WasteCalculator.tsx`](../src/components/quote/WasteCalculator.tsx) añade etiquetas prácticas (`5% recto`, `10% estándar`, `15% cortes`) y alerta accesible en áreas inválidas.
- **Catálogo y búsqueda de SKUs mejorados:** [`src/server/adapters/d1.ts`](../src/server/adapters/d1.ts) prioriza coincidencias exactas por SKU (`LA`, `T01`, `SP01`), [`src/pages/Catalog.tsx`](../src/pages/Catalog.tsx) agrega paginación accesible, `<label>` de búsqueda y contador real de filtros activos, y [`src/features/catalog/useCatalogFilters.ts`](../src/features/catalog/useCatalogFilters.ts) repara *"Limpiar todo"* desde `/categoria/:slug`.
- **WCAG 2.2 AA y accesibilidad:** contraste corregido en `globals.css`, `Home.tsx`, `StoreStatusBadge.tsx` y `QuoteLineItem.tsx`; botón de pausa/reanudar en `MaterialMarquee.tsx`; enlace directo `tel:+573104192066` en `Footer.tsx` y `Contact.tsx`; eliminación del enlace público `/admin` del pie de página; objetivos táctiles `min-h-11` en `Gallery.tsx`, `Filters.tsx` y controles clave; y cero fallbacks 404 `.svg`.

---

## 6. Pendientes de Negocio para la Próxima Iteración

Para subir la conversión real de los clientes que hoy quedan en *Tal vez* o *No*:

1. **Precios por caja / bolsa faltantes:** valor real y unidades por empaque de `T01-CAJA`, `T02-CAJA` y `E04-BOLSA`.
2. **Aclaración de `SP01` (Piso SPC):** confirmar si hoy se despacha caja de `2,233 m²` o el nuevo formato de `2,0 m²`, más espesor (mm) y capa de uso.
3. **Políticas comerciales visibles en la web:**
   - Medios de pago aceptados (Nequi, Bancolombia, efectivo, datáfono/tarjeta).
   - Facturación electrónica / si los precios ya incluyen IVA.
   - Cobertura de domicilios en Bucaramanga/área metropolitana y envíos por transportadora a otros municipios (ej. Barrancabermeja, San Gil, Cúcuta) para formatos largos (2,44 m / 5,95 m).
   - Si ofrecen instalación o tienen red de instaladores recomendados.
4. **Fotos reales clave:** catálogo visual de tonos/vetas reales (mínimo los más vendidos), foto correcta para `WPC Exterior (P15)` y `Rollos Decorativos 60×3`, y 1–2 fotos reales del punto de venta / obras terminadas.
5. **Especificaciones faltantes en accesorios/LED:** rendimiento aproximado de `Pegante SJ`, largo de `Cinta Dorada P09` y temperatura de color (cálida/neutra/fría) en luminarias LED.
