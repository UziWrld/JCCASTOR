# Progreso de Imágenes Generadas — "Así se ve instalado"

> **Archivo de control automático** generado por `scripts/generate-catalog-seeds.mjs`.
> Cada vez que generes y guardes nuevas imágenes `*-instalado.jpg` en `public/images/referencias/`, ejecuta:
> ```powershell
> node scripts/generate-catalog-seeds.mjs
> npx.cmd wrangler d1 execute pvc-jc-castor --local --command "DELETE FROM product_images; DELETE FROM product_variants; DELETE FROM products; DELETE FROM categories;"
> npx.cmd wrangler d1 execute pvc-jc-castor --local --file "migrations/d1/0002_seed.sql"
> ```
> El script detecta automáticamente qué archivos ya existen en disco, activa la pestaña **"Foto catálogo | Así se ve instalado"** en esos productos y actualiza esta lista.

## Resumen general: **34 / 111 listas** (77 pendientes)

### Próxima tanda recomendada para retomar (cuando se renueve la cuota de imágenes)
- [ ] **PT-05** (`SP03-PT05`) — Perfil Transición Ref. PT-05 · Gris Arena Suave  
  - Base real: `public/images/catalogo/perfiles-transicion/pt-05.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/pisos/pt-05-instalado.jpg`
- [ ] **PT-06** (`SP03-PT06`) — Perfil Transición Ref. PT-06 · Roble Natural Claro  
  - Base real: `public/images/catalogo/perfiles-transicion/pt-06.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/pisos/pt-06-instalado.jpg`
- [ ] **UV-01** (`P02-UV01`) — Lámina UV Ref. UV-01 · Mármol Blanco Veta Dorada Suave  
  - Base real: `public/images/catalogo/laminas-uv/uv-01.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-01-instalado.jpg`
- [ ] **UV-02** (`P02-UV02`) — Lámina UV Ref. UV-02 · Mármol Blanco Turquesa y Oro  
  - Base real: `public/images/catalogo/laminas-uv/uv-02.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-02-instalado.jpg`
- [ ] **UV-03** (`P02-UV03`) — Lámina UV Ref. UV-03 · Mármol Blanco Veta Gris Clásico  
  - Base real: `public/images/catalogo/laminas-uv/uv-03.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-03-instalado.jpg`
- [ ] **UV-04** (`P02-UV04`) — Lámina UV Ref. UV-04 · Mármol Blanco Calacatta Café  
  - Base real: `public/images/catalogo/laminas-uv/uv-04.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-04-instalado.jpg`

---

## 1. Techos en PVC (TE-01 a TE-10) — 10/10 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `TE-01` | `LA-TE01` | Techo PVC Ref. TE-01 · Madera Caoba Rojizo | `public/images/catalogo/techos/te-01.jpg` | `public/images/referencias/techos/te-01-instalado.jpg` |
| ✅ Listo | `TE-02` | `LA-TE02` | Techo PVC Ref. TE-02 · Madera Roble Natural | `public/images/catalogo/techos/te-02.jpg` | `public/images/referencias/techos/te-02-instalado.jpg` |
| ✅ Listo | `TE-03` | `LA-TE03` | Techo PVC Ref. TE-03 · Blanco Ondas Cromado | `public/images/catalogo/techos/te-03.jpg` | `public/images/referencias/techos/te-03-instalado.jpg` |
| ✅ Listo | `TE-04` | `LA-TE04` | Techo PVC Ref. TE-04 · Blanco Brillante Liso | `public/images/catalogo/techos/te-04.jpg` | `public/images/referencias/techos/te-04-instalado.jpg` |
| ✅ Listo | `TE-05` | `LA-TE05` | Techo PVC Ref. TE-05 · Gris Veta Acuarela | `public/images/catalogo/techos/te-05.jpg` | `public/images/referencias/techos/te-05-instalado.jpg` |
| ✅ Listo | `TE-06` | `LA-TE06` | Techo PVC Ref. TE-06 · Gris Ranura Oscura | `public/images/catalogo/techos/te-06.jpg` | `public/images/referencias/techos/te-06-instalado.jpg` |
| ✅ Listo | `TE-07` | `LA-TE07` | Techo PVC Ref. TE-07 · Blanco Perla Veta Gris | `public/images/catalogo/techos/te-07.jpg` | `public/images/referencias/techos/te-07-instalado.jpg` |
| ✅ Listo | `TE-08` | `LA-TE08` | Techo PVC Ref. TE-08 · Mármol Blanco Nube | `public/images/catalogo/techos/te-08.jpg` | `public/images/referencias/techos/te-08-instalado.jpg` |
| ✅ Listo | `TE-09` | `LA-TE09` | Techo PVC Ref. TE-09 · Blanco Veta Lavada | `public/images/catalogo/techos/te-09.jpg` | `public/images/referencias/techos/te-09-instalado.jpg` |
| ✅ Listo | `TE-10` | `LA-TE10` | Techo PVC Ref. TE-10 · Madera Nogal Clásico | `public/images/catalogo/techos/te-10.jpg` | `public/images/referencias/techos/te-10-instalado.jpg` |

