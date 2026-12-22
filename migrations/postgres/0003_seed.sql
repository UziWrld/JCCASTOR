-- Seed inicial PVC JC CASTOR (PostgreSQL)
insert into site_settings (id) values (1) on conflict (id) do nothing;

insert into categories (id, slug, name, description, image_url, sort_order, is_active) values
  ('10000000-0000-4000-8000-000000000001', 'techos-pvc', 'Techos en PVC', 'Paneles machihembrados livianos, resistentes a la humedad y de rápida instalación para cielorrasos.', '/images/cat-techos.svg', 1, true),
  ('10000000-0000-4000-8000-000000000002', 'pisos', 'Pisos', 'Pisos SPC rígidos y vinílicos de alto tráfico, impermeables y con sistema clic de fácil instalación.', '/images/cat-pisos.svg', 2, true),
  ('10000000-0000-4000-8000-000000000003', 'paredes', 'Paredes', 'Paneles acanalados WPC y láminas tipo mármol UV para revestimientos interiores modernos.', '/images/cat-paredes.svg', 3, true),
  ('10000000-0000-4000-8000-000000000004', 'iluminacion', 'Iluminación', 'Paneles LED de incrustar, perfiles lineales y luminarias para cielorrasos en PVC.', '/images/cat-iluminacion.svg', 4, true),
  ('10000000-0000-4000-8000-000000000005', 'accesorios-perfiles', 'Accesorios y perfiles', 'Cornisas, uniones H, esquineros, ángulos, adhesivos y herrajes para acabados profesionales.', '/images/cat-accesorios.svg', 5, true)
on conflict (slug) do nothing;

