-- Seed oficial PVC JC CASTOR basado en Lista_de_precios_JC_Castor.docx (Cloudflare D1 / SQLite)

INSERT OR IGNORE INTO site_settings (id) VALUES (1);

-- 5 Categorías principales
INSERT OR IGNORE INTO categories (id, slug, name, description, image_url, sort_order, is_active) VALUES
  ('10000000-0000-4000-8000-000000000001', 'techos-pvc', 'Techos en PVC', 'Láminas para cielo raso, perfilería PVC de 5,95 m y estructura metálica (omega, vigueta y ángulo).', '/images/cat-techos.jpg', 1, 1),
  ('10000000-0000-4000-8000-000000000002', 'pisos', 'Pisos', 'Piso SPC rígido impermeable con sistema clic, guarda escoba y perfil finalizador.', '/images/cat-pisos.jpg', 2, 1),
  ('10000000-0000-4000-8000-000000000003', 'paredes', 'Paredes', 'Paneles WPC interior y exterior, láminas UV marmolizadas y diseño animales, panel PS y rollos decorativos.', '/images/cat-paredes.jpg', 3, 1),
  ('10000000-0000-4000-8000-000000000004', 'iluminacion', 'Iluminación', 'Paneles LED de incrustar redondos y cuadrados en 12W, 18W, 24W y línea Pastel.', '/images/cat-iluminacion.jpg', 4, 1),
  ('10000000-0000-4000-8000-000000000005', 'accesorios-perfiles', 'Accesorios y perfiles', 'Perfilería UV y WPC, cenefas, cinta dorada, tornillería, anclajes, puntillas y pegante SJ.', '/images/cat-accesorios.jpg', 5, 1);