## 2A. Pisos — Piso SPC Clic (SP-01 a SP-11) — 11/11 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `SP-01` | `SP01-SP01` | Piso SPC Ref. SP-01 · Roble Miel Dorado | `public/images/catalogo/pisos-spc/sp-01.jpg` | `public/images/referencias/pisos/sp-01-instalado.jpg` |
| ✅ Listo | `SP-02` | `SP01-SP02` | Piso SPC Ref. SP-02 · Blanco Nórdico Lavado | `public/images/catalogo/pisos-spc/sp-02.jpg` | `public/images/referencias/pisos/sp-02-instalado.jpg` |
| ✅ Listo | `SP-03` | `SP01-SP03` | Piso SPC Ref. SP-03 · Gris Ceniza Claro | `public/images/catalogo/pisos-spc/sp-03.jpg` | `public/images/referencias/pisos/sp-03-instalado.jpg` |
| ✅ Listo | `SP-04` | `SP01-SP04` | Piso SPC Ref. SP-04 · Roble Caramelo Cálido | `public/images/catalogo/pisos-spc/sp-04.jpg` | `public/images/referencias/pisos/sp-04-instalado.jpg` |
| ✅ Listo | `SP-05` | `SP01-SP05` | Piso SPC Ref. SP-05 · Roble Arena Greige | `public/images/catalogo/pisos-spc/sp-05.jpg` | `public/images/referencias/pisos/sp-05-instalado.jpg` |
| ✅ Listo | `SP-06` | `SP01-SP06` | Piso SPC Ref. SP-06 · Roble Natural Claro | `public/images/catalogo/pisos-spc/sp-06.jpg` | `public/images/referencias/pisos/sp-06-instalado.jpg` |
| ✅ Listo | `SP-07` | `SP01-SP07` | Piso SPC Ref. SP-07 · Roble Trigo Suave | `public/images/catalogo/pisos-spc/sp-07.jpg` | `public/images/referencias/pisos/sp-07-instalado.jpg` |
| ✅ Listo | `SP-08` | `SP01-SP08` | Piso SPC Ref. SP-08 · Cerezo Caoba Rojizo | `public/images/catalogo/pisos-spc/sp-08.jpg` | `public/images/referencias/pisos/sp-08-instalado.jpg` |
| ✅ Listo | `SP-09` | `SP01-SP09` | Piso SPC Ref. SP-09 · Nogal Café Oscuro | `public/images/catalogo/pisos-spc/sp-09.jpg` | `public/images/referencias/pisos/sp-09-instalado.jpg` |
| ✅ Listo | `SP-10` | `SP01-SP10` | Piso SPC Ref. SP-10 · Nogal Ahumado Grisáceo | `public/images/catalogo/pisos-spc/sp-10.jpg` | `public/images/referencias/pisos/sp-10-instalado.jpg` |
| ✅ Listo | `SP-11` | `SP01-SP11` | Piso SPC Ref. SP-11 · Gris Roble Humo | `public/images/catalogo/pisos-spc/sp-11.jpg` | `public/images/referencias/pisos/sp-11-instalado.jpg` |

