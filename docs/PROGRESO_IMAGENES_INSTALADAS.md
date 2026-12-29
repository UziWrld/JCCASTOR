# Progreso de Imágenes Generadas — "Así se ve instalado"

> **Archivo de control automático** generado por `scripts/generate-catalog-seeds.mjs`.
> Cada vez que generes y guardes nuevas imágenes `*-instalado.jpg` en `public/images/referencias/`, ejecuta:
> ```powershell
> node scripts/generate-catalog-seeds.mjs
> npx.cmd wrangler d1 execute pvc-jc-castor --local --command "DELETE FROM product_images; DELETE FROM product_variants; DELETE FROM products; DELETE FROM categories;"
> npx.cmd wrangler d1 execute pvc-jc-castor --local --file "migrations/d1/0002_seed.sql"
> ```
> El script detecta automáticamente qué archivos ya existen en disco, activa la pestaña **"Foto catálogo | Así se ve instalado"** en esos productos y actualiza esta lista.

## Resumen general: **46 / 111 listas** (65 pendientes)

### Próxima tanda recomendada para retomar (cuando se renueve la cuota de imágenes)
- [ ] **UV-11** (`UV-11`) — Lámina UV · Mármol Blanco Carrara Fino  
  - Base real: `public/images/catalogo/laminas-uv/uv-11.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-11-instalado.jpg`
- [ ] **UV-12** (`UV-12`) — Lámina UV · Mármol Blanco Veta Gris Marcada  
  - Base real: `public/images/catalogo/laminas-uv/uv-12.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-12-instalado.jpg`
- [ ] **UV-13** (`UV-13`) — Lámina UV · Mármol Gris Perla Veta Oro  
  - Base real: `public/images/catalogo/laminas-uv/uv-13.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-13-instalado.jpg`
- [ ] **UV-14** (`UV-14`) — Lámina UV · Mármol Calacatta Gris y Oro  
  - Base real: `public/images/catalogo/laminas-uv/uv-14.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-14-instalado.jpg`
- [ ] **UV-15** (`UV-15`) — Lámina UV · Blanco Brillante Puro UV  
  - Base real: `public/images/catalogo/laminas-uv/uv-15.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-15-instalado.jpg`
- [ ] **UV-16** (`UV-16`) — Lámina UV · Mármol Blanco Veta Gris Suave  
  - Base real: `public/images/catalogo/laminas-uv/uv-16.jpg`  
  - Destino (960×720 JPEG q85): `public/images/referencias/paredes/uv-16-instalado.jpg`

---

## 1. Techos en PVC (TE-01 a TE-10) — 10/10 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `TE-01` | `TE-01` | Techo PVC · Madera Caoba Rojizo | `public/images/catalogo/techos/te-01.jpg` | `public/images/referencias/techos/te-01-instalado.jpg` |
| ✅ Listo | `TE-02` | `TE-02` | Techo PVC · Madera Roble Natural | `public/images/catalogo/techos/te-02.jpg` | `public/images/referencias/techos/te-02-instalado.jpg` |
| ✅ Listo | `TE-03` | `TE-03` | Techo PVC · Blanco Ondas Cromado | `public/images/catalogo/techos/te-03.jpg` | `public/images/referencias/techos/te-03-instalado.jpg` |
| ✅ Listo | `TE-04` | `TE-04` | Techo PVC · Blanco Brillante Liso | `public/images/catalogo/techos/te-04.jpg` | `public/images/referencias/techos/te-04-instalado.jpg` |
| ✅ Listo | `TE-05` | `TE-05` | Techo PVC · Gris Veta Acuarela | `public/images/catalogo/techos/te-05.jpg` | `public/images/referencias/techos/te-05-instalado.jpg` |
| ✅ Listo | `TE-06` | `TE-06` | Techo PVC · Gris Ranura Oscura | `public/images/catalogo/techos/te-06.jpg` | `public/images/referencias/techos/te-06-instalado.jpg` |
| ✅ Listo | `TE-07` | `TE-07` | Techo PVC · Blanco Perla Veta Gris | `public/images/catalogo/techos/te-07.jpg` | `public/images/referencias/techos/te-07-instalado.jpg` |
| ✅ Listo | `TE-08` | `TE-08` | Techo PVC · Mármol Blanco Nube | `public/images/catalogo/techos/te-08.jpg` | `public/images/referencias/techos/te-08-instalado.jpg` |
| ✅ Listo | `TE-09` | `TE-09` | Techo PVC · Blanco Veta Lavada | `public/images/catalogo/techos/te-09.jpg` | `public/images/referencias/techos/te-09-instalado.jpg` |
| ✅ Listo | `TE-10` | `TE-10` | Techo PVC · Madera Nogal Clásico | `public/images/catalogo/techos/te-10.jpg` | `public/images/referencias/techos/te-10-instalado.jpg` |