-- Familias y referencias oficiales (Techos en PVC: 1 página por referencia TE-01..TE-10)
INSERT OR IGNORE INTO products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active) VALUES
  -- TECHOS EN PVC (10 diseños reales + Perfilería + Estructura)
  (
    '21000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-01',
    'Techo PVC Ref. TE-01 · Madera Caoba Rojizo',
    'Lámina machihembrada para cielo raso en PVC acabado madera caoba rojizo (cód. LA · Ref. TE-01).',
    'Panel liviano de PVC de doble pared con veta madera caoba cálida, resistente a la humedad, lavable y de rápida instalación sobre estructura metálica omega/vigueta. No requiere pintura ni barniz.',
    '{"Código lista":"LA","Referencia catálogo":"TE-01","Acabado":"Madera Caoba rojizo","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["100% resistente a la humedad e insectos","Acabado madera caoba sin necesidad de barniz","Compatible con cornisa, unión y perfil F de 5,95 m","Instalación rápida y limpia sin escombros"]',
    1, 1
  ),
  (
    '21000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-02',
    'Techo PVC Ref. TE-02 · Madera Roble Natural',
    'Lámina machihembrada para cielo raso en PVC acabado madera roble natural (cód. LA · Ref. TE-02).',
    'Panel de cielo raso en PVC con veta natural tipo roble claro, ideal para salas, comedores y alcobas cálidas. Lavable, liviano y de montaje rápido sobre estructura galvanizada.',
    '{"Código lista":"LA","Referencia catálogo":"TE-02","Acabado":"Madera Roble natural","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["100% resistente a la humedad e insectos","Veta madera roble luminosa y natural","Compatible con cornisa, unión y perfil F de 5,95 m","Libre de mantenimiento y pintura"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-03',
    'Techo PVC Ref. TE-03 · Blanco Ondas Cromado',
    'Lámina para cielo raso en PVC blanco con diseño ondas y ranura cromada (cód. LA · Ref. TE-03).',
    'Panel decorativo en PVC con textura de ondas suaves y finas líneas espejo cromadas que reflejan la luz LED y aportan amplitud en salas, pasillos y locales comerciales.',
    '{"Código lista":"LA","Referencia catálogo":"TE-03","Acabado":"Blanco ondas relieve cromado","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Diseño decorativo con líneas espejo cromadas","100% resistente a humedad y fácil de limpiar","Compatible con paneles LED de incrustar","Instalación seca sobre estructura omega/vigueta"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-04',
    'Techo PVC Ref. TE-04 · Blanco Brillante Liso',
    'Lámina machihembrada para cielo raso en PVC blanco brillante liso (cód. LA · Ref. TE-04).',
    'El clásico cielo raso blanco de alto brillo para máxima luminosidad en cocinas, baños, apartamentos y oficinas. Superficie lisa lavable que no se amarillea ni absorbe humedad.',
    '{"Código lista":"LA","Referencia catálogo":"TE-04","Acabado":"Blanco brillante liso","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Máxima luminosidad para cocinas, baños y salas","Superficie lisa de limpieza rápida con paño húmedo","100% impermeable y libre de hongos","Compatible con cornisa, unión y perfil F de 5,95 m"]',
    1, 1
  ),
  (
    '21000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-05',
    'Techo PVC Ref. TE-05 · Gris Veta Acuarela',
    'Lámina para cielo raso en PVC gris suave con veta madera Acuarela (cód. LA · Ref. TE-05).',
    'Panel de PVC en tono gris claro con veta orgánica suave (diseño Acuarela), ideal para espacios modernos y minimalistas que buscan textura sutil sin oscurecer el ambiente.',
    '{"Código lista":"LA","Referencia catálogo":"TE-05","Acabado":"Gris veta Acuarela","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Tono gris moderno fácil de combinar","Superficie resistente a la humedad y lavable","Instalación rápida sobre estructura metálica 2,44 m","Sin pintura ni mantenimiento periódico"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-06',
    'Techo PVC Ref. TE-06 · Gris Ranura Oscura',
    'Lámina para cielo raso en PVC gris madera con ranuras oscuras en 3 franjas (cód. LA · Ref. TE-06).',
    'Panel arquitectónico en PVC gris veteado dividido por sutiles ranuras longitudinales oscuras que generan efecto de duela contemporánea en salas, estudios y pasillos.',
    '{"Código lista":"LA","Referencia catálogo":"TE-06","Acabado":"Gris madera con ranura oscura","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Efecto visual de listones lineales modernos","100% impermeable y liviano","Fácil integración con paneles LED de incrustar","Compatible con perfilería PVC de 5,95 m"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-07',
    'Techo PVC Ref. TE-07 · Blanco Perla Veta Gris',
    'Lámina para cielo raso en PVC blanco perla con vetas grises finas (cód. LA · Ref. TE-07).',
    'Panel brillante en tono blanco perla atravesado por delicadas vetas grises diagonales, perfecto para dar un toque elegante y luminoso a alcobas, comedores y recepciones.',
    '{"Código lista":"LA","Referencia catálogo":"TE-07","Acabado":"Blanco perla veta gris","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Fondo blanco luminoso con detalle sutil marmolizado","Lavable y resistente a humedad interior","Instalación limpia sin obra húmeda","Compatible con cornisa, unión y perfil F"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-08',
    'Techo PVC Ref. TE-08 · Mármol Blanco Nube',
    'Lámina para cielo raso en PVC diseño mármol blanco con vetas nube (cód. LA · Ref. TE-08).',
    'Panel decorativo en PVC con patrón marmolizado blanco y gris nube continuo, ideal para cocinas integrales, baños modernos y áreas sociales con estética elegante.',
    '{"Código lista":"LA","Referencia catálogo":"TE-08","Acabado":"Mármol blanco nube","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Acabado marmolizado de alto impacto visual","Impermeable, ideal para baños y cocinas","No requiere pintura ni selladores","Instalación rápida sobre estructura omega/vigueta"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000009',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-09',
    'Techo PVC Ref. TE-09 · Blanco Veta Lavada',
    'Lámina para cielo raso en PVC blanco con veta madera lavada suave (cód. LA · Ref. TE-09).',
    'Panel blanco satinado con sutil veta madera lavada que conserva toda la claridad del blanco añadiendo una textura acogedora para viviendas y consultorios.',
    '{"Código lista":"LA","Referencia catálogo":"TE-09","Acabado":"Blanco veta madera lavada","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Combina luminosidad blanca con calidez sutil","100% resistente a la humedad y fácil de limpiar","Montaje seco rápido sin escombros","Compatible con perfilería PVC de 5,95 m"]',
    0, 1
  ),
  (
    '21000000-0000-4000-8000-000000000010',
    '10000000-0000-4000-8000-000000000001',
    'techo-pvc-te-10',
    'Techo PVC Ref. TE-10 · Madera Nogal Clásico',
    'Lámina machihembrada para cielo raso en PVC acabado madera nogal clásico (cód. LA · Ref. TE-10).',
    'Panel de PVC en tono nogal castaño cálido con veta madera realista, ideal para salas, terrazas cubiertas, quioscos y ambientes acogedores sin riesgo de comején ni humedad.',
    '{"Código lista":"LA","Referencia catálogo":"TE-10","Acabado":"Madera Nogal clásico","Material":"PVC rígido","Largo referencial":"5,95 m","Área aproximada":"1,49 m² / lámina"}',
    '["Estética de madera nogal libre de polilla y humedad","Lavable y sin necesidad de lacas ni barniz","Ideal para salas y terrazas cubiertas","Compatible con cornisa, unión y perfil F de 5,95 m"]',
    0, 1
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

-- Imágenes de productos (referencias instaladas a medida + diseños reales del catálogo PDF)
INSERT OR IGNORE INTO product_images (id, product_id, url, alt, sort_order, is_cover) VALUES
  -- Techos en PVC: cada referencia con su imagen instalada generada + su foto real de catálogo
  ('31100000-0000-4000-8000-000000000001', '21000000-0000-4000-8000-000000000001', '/images/referencias/techos/te-01-instalado.jpg', 'Techo PVC Ref. TE-01 Madera Caoba instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000001', '21000000-0000-4000-8000-000000000001', '/images/catalogo/techos/te-01.jpg', 'Ref. TE-01 · Madera Caoba rojizo', 1, 0),
  ('31100000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002', '/images/referencias/techos/te-02-instalado.jpg', 'Techo PVC Ref. TE-02 Madera Roble Natural instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002', '/images/catalogo/techos/te-02.jpg', 'Ref. TE-02 · Madera Roble natural', 1, 0),
  ('31100000-0000-4000-8000-000000000003', '21000000-0000-4000-8000-000000000003', '/images/referencias/techos/te-03-instalado.jpg', 'Techo PVC Ref. TE-03 Blanco Ondas Cromado instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000003', '21000000-0000-4000-8000-000000000003', '/images/catalogo/techos/te-03.jpg', 'Ref. TE-03 · Blanco ondas relieve cromado', 1, 0),
  ('31100000-0000-4000-8000-000000000004', '21000000-0000-4000-8000-000000000004', '/images/referencias/techos/te-04-instalado.jpg', 'Techo PVC Ref. TE-04 Blanco Brillante Liso instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000004', '21000000-0000-4000-8000-000000000004', '/images/catalogo/techos/te-04.jpg', 'Ref. TE-04 · Blanco brillante liso', 1, 0),
  ('31100000-0000-4000-8000-000000000005', '21000000-0000-4000-8000-000000000005', '/images/referencias/techos/te-05-instalado.jpg', 'Techo PVC Ref. TE-05 Gris Veta Acuarela instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000005', '21000000-0000-4000-8000-000000000005', '/images/catalogo/techos/te-05.jpg', 'Ref. TE-05 · Gris veta Acuarela', 1, 0),
  ('31100000-0000-4000-8000-000000000006', '21000000-0000-4000-8000-000000000006', '/images/referencias/techos/te-06-instalado.jpg', 'Techo PVC Ref. TE-06 Gris Ranura Oscura instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000006', '21000000-0000-4000-8000-000000000006', '/images/catalogo/techos/te-06.jpg', 'Ref. TE-06 · Gris madera ranura oscura', 1, 0),
  ('31100000-0000-4000-8000-000000000007', '21000000-0000-4000-8000-000000000007', '/images/referencias/techos/te-07-instalado.jpg', 'Techo PVC Ref. TE-07 Blanco Perla Veta Gris instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000007', '21000000-0000-4000-8000-000000000007', '/images/catalogo/techos/te-07.jpg', 'Ref. TE-07 · Blanco perla veta gris', 1, 0),
  ('31100000-0000-4000-8000-000000000008', '21000000-0000-4000-8000-000000000008', '/images/referencias/techos/te-08-instalado.jpg', 'Techo PVC Ref. TE-08 Mármol Blanco Nube instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000008', '21000000-0000-4000-8000-000000000008', '/images/catalogo/techos/te-08.jpg', 'Ref. TE-08 · Mármol blanco nube', 1, 0),
  ('31100000-0000-4000-8000-000000000009', '21000000-0000-4000-8000-000000000009', '/images/referencias/techos/te-09-instalado.jpg', 'Techo PVC Ref. TE-09 Blanco Veta Lavada instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000009', '21000000-0000-4000-8000-000000000009', '/images/catalogo/techos/te-09.jpg', 'Ref. TE-09 · Blanco veta lavada', 1, 0),
  ('31100000-0000-4000-8000-000000000010', '21000000-0000-4000-8000-000000000010', '/images/referencias/techos/te-10-instalado.jpg', 'Techo PVC Ref. TE-10 Madera Nogal Clásico instalado', 0, 1),
  ('31000000-0000-4000-8000-000000000010', '21000000-0000-4000-8000-000000000010', '/images/catalogo/techos/te-10.jpg', 'Ref. TE-10 · Madera Nogal clásico', 1, 0),
  ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', '/images/referencias/perfileria-techo-instalada.jpg', 'Perfilería PVC instalada en cielo raso (Cornisa, Unión y Perfil F)', 0, 1),
  ('30000000-0000-4000-8000-000000000019', '20000000-0000-4000-8000-000000000002', '/images/prod-perfiles.jpg', 'Detalle de perfilería PVC 5,95 m para techos', 1, 0),
  ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000003', '/images/referencias/estructura-metalica-instalada.jpg', 'Estructura metálica galvanizada instalada (Omega, Vigueta y Ángulo)', 0, 1),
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
  -- 1. Techos en PVC (10 referencias individuales LA-TE01 a LA-TE10)
  ('41000000-0000-4000-8000-000000000001', '21000000-0000-4000-8000-000000000001', 'LA-TE01', 'Madera', 'Caoba', '#7A3214', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002', 'LA-TE02', 'Madera', 'Roble', '#A97744', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000003', '21000000-0000-4000-8000-000000000003', 'LA-TE03', 'Relieve cromado', 'Blanco', '#E9EAE7', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000004', '21000000-0000-4000-8000-000000000004', 'LA-TE04', 'Brillante', 'Blanco', '#F6F6F4', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000005', '21000000-0000-4000-8000-000000000005', 'LA-TE05', 'Madera', 'Gris', '#AEAEAB', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000006', '21000000-0000-4000-8000-000000000006', 'LA-TE06', 'Ranura decorativa', 'Gris', '#9E9F9E', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000007', '21000000-0000-4000-8000-000000000007', 'LA-TE07', 'Brillante', 'Blanco', '#EDEDEA', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000008', '21000000-0000-4000-8000-000000000008', 'LA-TE08', 'Marmolizado', 'Blanco', '#E8E8E6', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000009', '21000000-0000-4000-8000-000000000009', 'LA-TE09', 'Madera', 'Blanco', '#EFEFED', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),
  ('41000000-0000-4000-8000-000000000010', '21000000-0000-4000-8000-000000000010', 'LA-TE10', 'Madera', 'Nogal', '#8C4B1E', 'Lámina cielo raso (5,95 m)', 5950, 250, 8, 'unit', 1.488, 10, 29000, NULL, NULL, 'available', 1, 1),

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