## 2B. Pisos — Zócalos / Guardaescobas PVC (ZC-01 a ZC-09) — 9/9 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `ZC-01` | `SP02-ZC01` | Zócalo PVC Ref. ZC-01 · Blanco Veta Lavada | `public/images/catalogo/zocalos/zc-01.jpg` | `public/images/referencias/pisos/zc-01-instalado.jpg` |
| ✅ Listo | `ZC-02` | `SP02-ZC02` | Zócalo PVC Ref. ZC-02 · Roble Arena Grisáceo | `public/images/catalogo/zocalos/zc-02.jpg` | `public/images/referencias/pisos/zc-02-instalado.jpg` |
| ✅ Listo | `ZC-03` | `SP02-ZC03` | Zócalo PVC Ref. ZC-03 · Nogal Café Medio | `public/images/catalogo/zocalos/zc-03.jpg` | `public/images/referencias/pisos/zc-03-instalado.jpg` |
| ✅ Listo | `ZC-04` | `SP02-ZC04` | Zócalo PVC Ref. ZC-04 · Madera Caramelo Tostado | `public/images/catalogo/zocalos/zc-04.jpg` | `public/images/referencias/pisos/zc-04-instalado.jpg` |
| ✅ Listo | `ZC-05` | `SP02-ZC05` | Zócalo PVC Ref. ZC-05 · Gris Plata Madera | `public/images/catalogo/zocalos/zc-05.jpg` | `public/images/referencias/pisos/zc-05-instalado.jpg` |
| ✅ Listo | `ZC-06` | `SP02-ZC06` | Zócalo PVC Ref. ZC-06 · Roble Miel Dorado | `public/images/catalogo/zocalos/zc-06.jpg` | `public/images/referencias/pisos/zc-06-instalado.jpg` |
| ✅ Listo | `ZC-07` | `SP02-ZC07` | Zócalo PVC Ref. ZC-07 · Roble Caramelo Claro | `public/images/catalogo/zocalos/zc-07.jpg` | `public/images/referencias/pisos/zc-07-instalado.jpg` |
| ✅ Listo | `ZC-08` | `SP02-ZC08` | Zócalo PVC Ref. ZC-08 · Roble Natural Claro | `public/images/catalogo/zocalos/zc-08.jpg` | `public/images/referencias/pisos/zc-08-instalado.jpg` |
| ✅ Listo | `ZC-09` | `SP02-ZC09` | Zócalo PVC Ref. ZC-09 · Cerezo Caoba Rojizo | `public/images/catalogo/zocalos/zc-09.jpg` | `public/images/referencias/pisos/zc-09-instalado.jpg` |

## 2C. Pisos — Perfiles de Transición (PT-01 a PT-06) — 4/6 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `PT-01` | `SP03-PT01` | Perfil Transición Ref. PT-01 · Nogal Café | `public/images/catalogo/perfiles-transicion/pt-01.jpg` | `public/images/referencias/pisos/pt-01-instalado.jpg` |
| ✅ Listo | `PT-02` | `SP03-PT02` | Perfil Transición Ref. PT-02 · Blanco Arena Claro | `public/images/catalogo/perfiles-transicion/pt-02.jpg` | `public/images/referencias/pisos/pt-02-instalado.jpg` |
| ✅ Listo | `PT-03` | `SP03-PT03` | Perfil Transición Ref. PT-03 · Roble Miel Dorado | `public/images/catalogo/perfiles-transicion/pt-03.jpg` | `public/images/referencias/pisos/pt-03-instalado.jpg` |
| ✅ Listo | `PT-04` | `SP03-PT04` | Perfil Transición Ref. PT-04 · Cerezo Caoba Rojizo | `public/images/catalogo/perfiles-transicion/pt-04.jpg` | `public/images/referencias/pisos/pt-04-instalado.jpg` |
| ⏳ Pendiente | `PT-05` | `SP03-PT05` | Perfil Transición Ref. PT-05 · Gris Arena Suave | `public/images/catalogo/perfiles-transicion/pt-05.jpg` | `public/images/referencias/pisos/pt-05-instalado.jpg` |
| ⏳ Pendiente | `PT-06` | `SP03-PT06` | Perfil Transición Ref. PT-06 · Roble Natural Claro | `public/images/catalogo/perfiles-transicion/pt-06.jpg` | `public/images/referencias/pisos/pt-06-instalado.jpg` |