-- Productos destacados y base
insert into products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active) values
  (
    '20000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'panel-cielo-raso-pvc-blanco-8mm',
    'Panel Cielo Raso PVC Blanco 8 mm',
    'Lámina machihembrada blanca mate/brillante de 25 cm × 6 m ideal para salas, oficinas y cocinas.',
    'Panel de PVC rígido de doble pared con cámara de aire interna que mejora el aislamiento térmico y acústico. No se pudre, no requiere pintura y resiste la humedad.',
    '{"Material":"PVC virgen 100%","Espesor":"8 mm","Ancho útil":"25 cm","Largo":"6.0 m","Área por panel":"1.5 m²","Mantenimiento":"Lavable con paño húmedo"}'::jsonb,
    array['100% resistente a la humedad','Fácil limpieza sin pintura','Ignífugo y libre de termitas','Instalación rápida en estructura metálica'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'panel-cielo-raso-pvc-madera-nogal',
    'Panel Cielo Raso PVC Madera Nogal',
    'Acabado imitación madera con textura cálida para cielorrasos residenciales y comerciales.',
    'Combina la estética de la madera natural con la durabilidad del PVC. Ideal para balcones techados, salas, restaurantes y oficinas en Bucaramanga.',
    '{"Material":"PVC laminado UV","Espesor":"8 mm","Ancho útil":"25 cm","Largo":"6.0 m","Área por panel":"1.5 m²","Acabado":"Veteado madera"}'::jsonb,
    array['Acabado cálido sin barniz','No se deforma con el calor o humedad','Peso liviano para estructuras rápidas','Compatible con perfiles PVC JC Castor'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000003',
    'panel-acanalado-wpc-interior',
    'Panel Acanalado WPC Fluted Interior',
    'Listones decorativos acanalados de 16 cm × 2.9 m para muros de TV, recepciones y alcobas.',
    'Revestimiento arquitectónico de madera y polímero compuesto (WPC) con encaje machihembrado oculto. Aporta ritmo visual y mejora el confort acústico del espacio.',
    '{"Material":"WPC (compuesto madera-PVC)","Ancho":"16 cm","Largo":"2.9 m","Área por pieza":"0.464 m²","Instalación":"Grapas o adhesivo de montaje","Uso":"Interior"}'::jsonb,
    array['Encaje invisible entre paneles','Alta densidad y acabado premium','Instalación limpia sin escombros','Ideal para cabeceros y muros focales'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000003',
    'lamina-pvc-marmol-uv',
    'Lámina PVC Tipo Mármol UV 1.22 × 2.44 m',
    'Lámina de alto brillo con vetas tipo mármol para paredes de baños, cocinas y halls.',
    'Lámina decorativa de 3 mm de espesor con película protectora UV de alto brillo. Se corta fácilmente con caladora o bisturí industrial y se instala directo sobre muros nivelados.',
    '{"Material":"PVC + Carbonato de calcio","Espesor":"3 mm","Formato":"1.22 × 2.44 m","Área por lámina":"2.976 m²","Acabado":"Brillante UV","Resistente al agua":"Sí"}'::jsonb,
    array['Aspecto de mármol natural a menor costo','Impermeable y apta para zonas húmedas','Cobertura de casi 3 m² por lámina','Fácil limpieza'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000002',
    'piso-spc-clic-4mm-roble',
    'Piso SPC Clic 4 mm Alto Tráfico',
    'Piso rígido de núcleo mineral impermeable con sistema clic. Venta por caja de 2.2 m².',
    'Piso SPC (Stone Plastic Composite) resistente a rayones, humedad e impactos. Incorpora manta acústica EVA en base para mayor confort al caminar y reducción de ruido.',
    '{"Material":"SPC núcleo rígido","Espesor":"4 mm + 1 mm EVA","Capa de uso":"0.3 mm","Sistema":"Uniclic","Cobertura caja":"2.2 m²","Tráfico":"Residencial pesado / Comercial moderado"}'::jsonb,
    array['100% impermeable','No requiere pegante','Estable frente a cambios de temperatura','Manta acústica integrada'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000004',
    'panel-led-incrustar-redondo',
    'Panel LED de Incrustar Ultradelgado',
    'Luminaria LED redonda con driver incluido en luz blanca fría y cálida para techos PVC.',
    'Diseño ultradelgado ideal para cielo raso en PVC con espacio reducido de cámara. Alto rendimiento lumínico, bajo consumo energético y encendido instantáneo.',
    '{"Potencia":"18 W / 24 W","Voltaje":"85–265 V","Ángulo de apertura":"120°","Vida útil":"25.000 h","Driver":"Incluido","Instalación":"Incrustar con resortes"}'::jsonb,
    array['Bajo consumo energético','Fácil instalación en panel PVC','Sin parpadeo','Disponible en luz fría y cálida'],
    true, true
  ),
  (
    '20000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000005',
    'cornisa-perimetral-pvc',
    'Cornisa Perimetral PVC 6 m',
    'Perfil de remate perimetral que cubre el borde del panel en encuentros con la pared.',
    'Terminación limpia y rápida para techos en PVC. Disponible en acabados blanco y tonos madera que combinan exactamente con nuestros paneles.',
    '{"Material":"PVC extruido","Largo":"6.0 m","Compatibilidad":"Paneles 7–10 mm","Color":"Blanco / Madera"}'::jsonb,
    array['Acabado limpio en bordes','Resistente a la humedad','Corte sencillo'],
    false, true
  ),
  (
    '20000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000005',
    'perfil-union-h-pvc',
    'Perfil Unión H PVC 6 m',
    'Perfil conector para unir paneles de PVC de forma lineal en tramos amplios.',
    'Permite empalmar paneles de cielo raso con alineación precisa y acabado discreto. Recomendado para salones, bodegas y áreas comerciales extensas.',
    '{"Material":"PVC extruido","Largo":"6.0 m","Compatibilidad":"Paneles 8 mm","Aplicación":"Empalme lineal"}'::jsonb,
    array['Unión firme y alineada','Coincidencia cromática con paneles','Instalación rápida'],
    false, true
  ),
  (
    '20000000-0000-4000-8000-000000000009',
    '10000000-0000-4000-8000-000000000005',
    'kit-perfiles-alum-marmol',
    'Perfilería de Aluminio para Mármol UV',
    'Remates T, esquina externa e interna en aluminio anodizado para láminas UV (cotizar medida).',
    'Perfiles metálicos decorativos para dar un cierre de alta precisión a láminas de mármol UV y paneles WPC. El precio varía según acabado y perfil.',
    '{"Material":"Aluminio anodizado","Largo":"2.44 m / 2.9 m","Acabados":"Dorado, Negro, Plata","Uso":"Revestimientos UV y WPC"}'::jsonb,
    array['Alta resistencia al desgaste','Acabado arquitectónico','Consulta disponibilidad por perfil'],
    false, true
  )
on conflict (slug) do nothing;

-- Imágenes
insert into product_images (id, product_id, url, alt, sort_order, is_cover) values
  ('30000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', '/images/prod-techo-blanco.svg', 'Panel Cielo Raso PVC Blanco 8 mm', 0, true),
  ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', '/images/prod-techo-nogal.svg', 'Panel Cielo Raso PVC Madera Nogal', 0, true),
  ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000003', '/images/prod-pared-wpc.svg', 'Panel Acanalado WPC Fluted Interior', 0, true),
  ('30000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000004', '/images/prod-marmol-uv.svg', 'Lámina PVC Tipo Mármol UV 1.22 x 2.44 m', 0, true),
  ('30000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000005', '/images/prod-piso-spc.svg', 'Piso SPC Clic 4 mm Alto Tráfico', 0, true),
  ('30000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000006', '/images/prod-led-panel.svg', 'Panel LED de Incrustar Ultradelgado', 0, true),
  ('30000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000007', '/images/prod-perfiles.svg', 'Cornisa Perimetral PVC 6 m', 0, true),
  ('30000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000008', '/images/prod-perfiles.svg', 'Perfil Unión H PVC 6 m', 0, true),
  ('30000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000009', '/images/prod-perfiles.svg', 'Perfilería de Aluminio para Mármol UV', 0, true)
on conflict (id) do nothing;

-- Variantes
insert into product_variants (id, product_id, sku, finish, color, color_hex, format, length_mm, width_mm, thickness_mm, sale_unit, coverage_m2_per_unit, units_per_box, price_retail, price_wholesale, wholesale_min_qty, stock_status, is_active, sort_order) values
  ('40000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'TECH-BL-25X600', 'Mate', 'Blanco', '#F4F4F2', 'Panel 25 cm × 6 m', 6000, 250, 8, 'unit', 1.500, 10, 38000, 34500, 10, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000001', 'TECH-BB-25X600', 'Brillante', 'Blanco', '#FFFFFF', 'Panel 25 cm × 6 m', 6000, 250, 8, 'unit', 1.500, 10, 39500, 36000, 10, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000002', 'TECH-NG-25X600', 'Madera nogal', 'Nogal', '#6D4120', 'Panel 25 cm × 6 m', 6000, 250, 8, 'unit', 1.500, 10, 46000, 42000, 10, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000002', 'TECH-RB-25X600', 'Madera roble', 'Roble claro', '#B4885A', 'Panel 25 cm × 6 m', 6000, 250, 8, 'unit', 1.500, 10, 46000, 42000, 10, 'low', true, 2),
  ('40000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000003', 'WPC-NG-16X290', 'Madera nogal', 'Nogal', '#7C4B27', 'Listón 16 cm × 2.9 m', 2900, 160, 24, 'unit', 0.464, 14, 42000, 38000, 14, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000003', 'WPC-TK-16X290', 'Madera teca', 'Teca', '#A66F3F', 'Listón 16 cm × 2.9 m', 2900, 160, 24, 'unit', 0.464, 14, 42000, 38000, 14, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000003', 'WPC-GR-16X290', 'Mate', 'Gris carbón', '#383C44', 'Listón 16 cm × 2.9 m', 2900, 160, 24, 'unit', 0.464, 14, 44000, 39500, 14, 'on_request', true, 3),
  ('40000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000004', 'MARM-BL-122X244', 'Mármol blanco', 'Blanco veta gris', '#ECECE9', 'Lámina 1.22 × 2.44 m', 2440, 1220, 3, 'unit', 2.976, null, 138000, 124000, 5, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000004', 'MARM-NG-122X244', 'Mármol negro', 'Negro veta dorada', '#1D1E22', 'Lámina 1.22 × 2.44 m', 2440, 1220, 3, 'unit', 2.976, null, 145000, 130000, 5, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000010', '20000000-0000-4000-8000-000000000005', 'SPC-RB-4MM', 'Madera roble', 'Roble natural', '#9A724E', 'Caja 2.2 m² (10 tablas)', 1220, 180, 4, 'box', 2.200, 10, 189000, 172000, 8, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000011', '20000000-0000-4000-8000-000000000005', 'SPC-GR-4MM', 'Madera ceniza', 'Gris ceniza', '#8B8E91', 'Caja 2.2 m² (10 tablas)', 1220, 180, 4, 'box', 2.200, 10, 189000, 172000, 8, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000012', '20000000-0000-4000-8000-000000000006', 'LED-18W-6500K', 'Mate', 'Blanco frío 6500K', '#F4F7FF', 'Redondo 18 W Ø 22 cm', 220, 220, 12, 'unit', null, null, 24000, 19500, 12, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000013', '20000000-0000-4000-8000-000000000006', 'LED-18W-3000K', 'Mate', 'Blanco cálido 3000K', '#FFF1CC', 'Redondo 18 W Ø 22 cm', 220, 220, 12, 'unit', null, null, 24000, 19500, 12, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000014', '20000000-0000-4000-8000-000000000006', 'LED-24W-6500K', 'Mate', 'Blanco frío 6500K', '#F4F7FF', 'Redondo 24 W Ø 30 cm', 300, 300, 12, 'unit', null, null, 34000, 29000, 12, 'available', true, 3),
  ('40000000-0000-4000-8000-000000000015', '20000000-0000-4000-8000-000000000007', 'CORN-BL-6M', 'Mate', 'Blanco', '#F4F4F2', 'Perfil 6 m', 6000, 40, null, 'unit', null, null, 18000, 15500, 10, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000016', '20000000-0000-4000-8000-000000000007', 'CORN-NG-6M', 'Madera nogal', 'Nogal', '#6D4120', 'Perfil 6 m', 6000, 40, null, 'unit', null, null, 22000, 19000, 10, 'available', true, 2),
  ('40000000-0000-4000-8000-000000000017', '20000000-0000-4000-8000-000000000008', 'UNIH-BL-6M', 'Mate', 'Blanco', '#F4F4F2', 'Perfil 6 m', 6000, 35, null, 'unit', null, null, 17000, 14500, 10, 'available', true, 1),
  ('40000000-0000-4000-8000-000000000018', '20000000-0000-4000-8000-000000000009', 'ALUM-UV-CONSULTA', 'Anodizado', 'Dorado / Negro / Plata', '#C68A38', 'Perfil 2.44 m / 2.9 m', 2440, 12, 3, 'unit', null, null, null, null, null, 'on_request', true, 1)
on conflict (sku) do nothing;