## 2A. Pisos — Piso SPC Clic (SP-01 a SP-11) — 11/11 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `SP-01` | `SP-01` | Piso SPC · Roble Miel Dorado | `public/images/catalogo/pisos-spc/sp-01.jpg` | `public/images/referencias/pisos/sp-01-instalado.jpg` |
| ✅ Listo | `SP-02` | `SP-02` | Piso SPC · Blanco Nórdico Lavado | `public/images/catalogo/pisos-spc/sp-02.jpg` | `public/images/referencias/pisos/sp-02-instalado.jpg` |
| ✅ Listo | `SP-03` | `SP-03` | Piso SPC · Gris Ceniza Claro | `public/images/catalogo/pisos-spc/sp-03.jpg` | `public/images/referencias/pisos/sp-03-instalado.jpg` |
| ✅ Listo | `SP-04` | `SP-04` | Piso SPC · Roble Caramelo Cálido | `public/images/catalogo/pisos-spc/sp-04.jpg` | `public/images/referencias/pisos/sp-04-instalado.jpg` |
| ✅ Listo | `SP-05` | `SP-05` | Piso SPC · Roble Arena Greige | `public/images/catalogo/pisos-spc/sp-05.jpg` | `public/images/referencias/pisos/sp-05-instalado.jpg` |
| ✅ Listo | `SP-06` | `SP-06` | Piso SPC · Roble Natural Claro | `public/images/catalogo/pisos-spc/sp-06.jpg` | `public/images/referencias/pisos/sp-06-instalado.jpg` |
| ✅ Listo | `SP-07` | `SP-07` | Piso SPC · Roble Trigo Suave | `public/images/catalogo/pisos-spc/sp-07.jpg` | `public/images/referencias/pisos/sp-07-instalado.jpg` |
| ✅ Listo | `SP-08` | `SP-08` | Piso SPC · Cerezo Caoba Rojizo | `public/images/catalogo/pisos-spc/sp-08.jpg` | `public/images/referencias/pisos/sp-08-instalado.jpg` |
| ✅ Listo | `SP-09` | `SP-09` | Piso SPC · Nogal Café Oscuro | `public/images/catalogo/pisos-spc/sp-09.jpg` | `public/images/referencias/pisos/sp-09-instalado.jpg` |
| ✅ Listo | `SP-10` | `SP-10` | Piso SPC · Nogal Ahumado Grisáceo | `public/images/catalogo/pisos-spc/sp-10.jpg` | `public/images/referencias/pisos/sp-10-instalado.jpg` |
| ✅ Listo | `SP-11` | `SP-11` | Piso SPC · Gris Roble Humo | `public/images/catalogo/pisos-spc/sp-11.jpg` | `public/images/referencias/pisos/sp-11-instalado.jpg` |