## 3A. Paredes — Láminas UV Mármol y Espejo (UV-01 a UV-20) — 0/20 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `UV-01` | `P02-UV01` | Lámina UV Ref. UV-01 · Mármol Blanco Veta Dorada Suave | `public/images/catalogo/laminas-uv/uv-01.jpg` | `public/images/referencias/paredes/uv-01-instalado.jpg` |
| ⏳ Pendiente | `UV-02` | `P02-UV02` | Lámina UV Ref. UV-02 · Mármol Blanco Turquesa y Oro | `public/images/catalogo/laminas-uv/uv-02.jpg` | `public/images/referencias/paredes/uv-02-instalado.jpg` |
| ⏳ Pendiente | `UV-03` | `P02-UV03` | Lámina UV Ref. UV-03 · Mármol Blanco Veta Gris Clásico | `public/images/catalogo/laminas-uv/uv-03.jpg` | `public/images/referencias/paredes/uv-03-instalado.jpg` |
| ⏳ Pendiente | `UV-04` | `P02-UV04` | Lámina UV Ref. UV-04 · Mármol Blanco Calacatta Café | `public/images/catalogo/laminas-uv/uv-04.jpg` | `public/images/referencias/paredes/uv-04-instalado.jpg` |
| ⏳ Pendiente | `UV-05` | `P02-UV05` | Lámina UV Ref. UV-05 · Mármol Gris Nube con Oro | `public/images/catalogo/laminas-uv/uv-05.jpg` | `public/images/referencias/paredes/uv-05-instalado.jpg` |
| ⏳ Pendiente | `UV-06` | `P02-UV06` | Lámina UV Ref. UV-06 · Mármol Negro Veta Dorada | `public/images/catalogo/laminas-uv/uv-06.jpg` | `public/images/referencias/paredes/uv-06-instalado.jpg` |
| ⏳ Pendiente | `UV-07` | `P02-UV07` | Lámina UV Ref. UV-07 · Mármol Blanco Veta Gris Diagonal | `public/images/catalogo/laminas-uv/uv-07.jpg` | `public/images/referencias/paredes/uv-07-instalado.jpg` |
| ⏳ Pendiente | `UV-08` | `P02-UV08` | Lámina UV Ref. UV-08 · Mármol Blanco Oro Intenso | `public/images/catalogo/laminas-uv/uv-08.jpg` | `public/images/referencias/paredes/uv-08-instalado.jpg` |
| ⏳ Pendiente | `UV-09` | `P02-UV09` | Lámina UV Ref. UV-09 · Mármol Blanco Vetas Verticales | `public/images/catalogo/laminas-uv/uv-09.jpg` | `public/images/referencias/paredes/uv-09-instalado.jpg` |
| ⏳ Pendiente | `UV-10` | `P02-UV10` | Lámina UV Ref. UV-10 · Mármol Rosa Pastel con Oro | `public/images/catalogo/laminas-uv/uv-10.jpg` | `public/images/referencias/paredes/uv-10-instalado.jpg` |
| ⏳ Pendiente | `UV-11` | `P02-UV11` | Lámina UV Ref. UV-11 · Mármol Blanco Carrara Fino | `public/images/catalogo/laminas-uv/uv-11.jpg` | `public/images/referencias/paredes/uv-11-instalado.jpg` |
| ⏳ Pendiente | `UV-12` | `P02-UV12` | Lámina UV Ref. UV-12 · Mármol Blanco Veta Gris Marcada | `public/images/catalogo/laminas-uv/uv-12.jpg` | `public/images/referencias/paredes/uv-12-instalado.jpg` |
| ⏳ Pendiente | `UV-13` | `P02-UV13` | Lámina UV Ref. UV-13 · Mármol Gris Perla Veta Oro | `public/images/catalogo/laminas-uv/uv-13.jpg` | `public/images/referencias/paredes/uv-13-instalado.jpg` |
| ⏳ Pendiente | `UV-14` | `P02-UV14` | Lámina UV Ref. UV-14 · Mármol Calacatta Gris y Oro | `public/images/catalogo/laminas-uv/uv-14.jpg` | `public/images/referencias/paredes/uv-14-instalado.jpg` |
| ⏳ Pendiente | `UV-15` | `P02-UV15` | Lámina UV Ref. UV-15 · Blanco Brillante Puro UV | `public/images/catalogo/laminas-uv/uv-15.jpg` | `public/images/referencias/paredes/uv-15-instalado.jpg` |
| ⏳ Pendiente | `UV-16` | `P02-UV16` | Lámina UV Ref. UV-16 · Mármol Blanco Veta Gris Suave | `public/images/catalogo/laminas-uv/uv-16.jpg` | `public/images/referencias/paredes/uv-16-instalado.jpg` |
| ⏳ Pendiente | `UV-17` | `P02-UV17` | Lámina UV Ref. UV-17 · Espejo Dorado UV | `public/images/catalogo/laminas-uv/uv-17.jpg` | `public/images/referencias/paredes/uv-17-instalado.jpg` |
| ⏳ Pendiente | `UV-18` | `P02-UV18` | Lámina UV Ref. UV-18 · Espejo Plata UV | `public/images/catalogo/laminas-uv/uv-18.jpg` | `public/images/referencias/paredes/uv-18-instalado.jpg` |
| ⏳ Pendiente | `UV-19` | `P02-UV19` | Lámina UV Ref. UV-19 · Espejo Rosa Cobre UV | `public/images/catalogo/laminas-uv/uv-19.jpg` | `public/images/referencias/paredes/uv-19-instalado.jpg` |
| ⏳ Pendiente | `UV-20` | `P02-UV20` | Lámina UV Ref. UV-20 · Espejo Negro Ahumado UV | `public/images/catalogo/laminas-uv/uv-20.jpg` | `public/images/referencias/paredes/uv-20-instalado.jpg` |

