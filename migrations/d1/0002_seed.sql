-- Seed oficial PVC JC CASTOR basado en Lista_de_precios_JC_Castor.docx (Cloudflare D1 / SQLite)

INSERT OR IGNORE INTO site_settings (id) VALUES (1);

-- 5 Categorías principales
INSERT OR IGNORE INTO categories (id, slug, name, description, image_url, sort_order, is_active) VALUES
  ('10000000-0000-4000-8000-000000000001', 'techos-pvc', 'Techos en PVC', 'Láminas para cielo raso, perfilería PVC de 5,95 m y estructura metálica (omega, vigueta y ángulo).', '/images/cat-techos.jpg', 1, 1),
  ('10000000-0000-4000-8000-000000000002', 'pisos', 'Pisos', 'Piso SPC rígido impermeable con sistema clic, guarda escoba y perfil finalizador.', '/images/cat-pisos.jpg', 2, 1),
  ('10000000-0000-4000-8000-000000000003', 'paredes', 'Paredes', 'Paneles WPC interior y exterior, láminas UV marmolizadas y diseño animales, panel PS y rollos decorativos.', '/images/cat-paredes.jpg', 3, 1),
  ('10000000-0000-4000-8000-000000000004', 'iluminacion', 'Iluminación', 'Paneles LED de incrustar redondos y cuadrados en 12W, 18W, 24W y línea Pastel.', '/images/cat-iluminacion.jpg', 4, 1),
  ('10000000-0000-4000-8000-000000000005', 'accesorios-perfiles', 'Accesorios y perfiles', 'Perfilería UV y WPC, cenefas, cinta dorada, tornillería, anclajes, puntillas y pegante SJ.', '/images/cat-accesorios.jpg', 5, 1);