## 2B. Pisos — Zócalos / Guardaescobas PVC (ZC-01 a ZC-09) — 9/9 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `ZC-01` | `ZC-01` | Zócalo PVC · Blanco Veta Lavada | `public/images/catalogo/zocalos/zc-01.jpg` | `public/images/referencias/pisos/zc-01-instalado.jpg` |
| ✅ Listo | `ZC-02` | `ZC-02` | Zócalo PVC · Roble Arena Grisáceo | `public/images/catalogo/zocalos/zc-02.jpg` | `public/images/referencias/pisos/zc-02-instalado.jpg` |
| ✅ Listo | `ZC-03` | `ZC-03` | Zócalo PVC · Nogal Café Medio | `public/images/catalogo/zocalos/zc-03.jpg` | `public/images/referencias/pisos/zc-03-instalado.jpg` |
| ✅ Listo | `ZC-04` | `ZC-04` | Zócalo PVC · Madera Caramelo Tostado | `public/images/catalogo/zocalos/zc-04.jpg` | `public/images/referencias/pisos/zc-04-instalado.jpg` |
| ✅ Listo | `ZC-05` | `ZC-05` | Zócalo PVC · Gris Plata Madera | `public/images/catalogo/zocalos/zc-05.jpg` | `public/images/referencias/pisos/zc-05-instalado.jpg` |
| ✅ Listo | `ZC-06` | `ZC-06` | Zócalo PVC · Roble Miel Dorado | `public/images/catalogo/zocalos/zc-06.jpg` | `public/images/referencias/pisos/zc-06-instalado.jpg` |
| ✅ Listo | `ZC-07` | `ZC-07` | Zócalo PVC · Roble Caramelo Claro | `public/images/catalogo/zocalos/zc-07.jpg` | `public/images/referencias/pisos/zc-07-instalado.jpg` |
| ✅ Listo | `ZC-08` | `ZC-08` | Zócalo PVC · Roble Natural Claro | `public/images/catalogo/zocalos/zc-08.jpg` | `public/images/referencias/pisos/zc-08-instalado.jpg` |
| ✅ Listo | `ZC-09` | `ZC-09` | Zócalo PVC · Cerezo Caoba Rojizo | `public/images/catalogo/zocalos/zc-09.jpg` | `public/images/referencias/pisos/zc-09-instalado.jpg` |

## 2C. Pisos — Perfiles de Transición (PT-01 a PT-06) — 6/6 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `PT-01` | `PT-01` | Perfil Transición · Nogal Café | `public/images/catalogo/perfiles-transicion/pt-01.jpg` | `public/images/referencias/pisos/pt-01-instalado.jpg` |
| ✅ Listo | `PT-02` | `PT-02` | Perfil Transición · Blanco Arena Claro | `public/images/catalogo/perfiles-transicion/pt-02.jpg` | `public/images/referencias/pisos/pt-02-instalado.jpg` |
| ✅ Listo | `PT-03` | `PT-03` | Perfil Transición · Roble Miel Dorado | `public/images/catalogo/perfiles-transicion/pt-03.jpg` | `public/images/referencias/pisos/pt-03-instalado.jpg` |
| ✅ Listo | `PT-04` | `PT-04` | Perfil Transición · Cerezo Caoba Rojizo | `public/images/catalogo/perfiles-transicion/pt-04.jpg` | `public/images/referencias/pisos/pt-04-instalado.jpg` |
| ✅ Listo | `PT-05` | `PT-05` | Perfil Transición · Gris Arena Suave | `public/images/catalogo/perfiles-transicion/pt-05.jpg` | `public/images/referencias/pisos/pt-05-instalado.jpg` |
| ✅ Listo | `PT-06` | `PT-06` | Perfil Transición · Roble Natural Claro | `public/images/catalogo/perfiles-transicion/pt-06.jpg` | `public/images/referencias/pisos/pt-06-instalado.jpg` |