## 3B. Paredes — Murales UV Artísticos y Animales (UV-21 a UV-27) — 0/7 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `UV-21` | `P10-UV21` | Mural UV Ref. UV-21 · Virgen María Nubes | `public/images/catalogo/laminas-uv/uv-21.jpg` | `public/images/referencias/paredes/uv-21-instalado.jpg` |
| ⏳ Pendiente | `UV-22` | `P10-UV22` | Mural UV Ref. UV-22 · Virgen en Oración Dorado | `public/images/catalogo/laminas-uv/uv-22.jpg` | `public/images/referencias/paredes/uv-22-instalado.jpg` |
| ⏳ Pendiente | `UV-23` | `P10-UV23` | Mural UV Ref. UV-23 · Caballo Dorado al Galope | `public/images/catalogo/laminas-uv/uv-23.jpg` | `public/images/referencias/paredes/uv-23-instalado.jpg` |
| ⏳ Pendiente | `UV-24` | `P10-UV24` | Mural UV Ref. UV-24 · Jaguar Neón Fuego | `public/images/catalogo/laminas-uv/uv-24.jpg` | `public/images/referencias/paredes/uv-24-instalado.jpg` |
| ⏳ Pendiente | `UV-25` | `P10-UV25` | Mural UV Ref. UV-25 · Caballo Oscuro Clásico | `public/images/catalogo/laminas-uv/uv-25.jpg` | `public/images/referencias/paredes/uv-25-instalado.jpg` |
| ⏳ Pendiente | `UV-26` | `P10-UV26` | Mural UV Ref. UV-26 · Tigre Blanco Humo | `public/images/catalogo/laminas-uv/uv-26.jpg` | `public/images/referencias/paredes/uv-26-instalado.jpg` |
| ⏳ Pendiente | `UV-27` | `P10-UV27` | Mural UV Ref. UV-27 · Gato Siamés Ojos Azules | `public/images/catalogo/laminas-uv/uv-27.jpg` | `public/images/referencias/paredes/uv-27-instalado.jpg` |