-- 16 Familias de productos (cubren los 43 ítems oficiales de la lista de precios)
INSERT OR IGNORE INTO products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active) VALUES
  -- TECHOS EN PVC
  (
    '20000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'lamina-cielo-raso-pvc',
    'Lámina Cielo Raso PVC',
    'Lámina machihembrada en PVC para cielorrasos residenciales y comerciales (código LA).',
    'Panel liviano de PVC de doble pared resistente a la humedad, lavable y de rápida instalación sobre estructura metálica omega/vigueta. No requiere pintura ni mantenimiento.',
    '{"Código":"LA","Material":"PVC rígido","Aplicación":"Cielorraso interior","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina","Mantenimiento":"Lavable con paño húmedo"}',
    '["100% resistente a la humedad","Instalación rápida sin escombros","Compatible con cornisa, unión y perfil F de 5,95 m","Disponible al detal y por mayor"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'perfileria-pvc-techos-595',
    'Perfilería PVC para Techos 5,95 m',
    'Cornisa 5,95 m, Unión 5,95 m y Perfil F 5,95 m para remates limpios en cielo raso.',
    'Línea completa de perfiles extruidos en PVC de 5,95 m diseñados para cierres perimetrales, empalmes lineales y terminaciones exactas en cielorrasos.',
    '{"Códigos":"CO · U01 · F01","Material":"PVC extruido","Largo":"5,95 m","Aplicación":"Remates y empalmes de techo PVC"}',
    '["Cierre limpio contra muro y empalmes rectos","Largo de 5,95 m para menor desperdicio","Resistente a humedad e insectos"]',
    0, 1
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    'estructura-metalica-cielo-raso-244',
    'Estructura Metálica 2,44 m (Omega · Vigueta · Ángulo)',
    'Perfiles estructurales galvanizados de 2,44 m para armado de cielorraso en PVC.',
    'Soportería metálica liviana de acero galvanizado en tramos de 2,44 m: perfil omega, vigueta principal y ángulo perimetral.',
    '{"Códigos":"E01 · E02 · E03","Material":"Acero galvanizado","Largo":"2,44 m","Uso":"Estructura portante de cielo raso"}',
    '["Alta rigidez y bajo peso","Fácil fijación con tornillo estructura y lenteja","Resistencia a la corrosión"]',
    0, 1
  ),

  -- PAREDES
  (
    '20000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000003',
    'paneles-wpc-interior',
    'Paneles WPC Interior (Acanalado · Plana · 30×290)',
    'Revestimientos decorativos WPC para muros focales, salas de TV, alcobas y oficinas.',
    'Compuesto de madera y polímero (WPC) con encaje machihembrado oculto. Disponible en Pared WPC acanalada (P01), WPC Plana 19,5×2,90 m (P-WPC) y formato ancho WPC 30×2,90 m (PW02).',
    '{"Códigos":"P01 · P-WPC · PW02","Material":"WPC (madera-polímero)","Largo":"2,90 m","Uso":"Revestimiento interior","Instalación":"Grapas/anclajes o pegante SJ"}',
    '["Encaje oculto sin tornillos a la vista","Aporta calidez y confort acústico","Instalación seca rápida y limpia","Compatible con Perfil WPC 2,90 m (P13)"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000003',
    'wpc-exterior-21x290',
    'WPC Exterior 21 × 2,90 m',
    'Panel acanalado WPC de alta resistencia para fachadas, balcones y exteriores (P15).',
    'Revestimiento arquitectónico WPC formulado para intemperie, sol y lluvia. Ideal para fachadas, terrazas y zonas semiabiertas en Bucaramanga.',
    '{"Código":"P15","Material":"WPC grado exterior","Formato":"21 cm × 2,90 m","Área por pieza":"0,609 m²","Uso":"Exterior / Fachadas"}',
    '["Resistente a humedad, sol y lluvia","No requiere barniz ni pintura periódica","Compatible con Anclaje Exterior (E05) y Perfil WPC Exterior (P16)"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000003',
    'lamina-uv-marmolizada-122x244',
    'Lámina UV Marmolizada 1,22 × 2,44 m',
    'Lámina decorativa de alto brillo tipo mármol de 1,22 × 2,44 m para baños, cocinas y halls (P02).',
    'Lámina PVC con recubrimiento UV brillante que replica vetas de mármol natural con casi 3 m² de cobertura por unidad. Impermeable, lavable y de instalación rápida con pegante SJ y perfil UV.',
    '{"Código":"P02","Material":"PVC + película brillante UV","Formato":"1,22 × 2,44 m","Área por lámina":"2,976 m²","Resistente al agua":"Sí"}',
    '["Acabado tipo mármol de alto brillo","Cubre casi 3 m² por lámina","Impermeable para baños y cocinas","Compatible con Perfil UV 2,44 m (P05) y Cinta Dorada (P09)"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000003',
    'lamina-uv-animales',
    'Lámina UV Diseño Animales',
    'Lámina decorativa UV de alto impacto visual con diseño artístico de animales (P10).',
    'Panel decorativo UV de gran formato con acabado brillante protector para muros protagonistas en salas, locales comerciales, estudios y recepciones.',
    '{"Código":"P10","Material":"PVC recubrimiento UV","Formato":"1,22 × 2,44 m","Área referencial":"2,976 m²","Acabado":"Brillante UV"}',
    '["Diseño mural de alto impacto visual","Superficie lavable resistente a humedad","Fácil instalación sobre muro nivelado"]',
    0, 1
  ),
  (
    '20000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000003',
    'panel-ps-145x290',
    'Panel PS 14,5 × 2,90 m',
    'Panel decorativo liviano en poliestireno de alta densidad de 14,5 cm × 2,90 m (P14).',
    'Revestimiento interior en PS (poliestireno arquitectónico) ultraliviano, resistente a la humedad y de corte limpio para muros decorativos, cabeceros y recepciones.',
    '{"Código":"P14","Material":"PS (Poliestireno alta densidad)","Formato":"14,5 cm × 2,90 m","Área por pieza":"0,421 m²","Uso":"Interior"}',
    '["Muy liviano y rápido de instalar con pegante SJ","Acabado uniforme y moderno","Resistente a humedad interior"]',
    0, 1
  ),
  (
    '20000000-0000-4000-8000-000000000009',
    '10000000-0000-4000-8000-000000000003',
    'rollos-decorativos-60x3',
    'Rollos Decorativos 60 cm × 3 m (Adhesivo · WPC · Metalizado)',
    'Rollos flexibles de remodelación rápida en acabado adhesivo, WPC y GS metalizado.',
    'Solución práctica sin obra sucia para renovar muros, muebles y columnas. Disponible en Rollo Adhesivo 60×3 m (R01), Rollo WPC 60×3 m (RW01) y Rollo GS Metalizado (R02).',
    '{"Códigos":"R01 · RW01 · R02","Formato":"60 cm × 3,0 m","Cobertura por rollo":"1,80 m²","Aplicación":"Renovación rápida de muros y superficies"}',
    '["Instalación rápida sin herramientas pesadas","Cobertura de 1,80 m² por rollo","Tres líneas de textura y acabado"]',
    1, 1
  ),

  -- PISOS
  (
    '20000000-0000-4000-8000-000000000010',
    '10000000-0000-4000-8000-000000000002',
    'piso-spc-clic',
    'Piso SPC Clic (Caja 2,233 m² / nuevo 2 m²)',
    'Piso rígido impermeable de núcleo mineral con sistema clic de fácil instalación (SP01).',
    'Piso SPC (Stone Plastic Composite) resistente al agua, rayones y alto tráfico residencial o comercial. Se instala sin pegante sobre piso nivelado existente.',
    '{"Código":"SP01","Material":"SPC núcleo mineral rígido","Presentación":"Caja 2,233 m² (nuevo formato 2 m²)","Sistema":"Clic sin pegante","Impermeable":"100%"}',
    '["100% impermeable y apto para mascotas","Instalación limpia sobre piso existente","Compatible con Guarda Escoba (SP02) y Finalizador (SP03)"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000011',
    '10000000-0000-4000-8000-000000000002',
    'remates-piso-spc',
    'Remates para Piso SPC (Guarda Escoba y Finalizador)',
    'Guarda escoba (SP02) y perfil finalizador (SP03) para terminación profesional de pisos SPC.',
    'Accesorios coordinados para proteger el encuentro muro-piso y rematar transiciones en puertas, balcones y cambios de nivel.',
    '{"Códigos":"SP02 · SP03","Aplicación":"Perímetro y transiciones de piso SPC","Instalación":"Adhesivo de montaje o fijación"}',
    '["Protege la base del muro contra humedad y golpes","Remate limpio en umbrales y puertas","Acabado coordinado con piso SPC"]',
    0, 1
  ),

  -- ILUMINACIÓN
  (
    '20000000-0000-4000-8000-000000000012',
    '10000000-0000-4000-8000-000000000004',
    'paneles-led-incrustar',
    'Paneles LED de Incrustar (12W · 18W · 24W)',
    'Luminarias LED redondas y cuadradas en 12W, 18W y 24W ideales para techos en PVC.',
    'Paneles LED ultradelgados de bajo consumo y encendido instantáneo en formatos redondo y cuadrado, diseñados para instalarse directamente sobre láminas de cielo raso en PVC.',
    '{"Códigos":"IR01 · IR02 · IR03 · IC02 · IC03","Potencias":"12 W · 18 W · 24 W","Formatos":"Redonda y Cuadrada","Aplicación":"Incrustar en cielo raso PVC"}',
    '["Bajo consumo energético y luz uniforme","Diseño ultradelgado para cámaras de baja altura","Disponibles en 12W, 18W y 24W"]',
    1, 1
  ),
  (
    '20000000-0000-4000-8000-000000000013',
    '10000000-0000-4000-8000-000000000004',
    'paneles-led-pastel',
    'Paneles LED Redondos Línea Pastel (18W · 24W)',
    'Luminarias LED redondas línea Pastel en 18W y 24W con excelente relación precio-rendimiento.',
    'Alternativa económica y eficiente de iluminación LED redonda para proyectos residenciales, remodelaciones y obras de gran volumen.',
    '{"Códigos":"IR02 Pastel · IR01 Pastel","Potencias":"18 W · 24 W","Formato":"Redonda Pastel","Aplicación":"Cielorrasos en PVC"}',
    '["Excelente rendimiento para obra y vivienda","Instalación rápida en panel PVC","Disponibles en 18W y 24W"]',
    0, 1
  ),

  -- ACCESORIOS Y PERFILES
  (
    '20000000-0000-4000-8000-000000000014',
    '10000000-0000-4000-8000-000000000005',
    'perfileria-remates-pared-uv-wpc',
    'Perfilería y Remates para Pared (UV · WPC · Cenefa · Cinta)',
    'Perfil UV 2,44 m, Cenefa, Perfil WPC 2,90 m, Perfil WPC Exterior y Cinta Dorada × 1,5 cm.',
    'Accesorios de terminación arquitectónica para empalmes, esquinas y bordes de láminas UV marmolizadas y paneles WPC de interior y exterior.',
    '{"Códigos":"P05 · P06 · P09 · P13 · P16","Aplicación":"Remates de láminas UV y paneles WPC","Medidas":"2,44 m · 2,90 m · Cinta 1,5 cm"}',
    '["Acabado arquitectónico en bordes y uniones","Opciones para interior y exterior","Cinta dorada decorativa de 1,5 cm para detalles"]',
    0, 1
  ),
  (
    '20000000-0000-4000-8000-000000000015',
    '10000000-0000-4000-8000-000000000005',
    'tornilleria-anclajes-fijacion',
    'Tornillería, Anclajes y Puntillas',
    'Tornillo lenteja, estructura, autoperforante, anclajes interior/exterior y puntillas.',
    'Fijaciones completas para el montaje seguro de estructura metálica, láminas PVC y paneles WPC. Disponible por unidad, bolsa o caja (consultar precio de caja/bolsa por WhatsApp).',
    '{"Códigos":"T01 · T02 · T03 · E04 · E05 · PU","Aplicación":"Fijación de techos PVC y muros WPC","Presentaciones":"Unidad · Bolsa · Caja"}',
    '["Todo lo necesario para instalar en un solo pedido","Anclajes específicos para WPC interior y exterior","Tornillería galvanizada de alta fijación"]',
    0, 1
  ),
  (
    '20000000-0000-4000-8000-000000000016',
    '10000000-0000-4000-8000-000000000005',
    'pegante-sj',
    'Pegante SJ de Montaje',
    'Adhesivo de alta adherencia para instalación de láminas UV, paneles WPC, PS y remates (PG).',
    'Pegante de montaje recomendado por PVC JC CASTOR para fijar láminas UV marmolizadas, paneles PS, WPC y guarda escobas de forma firme y limpia.',
    '{"Código":"PG","Aplicación":"Láminas UV, WPC, PS, guarda escobas y perfiles","Tipo":"Adhesivo de montaje"}',
    '["Fuerte agarre inicial sobre muros nivelados","Ideal para obra seca sin perforaciones","Indispensable para láminas UV y panel PS"]',
    1, 1
  );