## 3A. Paredes — Láminas UV Mármol y Espejo (UV-01 a UV-20) — 10/20 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ✅ Listo | `UV-01` | `UV-01` | Lámina UV · Mármol Blanco Veta Dorada Suave | `public/images/catalogo/laminas-uv/uv-01.jpg` | `public/images/referencias/paredes/uv-01-instalado.jpg` |
| ✅ Listo | `UV-02` | `UV-02` | Lámina UV · Mármol Blanco Turquesa y Oro | `public/images/catalogo/laminas-uv/uv-02.jpg` | `public/images/referencias/paredes/uv-02-instalado.jpg` |
| ✅ Listo | `UV-03` | `UV-03` | Lámina UV · Mármol Blanco Veta Gris Clásico | `public/images/catalogo/laminas-uv/uv-03.jpg` | `public/images/referencias/paredes/uv-03-instalado.jpg` |
| ✅ Listo | `UV-04` | `UV-04` | Lámina UV · Mármol Blanco Calacatta Café | `public/images/catalogo/laminas-uv/uv-04.jpg` | `public/images/referencias/paredes/uv-04-instalado.jpg` |
| ✅ Listo | `UV-05` | `UV-05` | Lámina UV · Mármol Gris Nube con Oro | `public/images/catalogo/laminas-uv/uv-05.jpg` | `public/images/referencias/paredes/uv-05-instalado.jpg` |
| ✅ Listo | `UV-06` | `UV-06` | Lámina UV · Mármol Negro Veta Dorada | `public/images/catalogo/laminas-uv/uv-06.jpg` | `public/images/referencias/paredes/uv-06-instalado.jpg` |
| ✅ Listo | `UV-07` | `UV-07` | Lámina UV · Mármol Blanco Veta Gris Diagonal | `public/images/catalogo/laminas-uv/uv-07.jpg` | `public/images/referencias/paredes/uv-07-instalado.jpg` |
| ✅ Listo | `UV-08` | `UV-08` | Lámina UV · Mármol Blanco Oro Intenso | `public/images/catalogo/laminas-uv/uv-08.jpg` | `public/images/referencias/paredes/uv-08-instalado.jpg` |
| ✅ Listo | `UV-09` | `UV-09` | Lámina UV · Mármol Blanco Vetas Verticales | `public/images/catalogo/laminas-uv/uv-09.jpg` | `public/images/referencias/paredes/uv-09-instalado.jpg` |
| ✅ Listo | `UV-10` | `UV-10` | Lámina UV · Mármol Rosa Pastel con Oro | `public/images/catalogo/laminas-uv/uv-10.jpg` | `public/images/referencias/paredes/uv-10-instalado.jpg` |
| ⏳ Pendiente | `UV-11` | `UV-11` | Lámina UV · Mármol Blanco Carrara Fino | `public/images/catalogo/laminas-uv/uv-11.jpg` | `public/images/referencias/paredes/uv-11-instalado.jpg` |
| ⏳ Pendiente | `UV-12` | `UV-12` | Lámina UV · Mármol Blanco Veta Gris Marcada | `public/images/catalogo/laminas-uv/uv-12.jpg` | `public/images/referencias/paredes/uv-12-instalado.jpg` |
| ⏳ Pendiente | `UV-13` | `UV-13` | Lámina UV · Mármol Gris Perla Veta Oro | `public/images/catalogo/laminas-uv/uv-13.jpg` | `public/images/referencias/paredes/uv-13-instalado.jpg` |
| ⏳ Pendiente | `UV-14` | `UV-14` | Lámina UV · Mármol Calacatta Gris y Oro | `public/images/catalogo/laminas-uv/uv-14.jpg` | `public/images/referencias/paredes/uv-14-instalado.jpg` |
| ⏳ Pendiente | `UV-15` | `UV-15` | Lámina UV · Blanco Brillante Puro UV | `public/images/catalogo/laminas-uv/uv-15.jpg` | `public/images/referencias/paredes/uv-15-instalado.jpg` |
| ⏳ Pendiente | `UV-16` | `UV-16` | Lámina UV · Mármol Blanco Veta Gris Suave | `public/images/catalogo/laminas-uv/uv-16.jpg` | `public/images/referencias/paredes/uv-16-instalado.jpg` |
| ⏳ Pendiente | `UV-17` | `UV-17` | Lámina UV · Espejo Dorado UV | `public/images/catalogo/laminas-uv/uv-17.jpg` | `public/images/referencias/paredes/uv-17-instalado.jpg` |
| ⏳ Pendiente | `UV-18` | `UV-18` | Lámina UV · Espejo Plata UV | `public/images/catalogo/laminas-uv/uv-18.jpg` | `public/images/referencias/paredes/uv-18-instalado.jpg` |
| ⏳ Pendiente | `UV-19` | `UV-19` | Lámina UV · Espejo Rosa Cobre UV | `public/images/catalogo/laminas-uv/uv-19.jpg` | `public/images/referencias/paredes/uv-19-instalado.jpg` |
| ⏳ Pendiente | `UV-20` | `UV-20` | Lámina UV · Espejo Negro Ahumado UV | `public/images/catalogo/laminas-uv/uv-20.jpg` | `public/images/referencias/paredes/uv-20-instalado.jpg` |