## 3C. Paredes — Lamas Decorativas WPC Interior (WP-01 a WP-23) — 0/23 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `WP-01` | `P01-WP01` | Lama WPC Ref. WP-01 · Mármol Blanco Dorado | `public/images/catalogo/lamas-wpc/wp-01.jpg` | `public/images/referencias/paredes/wp-01-instalado.jpg` |
| ⏳ Pendiente | `WP-02` | `P01-WP02` | Lama WPC Ref. WP-02 · Negro Mate | `public/images/catalogo/lamas-wpc/wp-02.jpg` | `public/images/referencias/paredes/wp-02-instalado.jpg` |
| ⏳ Pendiente | `WP-03` | `P01-WP03` | Lama WPC Ref. WP-03 · Mármol Gris Oscuro | `public/images/catalogo/lamas-wpc/wp-03.jpg` | `public/images/referencias/paredes/wp-03-instalado.jpg` |
| ⏳ Pendiente | `WP-04` | `P01-WP04` | Lama WPC Ref. WP-04 · Nogal con Ranura Negra | `public/images/catalogo/lamas-wpc/wp-04.jpg` | `public/images/referencias/paredes/wp-04-instalado.jpg` |
| ⏳ Pendiente | `WP-05` | `P01-WP05` | Lama WPC Ref. WP-05 · Roble Natural Ranura Negra | `public/images/catalogo/lamas-wpc/wp-05.jpg` | `public/images/referencias/paredes/wp-05-instalado.jpg` |
| ⏳ Pendiente | `WP-06` | `P01-WP06` | Lama WPC Ref. WP-06 · Mármol Gris Claro | `public/images/catalogo/lamas-wpc/wp-06.jpg` | `public/images/referencias/paredes/wp-06-instalado.jpg` |
| ⏳ Pendiente | `WP-07` | `P01-WP07` | Lama WPC Ref. WP-07 · Mármol Gris Veta Dorada | `public/images/catalogo/lamas-wpc/wp-07.jpg` | `public/images/referencias/paredes/wp-07-instalado.jpg` |
| ⏳ Pendiente | `WP-08` | `P01-WP08` | Lama WPC Ref. WP-08 · Negro Mármol Veta Dorada | `public/images/catalogo/lamas-wpc/wp-08.jpg` | `public/images/referencias/paredes/wp-08-instalado.jpg` |
| ⏳ Pendiente | `WP-09` | `P01-WP09` | Lama WPC Ref. WP-09 · Roble Natural Claro | `public/images/catalogo/lamas-wpc/wp-09.jpg` | `public/images/referencias/paredes/wp-09-instalado.jpg` |
| ⏳ Pendiente | `WP-10` | `P01-WP10` | Lama WPC Ref. WP-10 · Roble Miel Suave | `public/images/catalogo/lamas-wpc/wp-10.jpg` | `public/images/referencias/paredes/wp-10-instalado.jpg` |
| ⏳ Pendiente | `WP-11` | `P01-WP11` | Lama WPC Ref. WP-11 · Gris Cemento Ranura Negra | `public/images/catalogo/lamas-wpc/wp-11.jpg` | `public/images/referencias/paredes/wp-11-instalado.jpg` |
| ⏳ Pendiente | `WP-12` | `P01-WP12` | Lama WPC Ref. WP-12 · Madera Cedro Cálido | `public/images/catalogo/lamas-wpc/wp-12.jpg` | `public/images/referencias/paredes/wp-12-instalado.jpg` |
| ⏳ Pendiente | `WP-13` | `P01-WP13` | Lama WPC Ref. WP-13 · Nogal Grisáceo Ahumado | `public/images/catalogo/lamas-wpc/wp-13.jpg` | `public/images/referencias/paredes/wp-13-instalado.jpg` |
| ⏳ Pendiente | `WP-14` | `P01-WP14` | Lama WPC Ref. WP-14 · Roble Arena Claro | `public/images/catalogo/lamas-wpc/wp-14.jpg` | `public/images/referencias/paredes/wp-14-instalado.jpg` |
| ⏳ Pendiente | `WP-15` | `P01-WP15` | Lama WPC Ref. WP-15 · Caoba Rojizo Intenso | `public/images/catalogo/lamas-wpc/wp-15.jpg` | `public/images/referencias/paredes/wp-15-instalado.jpg` |
| ⏳ Pendiente | `WP-16` | `P01-WP16` | Lama WPC Ref. WP-16 · Rosa Pastel | `public/images/catalogo/lamas-wpc/wp-16.jpg` | `public/images/referencias/paredes/wp-16-instalado.jpg` |
| ⏳ Pendiente | `WP-17` | `P01-WP17` | Lama WPC Ref. WP-17 · Espejo Plata Ranura Negra | `public/images/catalogo/lamas-wpc/wp-17.jpg` | `public/images/referencias/paredes/wp-17-instalado.jpg` |
| ⏳ Pendiente | `WP-18` | `P01-WP18` | Lama WPC Ref. WP-18 · Roble Dorado Veteado | `public/images/catalogo/lamas-wpc/wp-18.jpg` | `public/images/referencias/paredes/wp-18-instalado.jpg` |
| ⏳ Pendiente | `WP-19` | `P01-WP19` | Lama WPC Ref. WP-19 · Negro Mármol Veta Blanca | `public/images/catalogo/lamas-wpc/wp-19.jpg` | `public/images/referencias/paredes/wp-19-instalado.jpg` |
| ⏳ Pendiente | `WP-20` | `P01-WP20` | Lama WPC Ref. WP-20 · Gris Carbón Textura Madera | `public/images/catalogo/lamas-wpc/wp-20.jpg` | `public/images/referencias/paredes/wp-20-instalado.jpg` |
| ⏳ Pendiente | `WP-21` | `P01-WP21` | Lama WPC Ref. WP-21 · Espejo Dorado Ranura Negra | `public/images/catalogo/lamas-wpc/wp-21.jpg` | `public/images/referencias/paredes/wp-21-instalado.jpg` |
| ⏳ Pendiente | `WP-22` | `P01-WP22` | Lama WPC Ref. WP-22 · Nogal Oscuro Chocolate | `public/images/catalogo/lamas-wpc/wp-22.jpg` | `public/images/referencias/paredes/wp-22-instalado.jpg` |
| ⏳ Pendiente | `WP-23` | `P01-WP23` | Lama WPC Ref. WP-23 · Gris Topo Moderno | `public/images/catalogo/lamas-wpc/wp-23.jpg` | `public/images/referencias/paredes/wp-23-instalado.jpg` |

