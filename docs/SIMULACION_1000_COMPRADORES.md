# Simulación de 1.000 Compradores — PVC JC CASTOR

**Fecha:** 30 de diciembre de 2026  
**Muestra:** 1.000 compradores sintéticos distribuidos en 5 cohortes independientes (16 subsegmentos) auditando el código, catálogo real (120 productos, 60/111 fotos "Así se ve instalado", Piso SPC caja 2,0 m², minimapa Google Maps, 4 redes sociales y políticas comerciales vigentes).

---

## 1. Resumen Ejecutivo

- **Sí compraría / cotizaría hoy:** **314 / 1.000 (31,4%)** *(vs. 0% en la auditoría del 23 dic.)*
- **Tal vez (con dudas o fricción):** **393 / 1.000 (39,3%)** *(vs. 50% antes)*
- **No compraría (abandona):** **293 / 1.000 (29,3%)** *(vs. 50% antes)*
- **Confianza promedio:** **6,35 / 10** *(vs. 5,20 / 10 antes)*

## 2. Resultados por Cohorte (N = 1.000)

| Cohorte | Personas | Sí | Tal vez | No | Confianza |
|---|---:|---:|---:|---:|---:|
| Hogares BGA y Área Metropolitana | 320 (32%) | 95 (29,7%) | 138 (43,1%) | 87 (27,2%) | 6,24 / 10 |
| Maestros, Instaladores y Contratistas | 280 (28%) | 115 (41,1%) | 111 (39,6%) | 54 (19,3%) | 6,95 / 10 |
| B2B: Constructoras, Arquitectos y Ferreteros | 180 (18%) | 42 (23,3%) | 67 (37,2%) | 71 (39,4%) | 5,84 / 10 |
| Compradores Regionales (Santander / N.S.) | 120 (12%) | 36 (30,0%) | 37 (30,8%) | 47 (39,2%) | 6,81 / 10 |
| Escépticos, Adultos Mayores y Gama Baja | 100 (10%) | 26 (26,0%) | 40 (40,0%) | 34 (34,0%) | 5,36 / 10 |
| **TOTAL** | **1.000** | **314 (31,4%)** | **393 (39,3%)** | **293 (29,3%)** | **6,35 / 10** |

## 3. Top 10 Bloqueos de Conversión (sobre 1.000 personas)

1. **Transporte 100% a cargo del cliente** sin contactos de acarreo/transportadora ni guía para piezas de 2,44 m / 5,95 m — **414 / 1.000 (41,4%)**
2. **Vacíos técnicos y de empaque en SKUs** (`T01-CAJA`, `T02-CAJA`, `E04-BOLSA` sin precio/unidades; `ZC`/`PT` sin largo; `Pegante SJ` sin rendimiento; LED sin Kelvin/corte; `E01..E03` sin calibre; `SP` sin capa de desgaste) — **357 / 1.000 (35,7%)**
3. **51 de 111 productos aún sin foto «Así se ve instalado»** (0/23 Lamas WPC, 0/21 Rollos 60×3 m, 0/3 Panel PS, `P15` WPC Exterior) — **317 / 1.000 (31,7%)**
4. **Cero reseñas verificadas y cero fotos reales** de la fachada en Calle 32, bodega u obras entregadas en Bucaramanga — **306 / 1.000 (30,6%)**
5. **Sin visibilidad real de inventario/lote** (`Disponible` fijo en todas las variantes) — **263 / 1.000 (26,3%)**
6. **Sin escala orientativa de descuento por volumen** — **251 / 1.000 (25,1%)**
7. **Régimen *"No responsable de IVA"* + falta de NIT, razón social, política de garantías y fichas PDF** — **192 / 1.000 (19,2%)**
8. **Servicio de instalación sin rango orientativo/m², sin cobertura geográfica ni checkbox en cotizador** — **171 / 1.000 (17,1%)**
9. **Armado lento de listas multi-SKU** (sin agregar rápido en catálogo, el drawer se abre en cada ítem) — **128 / 1.000 (12,8%)**
10. **Fricción móvil 3D (`is3DLocked = false`, ~1 MB WebGL en 4G) y tarjetas sin unidad / `$/m²`** — **115 / 1.000 (11,5%)** cada uno

## 4. 3 Bugs Reales Detectados Durante la Simulación

1. `HeroShowroom.tsx`, `AnatomyShowcase.tsx` y `MaterialMarquee.tsx` aún mencionan `Caja 2,233 m² (nuevo 2 m²)` en lugar de `Caja 2,0 m²`.
2. `CustomerForm.tsx` tiene el placeholder `"consulta sobre envío o instalación…"` justo encima de `"Transporte a cargo del cliente"`.
3. `HeroShowroom.tsx` inicia `is3DLocked = false`, capturando el scroll vertical táctil en móvil.

## 5. Próximos Pasos Recomendados

- **Fase A (Quick Wins en código):** corregir los 3 bugs detectados, mostrar unidad y `$/m²` en `ProductCard`, añadir checkbox *"¿Necesitas instalación?"* en el cotizador, botón `Llamar` visible y evitar abrir el drawer en cada ítem agregado.
- **Fase B (Catálogo y confianza):** retomar las 51 fotos instaladas priorizando **Lamas WPC (`WP-01..23`)**, subir 3–5 fotos reales del local/obras + reseñas de Google y completar precios/medidas de accesorios y fijaciones.