## 3B. Paredes — Murales UV Artísticos y Animales (UV-21 a UV-27) — 0/7 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `UV-21` | `UV-21` | Mural UV · Virgen María Nubes | `public/images/catalogo/laminas-uv/uv-21.jpg` | `public/images/referencias/paredes/uv-21-instalado.jpg` |
| ⏳ Pendiente | `UV-22` | `UV-22` | Mural UV · Virgen en Oración Dorado | `public/images/catalogo/laminas-uv/uv-22.jpg` | `public/images/referencias/paredes/uv-22-instalado.jpg` |
| ⏳ Pendiente | `UV-23` | `UV-23` | Mural UV · Caballo Dorado al Galope | `public/images/catalogo/laminas-uv/uv-23.jpg` | `public/images/referencias/paredes/uv-23-instalado.jpg` |
| ⏳ Pendiente | `UV-24` | `UV-24` | Mural UV · Jaguar Neón Fuego | `public/images/catalogo/laminas-uv/uv-24.jpg` | `public/images/referencias/paredes/uv-24-instalado.jpg` |
| ⏳ Pendiente | `UV-25` | `UV-25` | Mural UV · Caballo Oscuro Clásico | `public/images/catalogo/laminas-uv/uv-25.jpg` | `public/images/referencias/paredes/uv-25-instalado.jpg` |
| ⏳ Pendiente | `UV-26` | `UV-26` | Mural UV · Tigre Blanco Humo | `public/images/catalogo/laminas-uv/uv-26.jpg` | `public/images/referencias/paredes/uv-26-instalado.jpg` |
| ⏳ Pendiente | `UV-27` | `UV-27` | Mural UV · Gato Siamés Ojos Azules | `public/images/catalogo/laminas-uv/uv-27.jpg` | `public/images/referencias/paredes/uv-27-instalado.jpg` |