## 3D. Paredes — Rollos Decorativos 60×3 m (PF-02 a PF-22) — 0/21 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `PF-02` | `RW01-PF02` | Rollo WPC Ref. PF-02 · Madera Nogal Oscuro | `public/images/catalogo/paneles-rollos/pf-02.jpg` | `public/images/referencias/paredes/pf-02-instalado.jpg` |
| ⏳ Pendiente | `PF-03` | `R01-PF03` | Rollo Adhesivo Ref. PF-03 · Mármol Crema Suave | `public/images/catalogo/paneles-rollos/pf-03.jpg` | `public/images/referencias/paredes/pf-03-instalado.jpg` |
| ⏳ Pendiente | `PF-04` | `RW01-PF04` | Rollo WPC Ref. PF-04 · Listones Roble Natural | `public/images/catalogo/paneles-rollos/pf-04.jpg` | `public/images/referencias/paredes/pf-04-instalado.jpg` |
| ⏳ Pendiente | `PF-05` | `R01-PF05` | Rollo Adhesivo Ref. PF-05 · Mármol Blanco Dorado | `public/images/catalogo/paneles-rollos/pf-05.jpg` | `public/images/referencias/paredes/pf-05-instalado.jpg` |
| ⏳ Pendiente | `PF-06` | `R01-PF06` | Rollo Adhesivo Ref. PF-06 · Mármol Azul Real y Oro | `public/images/catalogo/paneles-rollos/pf-06.jpg` | `public/images/referencias/paredes/pf-06-instalado.jpg` |
| ⏳ Pendiente | `PF-07` | `RW01-PF07` | Rollo WPC Ref. PF-07 · Acanalado Roble Medio | `public/images/catalogo/paneles-rollos/pf-07.jpg` | `public/images/referencias/paredes/pf-07-instalado.jpg` |
| ⏳ Pendiente | `PF-08` | `RW01-PF08` | Rollo WPC Ref. PF-08 · Listones Cerezo Cálido | `public/images/catalogo/paneles-rollos/pf-08.jpg` | `public/images/referencias/paredes/pf-08-instalado.jpg` |
| ⏳ Pendiente | `PF-09` | `RW01-PF09` | Rollo WPC Ref. PF-09 · Listones Roble Miel | `public/images/catalogo/paneles-rollos/pf-09.jpg` | `public/images/referencias/paredes/pf-09-instalado.jpg` |
| ⏳ Pendiente | `PF-10` | `R02-PF10` | Rollo Metalizado Ref. PF-10 · Cuadro Dorado Metalizado | `public/images/catalogo/paneles-rollos/pf-10.jpg` | `public/images/referencias/paredes/pf-10-instalado.jpg` |
| ⏳ Pendiente | `PF-11` | `R02-PF11` | Rollo Metalizado Ref. PF-11 · Cuadro Negro Metalizado | `public/images/catalogo/paneles-rollos/pf-11.jpg` | `public/images/referencias/paredes/pf-11-instalado.jpg` |
| ⏳ Pendiente | `PF-12` | `R02-PF12` | Rollo Metalizado Ref. PF-12 · Hexágono Dorado Metalizado | `public/images/catalogo/paneles-rollos/pf-12.jpg` | `public/images/referencias/paredes/pf-12-instalado.jpg` |
| ⏳ Pendiente | `PF-13` | `RW01-PF13` | Rollo WPC Ref. PF-13 · Listones Café Wengué | `public/images/catalogo/paneles-rollos/pf-13.jpg` | `public/images/referencias/paredes/pf-13-instalado.jpg` |
| ⏳ Pendiente | `PF-14` | `RW01-PF14` | Rollo WPC Ref. PF-14 · Listones Gris Roble | `public/images/catalogo/paneles-rollos/pf-14.jpg` | `public/images/referencias/paredes/pf-14-instalado.jpg` |
| ⏳ Pendiente | `PF-15` | `R01-PF15` | Rollo Adhesivo Ref. PF-15 · Mármol Rosa y Oro | `public/images/catalogo/paneles-rollos/pf-15.jpg` | `public/images/referencias/paredes/pf-15-instalado.jpg` |
| ⏳ Pendiente | `PF-16` | `R01-PF16` | Rollo Adhesivo Ref. PF-16 · Mármol Gris Humo | `public/images/catalogo/paneles-rollos/pf-16.jpg` | `public/images/referencias/paredes/pf-16-instalado.jpg` |
| ⏳ Pendiente | `PF-17` | `R01-PF17` | Rollo Adhesivo Ref. PF-17 · Mármol Blanco Carrara | `public/images/catalogo/paneles-rollos/pf-17.jpg` | `public/images/referencias/paredes/pf-17-instalado.jpg` |
| ⏳ Pendiente | `PF-18` | `R01-PF18` | Rollo Adhesivo Ref. PF-18 · Mármol Blanco Veta Café Oro | `public/images/catalogo/paneles-rollos/pf-18.jpg` | `public/images/referencias/paredes/pf-18-instalado.jpg` |
| ⏳ Pendiente | `PF-19` | `RW01-PF19` | Rollo WPC Ref. PF-19 · Listones Roble Claro | `public/images/catalogo/paneles-rollos/pf-19.jpg` | `public/images/referencias/paredes/pf-19-instalado.jpg` |
| ⏳ Pendiente | `PF-20` | `R01-PF20` | Rollo Adhesivo Ref. PF-20 · Mármol Blanco Veta Dorada | `public/images/catalogo/paneles-rollos/pf-20.jpg` | `public/images/referencias/paredes/pf-20-instalado.jpg` |
| ⏳ Pendiente | `PF-21` | `R01-PF21` | Rollo Adhesivo Ref. PF-21 · Mármol Esmeralda y Oro | `public/images/catalogo/paneles-rollos/pf-21.jpg` | `public/images/referencias/paredes/pf-21-instalado.jpg` |
| ⏳ Pendiente | `PF-22` | `RW01-PF22` | Rollo WPC Ref. PF-22 · Mármol Negro con Filo Dorado | `public/images/catalogo/paneles-rollos/pf-22.jpg` | `public/images/referencias/paredes/pf-22-instalado.jpg` |

## 3E. Paredes — Listones con Detalle Metálico (LM-01 a LM-03) — 0/3 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `LM-01` | `P14-LM01` | Listón Panel PS Ref. LM-01 · Blanco con Detalle Plateado | `public/images/catalogo/listones-metalicos/lm-01.jpg` | `public/images/referencias/paredes/lm-01-instalado.jpg` |
| ⏳ Pendiente | `LM-02` | `P14-LM02` | Listón Panel PS Ref. LM-02 · Blanco con Detalle Dorado | `public/images/catalogo/listones-metalicos/lm-02.jpg` | `public/images/referencias/paredes/lm-02-instalado.jpg` |
| ⏳ Pendiente | `LM-03` | `P14-LM03` | Listón Panel PS Ref. LM-03 · Nogal con Detalle Dorado | `public/images/catalogo/listones-metalicos/lm-03.jpg` | `public/images/referencias/paredes/lm-03-instalado.jpg` |

## 3F. Paredes — WPC Exterior (P15) — 0/1 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `P15` | `P15` | WPC Exterior 21 × 2,90 m | `public/images/prod-pared-wpc.jpg` | `public/images/referencias/paredes/wpc-exterior-instalado.jpg` |