-- Imágenes de productos (renders arquitectónicos optimizados)
INSERT OR IGNORE INTO product_images (id, product_id, url, alt, sort_order, is_cover) VALUES
  ('30000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', '/images/prod-techo-blanco.jpg', 'Lámina Cielo Raso PVC blanco', 0, 1),
  ('30000000-0000-4000-8000-000000000017', '20000000-0000-4000-8000-000000000001', '/images/prod-techo-nogal.jpg', 'Lámina Cielo Raso PVC acabado madera', 1, 0),
  ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', '/images/prod-perfiles.jpg', 'Perfilería PVC para Techos 5,95 m', 0, 1),
  ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000003', '/images/cat-accesorios.jpg', 'Estructura Metálica 2,44 m Omega Vigueta Ángulo', 0, 1),
  ('30000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000004', '/images/prod-pared-wpc.jpg', 'Paneles WPC Interior acanalados', 0, 1),
  ('30000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000005', '/images/prod-techo-nogal.jpg', 'WPC Exterior 21 x 2,90 m', 0, 1),
  ('30000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000006', '/images/prod-marmol-uv.jpg', 'Lámina UV Marmolizada 1,22 x 2,44 m', 0, 1),
  ('30000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000007', '/images/cat-paredes.jpg', 'Lámina UV Diseño Animales', 0, 1),
  ('30000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000008', '/images/prod-pared-wpc.jpg', 'Panel PS 14,5 x 2,90 m', 0, 1),
  ('30000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000009', '/images/cat-paredes.jpg', 'Rollos Decorativos 60 x 3 m', 0, 1),
  ('30000000-0000-4000-8000-000000000010', '20000000-0000-4000-8000-000000000010', '/images/prod-piso-spc.jpg', 'Piso SPC Clic 2,233 m2', 0, 1),
  ('30000000-0000-4000-8000-000000000018', '20000000-0000-4000-8000-000000000010', '/images/cat-pisos.jpg', 'Piso SPC instalado', 1, 0),
  ('30000000-0000-4000-8000-000000000011', '20000000-0000-4000-8000-000000000011', '/images/cat-pisos.jpg', 'Guarda Escoba y Finalizador Piso SPC', 0, 1),
  ('30000000-0000-4000-8000-000000000012', '20000000-0000-4000-8000-000000000012', '/images/prod-led-panel.jpg', 'Paneles LED de Incrustar 12W 18W 24W', 0, 1),
  ('30000000-0000-4000-8000-000000000013', '20000000-0000-4000-8000-000000000013', '/images/cat-iluminacion.jpg', 'Paneles LED Redondos Línea Pastel', 0, 1),
  ('30000000-0000-4000-8000-000000000014', '20000000-0000-4000-8000-000000000014', '/images/cat-accesorios.jpg', 'Perfilería y Remates para Pared UV y WPC', 0, 1),
  ('30000000-0000-4000-8000-000000000015', '20000000-0000-4000-8000-000000000015', '/images/prod-perfiles.jpg', 'Tornillería, Anclajes y Puntillas', 0, 1),
  ('30000000-0000-4000-8000-000000000016', '20000000-0000-4000-8000-000000000016', '/images/cat-accesorios.jpg', 'Pegante SJ de Montaje', 0, 1);