## 3C. Paredes — Lamas Decorativas WPC Interior (WP-01 a WP-23) — 0/23 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `WP-01` | `WP-01` | Lama WPC · Mármol Blanco Dorado | `public/images/catalogo/lamas-wpc/wp-01.jpg` | `public/images/referencias/paredes/wp-01-instalado.jpg` |
| ⏳ Pendiente | `WP-02` | `WP-02` | Lama WPC · Negro Mate | `public/images/catalogo/lamas-wpc/wp-02.jpg` | `public/images/referencias/paredes/wp-02-instalado.jpg` |
| ⏳ Pendiente | `WP-03` | `WP-03` | Lama WPC · Mármol Gris Oscuro | `public/images/catalogo/lamas-wpc/wp-03.jpg` | `public/images/referencias/paredes/wp-03-instalado.jpg` |
| ⏳ Pendiente | `WP-04` | `WP-04` | Lama WPC · Nogal con Ranura Negra | `public/images/catalogo/lamas-wpc/wp-04.jpg` | `public/images/referencias/paredes/wp-04-instalado.jpg` |
| ⏳ Pendiente | `WP-05` | `WP-05` | Lama WPC · Roble Natural Ranura Negra | `public/images/catalogo/lamas-wpc/wp-05.jpg` | `public/images/referencias/paredes/wp-05-instalado.jpg` |
| ⏳ Pendiente | `WP-06` | `WP-06` | Lama WPC · Mármol Gris Claro | `public/images/catalogo/lamas-wpc/wp-06.jpg` | `public/images/referencias/paredes/wp-06-instalado.jpg` |
| ⏳ Pendiente | `WP-07` | `WP-07` | Lama WPC · Mármol Gris Veta Dorada | `public/images/catalogo/lamas-wpc/wp-07.jpg` | `public/images/referencias/paredes/wp-07-instalado.jpg` |
| ⏳ Pendiente | `WP-08` | `WP-08` | Lama WPC · Negro Mármol Veta Dorada | `public/images/catalogo/lamas-wpc/wp-08.jpg` | `public/images/referencias/paredes/wp-08-instalado.jpg` |
| ⏳ Pendiente | `WP-09` | `WP-09` | Lama WPC · Roble Natural Claro | `public/images/catalogo/lamas-wpc/wp-09.jpg` | `public/images/referencias/paredes/wp-09-instalado.jpg` |
| ⏳ Pendiente | `WP-10` | `WP-10` | Lama WPC · Roble Miel Suave | `public/images/catalogo/lamas-wpc/wp-10.jpg` | `public/images/referencias/paredes/wp-10-instalado.jpg` |
| ⏳ Pendiente | `WP-11` | `WP-11` | Lama WPC · Gris Cemento Ranura Negra | `public/images/catalogo/lamas-wpc/wp-11.jpg` | `public/images/referencias/paredes/wp-11-instalado.jpg` |
| ⏳ Pendiente | `WP-12` | `WP-12` | Lama WPC · Madera Cedro Cálido | `public/images/catalogo/lamas-wpc/wp-12.jpg` | `public/images/referencias/paredes/wp-12-instalado.jpg` |
| ⏳ Pendiente | `WP-13` | `WP-13` | Lama WPC · Nogal Grisáceo Ahumado | `public/images/catalogo/lamas-wpc/wp-13.jpg` | `public/images/referencias/paredes/wp-13-instalado.jpg` |
| ⏳ Pendiente | `WP-14` | `WP-14` | Lama WPC · Roble Arena Claro | `public/images/catalogo/lamas-wpc/wp-14.jpg` | `public/images/referencias/paredes/wp-14-instalado.jpg` |
| ⏳ Pendiente | `WP-15` | `WP-15` | Lama WPC · Caoba Rojizo Intenso | `public/images/catalogo/lamas-wpc/wp-15.jpg` | `public/images/referencias/paredes/wp-15-instalado.jpg` |
| ⏳ Pendiente | `WP-16` | `WP-16` | Lama WPC · Rosa Pastel | `public/images/catalogo/lamas-wpc/wp-16.jpg` | `public/images/referencias/paredes/wp-16-instalado.jpg` |
| ⏳ Pendiente | `WP-17` | `WP-17` | Lama WPC · Espejo Plata Ranura Negra | `public/images/catalogo/lamas-wpc/wp-17.jpg` | `public/images/referencias/paredes/wp-17-instalado.jpg` |
| ⏳ Pendiente | `WP-18` | `WP-18` | Lama WPC · Roble Dorado Veteado | `public/images/catalogo/lamas-wpc/wp-18.jpg` | `public/images/referencias/paredes/wp-18-instalado.jpg` |
| ⏳ Pendiente | `WP-19` | `WP-19` | Lama WPC · Negro Mármol Veta Blanca | `public/images/catalogo/lamas-wpc/wp-19.jpg` | `public/images/referencias/paredes/wp-19-instalado.jpg` |
| ⏳ Pendiente | `WP-20` | `WP-20` | Lama WPC · Gris Carbón Textura Madera | `public/images/catalogo/lamas-wpc/wp-20.jpg` | `public/images/referencias/paredes/wp-20-instalado.jpg` |
| ⏳ Pendiente | `WP-21` | `WP-21` | Lama WPC · Espejo Dorado Ranura Negra | `public/images/catalogo/lamas-wpc/wp-21.jpg` | `public/images/referencias/paredes/wp-21-instalado.jpg` |
| ⏳ Pendiente | `WP-22` | `WP-22` | Lama WPC · Nogal Oscuro Chocolate | `public/images/catalogo/lamas-wpc/wp-22.jpg` | `public/images/referencias/paredes/wp-22-instalado.jpg` |
| ⏳ Pendiente | `WP-23` | `WP-23` | Lama WPC · Gris Topo Moderno | `public/images/catalogo/lamas-wpc/wp-23.jpg` | `public/images/referencias/paredes/wp-23-instalado.jpg` |

## 3D. Paredes — Rollos Decorativos 60×3 m (PF-02 a PF-22) — 0/21 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `PF-02` | `PF-02` | Rollo WPC · Madera Nogal Oscuro | `public/images/catalogo/paneles-rollos/pf-02.jpg` | `public/images/referencias/paredes/pf-02-instalado.jpg` |
| ⏳ Pendiente | `PF-03` | `PF-03` | Rollo Adhesivo · Mármol Crema Suave | `public/images/catalogo/paneles-rollos/pf-03.jpg` | `public/images/referencias/paredes/pf-03-instalado.jpg` |
| ⏳ Pendiente | `PF-04` | `PF-04` | Rollo WPC · Listones Roble Natural | `public/images/catalogo/paneles-rollos/pf-04.jpg` | `public/images/referencias/paredes/pf-04-instalado.jpg` |
| ⏳ Pendiente | `PF-05` | `PF-05` | Rollo Adhesivo · Mármol Blanco Dorado | `public/images/catalogo/paneles-rollos/pf-05.jpg` | `public/images/referencias/paredes/pf-05-instalado.jpg` |
| ⏳ Pendiente | `PF-06` | `PF-06` | Rollo Adhesivo · Mármol Azul Real y Oro | `public/images/catalogo/paneles-rollos/pf-06.jpg` | `public/images/referencias/paredes/pf-06-instalado.jpg` |
| ⏳ Pendiente | `PF-07` | `PF-07` | Rollo WPC · Acanalado Roble Medio | `public/images/catalogo/paneles-rollos/pf-07.jpg` | `public/images/referencias/paredes/pf-07-instalado.jpg` |
| ⏳ Pendiente | `PF-08` | `PF-08` | Rollo WPC · Listones Cerezo Cálido | `public/images/catalogo/paneles-rollos/pf-08.jpg` | `public/images/referencias/paredes/pf-08-instalado.jpg` |
| ⏳ Pendiente | `PF-09` | `PF-09` | Rollo WPC · Listones Roble Miel | `public/images/catalogo/paneles-rollos/pf-09.jpg` | `public/images/referencias/paredes/pf-09-instalado.jpg` |
| ⏳ Pendiente | `PF-10` | `PF-10` | Rollo Metalizado · Cuadro Dorado Metalizado | `public/images/catalogo/paneles-rollos/pf-10.jpg` | `public/images/referencias/paredes/pf-10-instalado.jpg` |
| ⏳ Pendiente | `PF-11` | `PF-11` | Rollo Metalizado · Cuadro Negro Metalizado | `public/images/catalogo/paneles-rollos/pf-11.jpg` | `public/images/referencias/paredes/pf-11-instalado.jpg` |
| ⏳ Pendiente | `PF-12` | `PF-12` | Rollo Metalizado · Hexágono Dorado Metalizado | `public/images/catalogo/paneles-rollos/pf-12.jpg` | `public/images/referencias/paredes/pf-12-instalado.jpg` |
| ⏳ Pendiente | `PF-13` | `PF-13` | Rollo WPC · Listones Café Wengué | `public/images/catalogo/paneles-rollos/pf-13.jpg` | `public/images/referencias/paredes/pf-13-instalado.jpg` |
| ⏳ Pendiente | `PF-14` | `PF-14` | Rollo WPC · Listones Gris Roble | `public/images/catalogo/paneles-rollos/pf-14.jpg` | `public/images/referencias/paredes/pf-14-instalado.jpg` |
| ⏳ Pendiente | `PF-15` | `PF-15` | Rollo Adhesivo · Mármol Rosa y Oro | `public/images/catalogo/paneles-rollos/pf-15.jpg` | `public/images/referencias/paredes/pf-15-instalado.jpg` |
| ⏳ Pendiente | `PF-16` | `PF-16` | Rollo Adhesivo · Mármol Gris Humo | `public/images/catalogo/paneles-rollos/pf-16.jpg` | `public/images/referencias/paredes/pf-16-instalado.jpg` |
| ⏳ Pendiente | `PF-17` | `PF-17` | Rollo Adhesivo · Mármol Blanco Carrara | `public/images/catalogo/paneles-rollos/pf-17.jpg` | `public/images/referencias/paredes/pf-17-instalado.jpg` |
| ⏳ Pendiente | `PF-18` | `PF-18` | Rollo Adhesivo · Mármol Blanco Veta Café Oro | `public/images/catalogo/paneles-rollos/pf-18.jpg` | `public/images/referencias/paredes/pf-18-instalado.jpg` |
| ⏳ Pendiente | `PF-19` | `PF-19` | Rollo WPC · Listones Roble Claro | `public/images/catalogo/paneles-rollos/pf-19.jpg` | `public/images/referencias/paredes/pf-19-instalado.jpg` |
| ⏳ Pendiente | `PF-20` | `PF-20` | Rollo Adhesivo · Mármol Blanco Veta Dorada | `public/images/catalogo/paneles-rollos/pf-20.jpg` | `public/images/referencias/paredes/pf-20-instalado.jpg` |
| ⏳ Pendiente | `PF-21` | `PF-21` | Rollo Adhesivo · Mármol Esmeralda y Oro | `public/images/catalogo/paneles-rollos/pf-21.jpg` | `public/images/referencias/paredes/pf-21-instalado.jpg` |
| ⏳ Pendiente | `PF-22` | `PF-22` | Rollo WPC · Mármol Negro con Filo Dorado | `public/images/catalogo/paneles-rollos/pf-22.jpg` | `public/images/referencias/paredes/pf-22-instalado.jpg` |

## 3E. Paredes — Listones con Detalle Metálico (LM-01 a LM-03) — 0/3 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `LM-01` | `LM-01` | Listón Panel PS · Blanco con Detalle Plateado | `public/images/catalogo/listones-metalicos/lm-01.jpg` | `public/images/referencias/paredes/lm-01-instalado.jpg` |
| ⏳ Pendiente | `LM-02` | `LM-02` | Listón Panel PS · Blanco con Detalle Dorado | `public/images/catalogo/listones-metalicos/lm-02.jpg` | `public/images/referencias/paredes/lm-02-instalado.jpg` |
| ⏳ Pendiente | `LM-03` | `LM-03` | Listón Panel PS · Nogal con Detalle Dorado | `public/images/catalogo/listones-metalicos/lm-03.jpg` | `public/images/referencias/paredes/lm-03-instalado.jpg` |

## 3F. Paredes — WPC Exterior (P15) — 0/1 listas

| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |
|---|---|---|---|---|---|
| ⏳ Pendiente | `P15` | `P15` | WPC Exterior 21 × 2,90 m | `public/images/prod-pared-wpc.jpg` | `public/images/referencias/paredes/wpc-exterior-instalado.jpg` |