-- 43 Variantes / SKUs oficiales de Lista_de_precios_JC_Castor.docx
INSERT OR IGNORE INTO product_variants (id, product_id, sku, finish, color, color_hex, format, length_mm, width_mm, thickness_mm, sale_unit, coverage_m2_per_unit, units_per_box, price_retail, price_wholesale, wholesale_min_qty, stock_status, is_active, sort_order) VALUES
  -- 1. Lámina Cielo Raso PVC (1)
  ('40000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'LA', 'PVC Estándar', 'Consultar diseños', '#F4F4F2', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),

  -- 2. Perfilería PVC Techos 5,95 m (3)
  ('40000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', 'CO', 'Cornisa', 'Blanco / Madera', '#F4F4F2', 'Cornisa 5,95 m', 5950, 40, NULL, 'unit', NULL, NULL, 14000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000002', 'U01', 'Unión H', 'Blanco / Madera', '#EAEAE6', 'Unión 5,95 m', 5950, 35, NULL, 'unit', NULL, NULL, 18000, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000002', 'F01', 'Perfil F', 'Blanco / Madera', '#E2E2DD', 'Perfil F 5,95 m', 5950, 35, NULL, 'unit', NULL, NULL, 18000, NULL, NULL, 'available', 1, 3),

  -- 3. Estructura Metálica 2,44 m (3)
  ('40000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000003', 'E01', 'Galvanizado', 'Acero', '#A7B0BC', 'Omega 2,44 m', 2440, NULL, NULL, 'unit', NULL, NULL, 3800, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000003', 'E02', 'Galvanizado', 'Acero', '#9AA3AF', 'Vigueta 2,44 m', 2440, NULL, NULL, 'unit', NULL, NULL, 3800, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000003', 'E03', 'Galvanizado', 'Acero', '#8E97A4', 'Ángulo 2,44 m', 2440, NULL, NULL, 'unit', NULL, NULL, 3000, NULL, NULL, 'available', 1, 3),

  -- 4. Paneles WPC Interior (3)
  ('40000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000004', 'P01', 'WPC Acanalado', 'Madera / Tonos surtidos', '#7C4B27', 'Pared WPC 16 × 2,90 m', 2900, 160, 24, 'unit', 0.464, NULL, 25000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000004', 'P-WPC', 'WPC Plana', 'Madera / Tonos surtidos', '#9A653A', 'WPC Plana 19,5 × 2,90 m', 2900, 195, NULL, 'unit', 0.566, NULL, 30000, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000010', '20000000-0000-4000-8000-000000000004', 'PW02', 'WPC Formato Ancho', 'Madera / Tonos surtidos', '#6B3F1F', 'WPC 30 × 2,90 m', 2900, 300, NULL, 'unit', 0.870, NULL, 35000, NULL, NULL, 'available', 1, 3),

  -- 5. WPC Exterior (1)
  ('40000000-0000-4000-8000-000000000011', '20000000-0000-4000-8000-000000000005', 'P15', 'WPC Exterior', 'Madera exterior', '#6D4120', 'WPC Exterior 21 × 2,90 m', 2900, 210, NULL, 'unit', 0.609, NULL, 85000, NULL, NULL, 'available', 1, 1),

  -- 6. Lámina UV Marmolizada (1)
  ('40000000-0000-4000-8000-000000000012', '20000000-0000-4000-8000-000000000006', 'P02', 'Mármol UV Brillante', 'Vetas surtidas', '#ECECE9', 'UV Marmolizada 1,22 × 2,44 m', 2440, 1220, 3, 'unit', 2.976, NULL, 110000, NULL, NULL, 'available', 1, 1),

  -- 7. Lámina UV Animales (1)
  ('40000000-0000-4000-8000-000000000013', '20000000-0000-4000-8000-000000000007', 'P10', 'UV Decorativo', 'Diseño Animales', '#262A31', 'UV Animales 1,22 × 2,44 m', 2440, 1220, 3, 'unit', 2.976, NULL, 230000, NULL, NULL, 'available', 1, 1),

  -- 8. Panel PS (1)
  ('40000000-0000-4000-8000-000000000014', '20000000-0000-4000-8000-000000000008', 'P14', 'PS Decorativo', 'Tonos surtidos', '#B4885A', 'Panel PS 14,5 × 2,90 m', 2900, 145, NULL, 'unit', 0.421, NULL, 28000, NULL, NULL, 'available', 1, 1),

  -- 9. Rollos Decorativos 60 × 3 m (3)
  ('40000000-0000-4000-8000-000000000015', '20000000-0000-4000-8000-000000000009', 'R01', 'Adhesivo', 'Diseños surtidos', '#D6D6D3', 'Rollo Adhesivo 60 cm × 3 m', 3000, 600, NULL, 'unit', 1.800, NULL, 60000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000016', '20000000-0000-4000-8000-000000000009', 'RW01', 'WPC Flexible', 'Madera', '#8B5A32', 'Rollo WPC 60 cm × 3 m', 3000, 600, NULL, 'unit', 1.800, NULL, 70000, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000017', '20000000-0000-4000-8000-000000000009', 'R02', 'GS Metalizado', 'Metalizado', '#B8C0CA', 'Rollo GS Metalizado 60 cm × 3 m', 3000, 600, NULL, 'unit', 1.800, NULL, 90000, NULL, NULL, 'available', 1, 3),

  -- 10. Piso SPC Clic (1)
  ('40000000-0000-4000-8000-000000000018', '20000000-0000-4000-8000-000000000010', 'SP01', 'Madera SPC', 'Tonos surtidos', '#9A724E', 'Caja 2,233 m² (nuevo formato 2 m²)', 1220, 180, 4, 'box', 2.233, NULL, 134000, NULL, NULL, 'available', 1, 1),

  -- 11. Remates Piso SPC (2)
  ('40000000-0000-4000-8000-000000000019', '20000000-0000-4000-8000-000000000011', 'SP02', 'Guarda Escoba', 'Coordinado SPC', '#7C5A3B', 'Guarda Escoba', NULL, NULL, NULL, 'unit', NULL, NULL, 28000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000020', '20000000-0000-4000-8000-000000000011', 'SP03', 'Finalizador', 'Coordinado SPC', '#6D4C30', 'Finalizador', NULL, NULL, NULL, 'unit', NULL, NULL, 25000, NULL, NULL, 'available', 1, 2),

  -- 12. Paneles LED de Incrustar (6)
  ('40000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000012', 'IR03', 'Redonda 12W', 'Luz blanca', '#F4F7FF', 'LED 12W Redonda', NULL, NULL, 12, 'unit', NULL, NULL, 10000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000022', '20000000-0000-4000-8000-000000000012', 'IC03', 'Cuadrada 12W', 'Luz blanca', '#F4F7FF', 'LED 12W Cuadrada', NULL, NULL, 12, 'unit', NULL, NULL, 12000, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000023', '20000000-0000-4000-8000-000000000012', 'IR02', 'Redonda 18W', 'Luz blanca', '#F4F7FF', 'LED 18W Redonda', NULL, NULL, 12, 'unit', NULL, NULL, 12000, NULL, NULL, 'available', 1, 3),
  ('40000000-0000-4000-8000-000000000024', '20000000-0000-4000-8000-000000000012', 'IC02-18W', 'Cuadrada 18W', 'Luz blanca', '#F4F7FF', 'LED 18W Cuadrada (cód. IC02)', NULL, NULL, 12, 'unit', NULL, NULL, 14000, NULL, NULL, 'available', 1, 4),
  ('40000000-0000-4000-8000-000000000025', '20000000-0000-4000-8000-000000000012', 'IR01', 'Redonda 24W', 'Luz blanca', '#F4F7FF', 'LED 24W Redonda', NULL, NULL, 12, 'unit', NULL, NULL, 22000, NULL, NULL, 'available', 1, 5),
  ('40000000-0000-4000-8000-000000000026', '20000000-0000-4000-8000-000000000012', 'IC02-24W', 'Cuadrada 24W', 'Luz blanca', '#F4F7FF', 'LED 24W Cuadrada (cód. IC02)', NULL, NULL, 12, 'unit', NULL, NULL, 22000, NULL, NULL, 'available', 1, 6),

  -- 13. Paneles LED Línea Pastel (2)
  ('40000000-0000-4000-8000-000000000027', '20000000-0000-4000-8000-000000000013', 'IR02-PASTEL', 'Redonda Pastel 18W', 'Luz LED Pastel', '#FFF3D6', 'LED 18W Redonda Pastel (cód. IR02)', NULL, NULL, 12, 'unit', NULL, NULL, 10000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000028', '20000000-0000-4000-8000-000000000013', 'IR01-PASTEL', 'Redonda Pastel 24W', 'Luz LED Pastel', '#FFF3D6', 'LED 24W Redonda Pastel (cód. IR01)', NULL, NULL, 12, 'unit', NULL, NULL, 15000, NULL, NULL, 'available', 1, 2),

  -- 14. Perfilería y Remates para Pared UV y WPC (5)
  ('40000000-0000-4000-8000-000000000029', '20000000-0000-4000-8000-000000000014', 'P05', 'Perfil UV', 'Metálico / PVC', '#C68A38', 'Perfil UV 2,44 m', 2440, NULL, NULL, 'unit', NULL, NULL, 18000, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000030', '20000000-0000-4000-8000-000000000014', 'P06', 'Cenefa', 'Decorativa', '#D6D6D3', 'Cenefa', NULL, NULL, NULL, 'unit', NULL, NULL, 18000, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000014', 'P13', 'Perfil WPC', 'Interior', '#7C4B27', 'Perfil WPC 2,90 m', 2900, NULL, NULL, 'unit', NULL, NULL, 18000, NULL, NULL, 'available', 1, 3),
  ('40000000-0000-4000-8000-000000000032', '20000000-0000-4000-8000-000000000014', 'P16', 'Perfil WPC Exterior', 'Exterior', '#5C3416', 'Perfil WPC Exterior', 2900, NULL, NULL, 'unit', NULL, NULL, 35000, NULL, NULL, 'available', 1, 4),
  ('40000000-0000-4000-8000-000000000033', '20000000-0000-4000-8000-000000000014', 'P09', 'Cinta Dorada', 'Dorado', '#D8A14B', 'Cinta Dorada × 1,5 cm', NULL, 15, NULL, 'unit', NULL, NULL, 25000, NULL, NULL, 'available', 1, 5),

  -- 15. Tornillería, Anclajes y Puntillas (9)
  ('40000000-0000-4000-8000-000000000034', '20000000-0000-4000-8000-000000000015', 'T01', 'Tornillo Lenteja', 'Acero', '#8E97A4', 'Tornillo Lenteja (unidad)', NULL, NULL, NULL, 'unit', NULL, NULL, 50, NULL, NULL, 'available', 1, 1),
  ('40000000-0000-4000-8000-000000000035', '20000000-0000-4000-8000-000000000015', 'T01-CAJA', 'Tornillo Lenteja', 'Acero', '#8E97A4', 'Tornillo Lenteja - Caja (cód. T01)', NULL, NULL, NULL, 'box', NULL, NULL, NULL, NULL, NULL, 'available', 1, 2),
  ('40000000-0000-4000-8000-000000000036', '20000000-0000-4000-8000-000000000015', 'T02', 'Tornillo Estructura', 'Acero', '#7C8592', 'Tornillo Estructura (unidad)', NULL, NULL, NULL, 'unit', NULL, NULL, 50, NULL, NULL, 'available', 1, 3),
  ('40000000-0000-4000-8000-000000000037', '20000000-0000-4000-8000-000000000015', 'T02-CAJA', 'Tornillo Estructura', 'Acero', '#7C8592', 'Tornillo Estructura - Caja (cód. T02)', NULL, NULL, NULL, 'box', NULL, NULL, NULL, NULL, NULL, 'available', 1, 4),
  ('40000000-0000-4000-8000-000000000038', '20000000-0000-4000-8000-000000000015', 'T03', 'Autoperforante', 'Acero', '#6D7682', 'Tornillo Autoperforante', NULL, NULL, NULL, 'pack', NULL, NULL, 3800, NULL, NULL, 'available', 1, 5),
  ('40000000-0000-4000-8000-000000000039', '20000000-0000-4000-8000-000000000015', 'E04', 'Anclaje WPC', 'Acero', '#A7B0BC', 'Anclaje (unidad)', NULL, NULL, NULL, 'unit', NULL, NULL, 1000, NULL, NULL, 'available', 1, 6),
  ('40000000-0000-4000-8000-000000000040', '20000000-0000-4000-8000-000000000015', 'E04-BOLSA', 'Anclaje WPC', 'Acero', '#A7B0BC', 'Anclaje Bolsa (cód. E04)', NULL, NULL, NULL, 'pack', NULL, NULL, NULL, NULL, NULL, 'available', 1, 7),
  ('40000000-0000-4000-8000-000000000041', '20000000-0000-4000-8000-000000000015', 'E05', 'Anclaje Exterior', 'Inoxidable', '#949EA9', 'Anclaje Exterior', NULL, NULL, NULL, 'unit', NULL, NULL, 1000, NULL, NULL, 'available', 1, 8),
  ('40000000-0000-4000-8000-000000000042', '20000000-0000-4000-8000-000000000015', 'PU', 'Puntillas', 'Acero', '#5F6773', 'Puntillas', NULL, NULL, NULL, 'pack', NULL, NULL, 11000, NULL, NULL, 'available', 1, 9),

  -- 16. Pegante SJ (1)
  ('40000000-0000-4000-8000-000000000043', '20000000-0000-4000-8000-000000000016', 'PG', 'Adhesivo montaje', 'SJ', '#E86A17', 'Pegante SJ', NULL, NULL, NULL, 'unit', NULL, NULL, 20000, NULL, NULL, 'available', 1, 1);
