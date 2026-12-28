/* global process, console */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");

const CAT = {
  techos: "10000000-0000-4000-8000-000000000001",
  pisos: "10000000-0000-4000-8000-000000000002",
  paredes: "10000000-0000-4000-8000-000000000003",
  iluminacion: "10000000-0000-4000-8000-000000000004",
  accesorios: "10000000-0000-4000-8000-000000000005",
};

const CATEGORIES = [
  {
    id: CAT.techos,
    slug: "techos-pvc",
    name: "Techos en PVC",
    description:
      "10 diseños reales de cielo raso en PVC (Ref. TE-01 a TE-10), perfilería PVC de 5,95 m y estructura metálica 2,44 m.",
    imageUrl: "/images/cat-techos.jpg",
    sortOrder: 1,
  },
  {
    id: CAT.pisos,
    slug: "pisos",
    name: "Pisos",
    description:
      "11 referencias de Piso SPC clic impermeable (SP-01 a SP-11), 9 zócalos PVC (ZC-01 a ZC-09) y 6 perfiles de transición (PT-01 a PT-06).",
    imageUrl: "/images/cat-pisos.jpg",
    sortOrder: 2,
  },
  {
    id: CAT.paredes,
    slug: "paredes",
    name: "Paredes",
    description:
      "Láminas UV marmolizadas y murales (27 refs), lamas WPC interior (23 refs), rollos 60×3 m (21 refs), listones metálicos, panel PS y WPC exterior.",
    imageUrl: "/images/cat-paredes.jpg",
    sortOrder: 3,
  },
  {
    id: CAT.iluminacion,
    slug: "iluminacion",
    name: "Iluminación",
    description:
      "Paneles LED de incrustar redondos y cuadrados en 12W, 18W, 24W y línea Pastel.",
    imageUrl: "/images/cat-iluminacion.jpg",
    sortOrder: 4,
  },
  {
    id: CAT.accesorios,
    slug: "accesorios-perfiles",
    name: "Accesorios y perfiles",
    description:
      "Perfilería UV y WPC, cenefas, cinta dorada, tornillería, anclajes, puntillas y pegante SJ.",
    imageUrl: "/images/cat-accesorios.jpg",
    sortOrder: 5,
  },
];

const makeUuid = (prefix4, num) =>
  `${prefix4}0000-0000-4000-8000-${String(num).padStart(12, "0")}`;

function fileExistsPublic(urlPath) {
  const rel = urlPath.replace(/^\//, "");
  return fs.existsSync(path.join(PUBLIC_DIR, rel));
}

// ---------- 1. TECHOS EN PVC (TE-01..TE-10) ----------
const TECHOS_REFS = [
  ["01", "Madera Caoba Rojizo", "Madera", "Caoba", "#7A3214", true],
  ["02", "Madera Roble Natural", "Madera", "Roble", "#A97744", false],
  ["03", "Blanco Ondas Cromado", "Relieve cromado", "Blanco", "#E9EAE7", false],
  ["04", "Blanco Brillante Liso", "Brillante", "Blanco", "#F6F6F4", true],
  ["05", "Gris Veta Acuarela", "Madera", "Gris", "#AEAEAB", false],
  ["06", "Gris Ranura Oscura", "Ranura decorativa", "Gris", "#9E9F9E", false],
  ["07", "Blanco Perla Veta Gris", "Brillante", "Blanco", "#EDEDEA", false],
  ["08", "Mármol Blanco Nube", "Marmolizado", "Blanco", "#E8E8E6", false],
  ["09", "Blanco Veta Lavada", "Madera", "Blanco", "#EFEFED", false],
  ["10", "Madera Nogal Clásico", "Madera", "Nogal", "#8C4B1E", false],
];

// ---------- 2. PISOS (SP-01..SP-11, ZC-01..ZC-09, PT-01..PT-06) ----------
const PISOS_SPC_REFS = [
  ["01", "Roble Miel Dorado", "Madera SPC", "Roble Miel", "#C89452", true],
  ["02", "Blanco Nórdico Lavado", "Madera SPC", "Blanco", "#E6E5E2", false],
  ["03", "Gris Ceniza Claro", "Madera SPC", "Gris", "#C6C7C4", false],
  ["04", "Roble Caramelo Cálido", "Madera SPC", "Caramelo", "#B98144", true],
  ["05", "Roble Arena Greige", "Madera SPC", "Arena", "#B9AA96", false],
  ["06", "Roble Natural Claro", "Madera SPC", "Roble Claro", "#D2C0A4", false],
  ["07", "Roble Trigo Suave", "Madera SPC", "Trigo", "#C4A16D", false],
  ["08", "Cerezo Caoba Rojizo", "Madera SPC", "Caoba", "#9C5532", false],
  ["09", "Nogal Café Oscuro", "Madera SPC", "Nogal", "#6E4F3A", false],
  ["10", "Nogal Ahumado Grisáceo", "Madera SPC", "Nogal Ahumado", "#6E5F55", false],
  ["11", "Gris Roble Humo", "Madera SPC", "Gris", "#A5A19C", false],
];

const ZOCALOS_REFS = [
  ["01", "Blanco Veta Lavada", "Zócalo PVC", "Blanco", "#E4E3E4"],
  ["02", "Roble Arena Grisáceo", "Zócalo PVC", "Arena", "#B3A494"],
  ["03", "Nogal Café Medio", "Zócalo PVC", "Nogal", "#7D6455"],
  ["04", "Madera Caramelo Tostado", "Zócalo PVC", "Caramelo", "#8F633E"],
  ["05", "Gris Plata Madera", "Zócalo PVC", "Gris", "#B5B6B8"],
  ["06", "Roble Miel Dorado", "Zócalo PVC", "Roble Miel", "#C88F52"],
  ["07", "Roble Caramelo Claro", "Zócalo PVC", "Caramelo", "#BD8F58"],
  ["08", "Roble Natural Claro", "Zócalo PVC", "Roble Claro", "#C9B38D"],
  ["09", "Cerezo Caoba Rojizo", "Zócalo PVC", "Caoba", "#9C5430"],
];

const PERFILES_TRANSICION_REFS = [
  ["01", "Nogal Café", "Perfil Transición", "Nogal", "#765E51"],
  ["02", "Blanco Arena Claro", "Perfil Transición", "Blanco", "#DDD7CE"],
  ["03", "Roble Miel Dorado", "Perfil Transición", "Roble Miel", "#CA9453"],
  ["04", "Cerezo Caoba Rojizo", "Perfil Transición", "Caoba", "#A3522B"],
  ["05", "Gris Arena Suave", "Perfil Transición", "Gris", "#BDB7AF"],
  ["06", "Roble Natural Claro", "Perfil Transición", "Roble Claro", "#CBB489"],
];

// ---------- 3. PAREDES ----------
const LAMINAS_UV_REFS = [
  // Mármol UV Brillante (P02, COP 110.000)
  ["01", "Mármol Blanco Veta Dorada Suave", "Mármol UV", "Blanco", "#ECEAE4", "P02", 110000, true],
  ["02", "Mármol Blanco Turquesa y Oro", "Mármol UV", "Turquesa", "#5BA6B2", "P02", 110000, false],
  ["03", "Mármol Blanco Veta Gris Clásico", "Mármol UV", "Blanco", "#E9EAEB", "P02", 110000, false],
  ["04", "Mármol Blanco Calacatta Café", "Mármol UV", "Blanco", "#E5E2DC", "P02", 110000, false],
  ["05", "Mármol Gris Nube con Oro", "Mármol UV", "Gris", "#C8C9CB", "P02", 110000, false],
  ["06", "Mármol Negro Veta Dorada", "Mármol UV", "Negro", "#1D1E22", "P02", 110000, true],
  ["07", "Mármol Blanco Veta Gris Diagonal", "Mármol UV", "Blanco", "#ECECEB", "P02", 110000, false],
  ["08", "Mármol Blanco Oro Intenso", "Mármol UV", "Blanco", "#EAE6DC", "P02", 110000, false],
  ["09", "Mármol Blanco Vetas Verticales", "Mármol UV", "Blanco", "#EDEBE7", "P02", 110000, false],
  ["10", "Mármol Rosa Pastel con Oro", "Mármol UV", "Rosa", "#E5B4CE", "P02", 110000, false],
  ["11", "Mármol Blanco Carrara Fino", "Mármol UV", "Blanco", "#EDEDEC", "P02", 110000, false],
  ["12", "Mármol Blanco Veta Gris Marcada", "Mármol UV", "Blanco", "#E4E6E8", "P02", 110000, false],
  ["13", "Mármol Gris Perla Veta Oro", "Mármol UV", "Gris", "#D2D3D1", "P02", 110000, false],
  ["14", "Mármol Calacatta Gris y Oro", "Mármol UV", "Gris", "#DCDAD3", "P02", 110000, false],
  ["15", "Blanco Brillante Puro UV", "Brillante UV", "Blanco", "#F5F6F7", "P02", 110000, false],
  ["16", "Mármol Blanco Veta Gris Suave", "Mármol UV", "Blanco", "#ECECEB", "P02", 110000, false],
  // Espejo UV (P02, COP 110.000)
  ["17", "Espejo Dorado UV", "Espejo UV", "Dorado", "#B69B5C", "P02", 110000, false],
  ["18", "Espejo Plata UV", "Espejo UV", "Plata", "#B7BCC2", "P02", 110000, false],
  ["19", "Espejo Rosa Cobre UV", "Espejo UV", "Rosa", "#B77B91", "P02", 110000, false],
  ["20", "Espejo Negro Ahumado UV", "Espejo UV", "Negro", "#4B4F55", "P02", 110000, false],
  // Murales UV Diseño Animales / Religiosos (P10, COP 230.000)
  ["21", "Virgen María Nubes", "Mural UV", "Multicolor", "#C8B5B8", "P10", 230000, false],
  ["22", "Virgen en Oración Dorado", "Mural UV", "Dorado", "#9B846B", "P10", 230000, false],
  ["23", "Caballo Dorado al Galope", "Mural UV", "Dorado", "#A86A2E", "P10", 230000, false],
  ["24", "Jaguar Neón Fuego", "Mural UV", "Negro", "#242429", "P10", 230000, false],
  ["25", "Caballo Oscuro Clásico", "Mural UV", "Negro", "#3A322E", "P10", 230000, false],
  ["26", "Tigre Blanco Humo", "Mural UV", "Gris", "#4A4D52", "P10", 230000, false],
  ["27", "Gato Siamés Ojos Azules", "Mural UV", "Negro", "#3B3632", "P10", 230000, false],
];

const LAMAS_WPC_REFS = [
  ["01", "Mármol Blanco Dorado", "WPC Acanalado", "Blanco", "#E4DFD6", false],
  ["02", "Negro Mate", "WPC Acanalado", "Negro", "#25272B", false],
  ["03", "Mármol Gris Oscuro", "WPC Acanalado", "Gris", "#5E6166", false],
  ["04", "Nogal con Ranura Negra", "WPC Acanalado", "Nogal", "#5D483B", false],
  ["05", "Roble Natural Ranura Negra", "WPC Acanalado", "Roble", "#9E7D55", true],
  ["06", "Mármol Gris Claro", "WPC Acanalado", "Gris", "#A9ABAC", false],
  ["07", "Mármol Gris Veta Dorada", "WPC Acanalado", "Gris", "#A5A7A4", false],
  ["08", "Negro Mármol Veta Dorada", "WPC Acanalado", "Negro", "#222428", false],
  ["09", "Roble Natural Claro", "WPC Acanalado", "Roble", "#B39063", false],
  ["10", "Roble Miel Suave", "WPC Acanalado", "Roble", "#AA8B5F", false],
  ["11", "Gris Cemento Ranura Negra", "WPC Acanalado", "Gris", "#7E8185", false],
  ["12", "Madera Cedro Cálido", "WPC Acanalado", "Cedro", "#9D6234", true],
  ["13", "Nogal Grisáceo Ahumado", "WPC Acanalado", "Nogal", "#766556", false],
  ["14", "Roble Arena Claro", "WPC Acanalado", "Arena", "#C1AE84", false],
  ["15", "Caoba Rojizo Intenso", "WPC Acanalado", "Caoba", "#8A4520", false],
  ["16", "Rosa Pastel", "WPC Acanalado", "Rosa", "#DFB4C4", false],
  ["17", "Espejo Plata Ranura Negra", "WPC Acanalado", "Plata", "#B8BDC4", false],
  ["18", "Roble Dorado Veteado", "WPC Acanalado", "Roble", "#B8925C", false],
  ["19", "Negro Mármol Veta Blanca", "WPC Acanalado", "Negro", "#2C2E33", false],
  ["20", "Gris Carbón Textura Madera", "WPC Acanalado", "Gris", "#5F6165", false],
  ["21", "Espejo Dorado Ranura Negra", "WPC Acanalado", "Dorado", "#C59B38", false],
  ["22", "Nogal Oscuro Chocolate", "WPC Acanalado", "Nogal", "#66422C", false],
  ["23", "Gris Topo Moderno", "WPC Acanalado", "Gris", "#8D8981", false],
];

// Rollos 60x3 m (PF-02..PF-22, 21 diseños individuales; PF-01 va en Panel PS)
const ROLLOS_REFS = [
  ["02", "Madera Nogal Oscuro", "Rollo WPC Flexible", "Nogal", "#5E4534", "RW01", 70000],
  ["03", "Mármol Crema Suave", "Rollo Adhesivo", "Crema", "#DDD4CA", "R01", 60000],
  ["04", "Listones Roble Natural", "Rollo WPC Flexible", "Roble", "#A57F58", "RW01", 70000],
  ["05", "Mármol Blanco Dorado", "Rollo Adhesivo", "Blanco", "#E9E7E2", "R01", 60000],
  ["06", "Mármol Azul Real y Oro", "Rollo Adhesivo", "Azul", "#3B5E8C", "R01", 60000],
  ["07", "Acanalado Roble Medio", "Rollo WPC Flexible", "Roble", "#92775B", "RW01", 70000],
  ["08", "Listones Cerezo Cálido", "Rollo WPC Flexible", "Cerezo", "#A9754D", "RW01", 70000],
  ["09", "Listones Roble Miel", "Rollo WPC Flexible", "Roble", "#B28858", "RW01", 70000],
  ["10", "Cuadro Dorado Metalizado", "Rollo GS Metalizado", "Dorado", "#D9AE3A", "R02", 90000],
  ["11", "Cuadro Negro Metalizado", "Rollo GS Metalizado", "Negro", "#26282C", "R02", 90000],
  ["12", "Hexágono Dorado Metalizado", "Rollo GS Metalizado", "Dorado", "#D6B24E", "R02", 90000],
  ["13", "Listones Café Wengué", "Rollo WPC Flexible", "Nogal", "#634632", "RW01", 70000],
  ["14", "Listones Gris Roble", "Rollo WPC Flexible", "Gris", "#8B7E74", "RW01", 70000],
  ["15", "Mármol Rosa y Oro", "Rollo Adhesivo", "Rosa", "#E4B4C6", "R01", 60000],
  ["16", "Mármol Gris Humo", "Rollo Adhesivo", "Gris", "#CBCBC9", "R01", 60000],
  ["17", "Mármol Blanco Carrara", "Rollo Adhesivo", "Blanco", "#E6E7E8", "R01", 60000],
  ["18", "Mármol Blanco Veta Café Oro", "Rollo Adhesivo", "Blanco", "#DFDCD4", "R01", 60000],
  ["19", "Listones Roble Claro", "Rollo WPC Flexible", "Roble", "#C6AE8D", "RW01", 70000],
  ["20", "Mármol Blanco Veta Dorada", "Rollo Adhesivo", "Blanco", "#ECE9E1", "R01", 60000],
  ["21", "Mármol Esmeralda y Oro", "Rollo Adhesivo", "Verde", "#2E7C69", "R01", 60000],
  ["22", "Mármol Negro con Filo Dorado", "Rollo WPC Flexible", "Negro", "#27292D", "RW01", 70000],
];

const LISTONES_REFS = [
  ["01", "Blanco con Detalle Plateado", "Panel PS Metálico", "Blanco", "#E5E6E8"],
  ["02", "Blanco con Detalle Dorado", "Panel PS Metálico", "Blanco", "#E4E0D5"],
  ["03", "Nogal con Detalle Dorado", "Panel PS Metálico", "Nogal", "#7C543A"],
];

// Build full unified list of products, images, variants, and progress tracker rows
const products = [];
const images = [];
const variants = [];
const tracker = [];

function registerRefProduct({
  sectionLabel,
  prodId,
  imgInstalledId,
  imgCatalogId,
  varId,
  categoryId,
  slug,
  name,
  shortDesc,
  longDesc,
  specs,
  features,
  isFeatured,
  refCode,
  refName,
  catalogUrl,
  installedUrl,
  variant,
}) {
  const hasInstalled = fileExistsPublic(installedUrl);
  products.push({
    id: prodId,
    categoryId,
    slug,
    name,
    shortDesc,
    longDesc,
    specs,
    features,
    isFeatured,
  });

  if (hasInstalled) {
    images.push({
      id: imgInstalledId,
      productId: prodId,
      url: installedUrl,
      alt: `${name} instalado`,
      sortOrder: 0,
      isCover: true,
    });
    images.push({
      id: imgCatalogId,
      productId: prodId,
      url: catalogUrl,
      alt: `Ref. ${refCode} · ${refName}`,
      sortOrder: 1,
      isCover: false,
    });
  } else {
    // Mientras se genera la imagen instalada, la foto real del catálogo es portada
    images.push({
      id: imgCatalogId,
      productId: prodId,
      url: catalogUrl,
      alt: `Ref. ${refCode} · ${refName}`,
      sortOrder: 0,
      isCover: true,
    });
  }

  variants.push({ id: varId, productId: prodId, ...variant });
  tracker.push({
    section: sectionLabel,
    refCode,
    sku: variant.sku,
    name,
    catalogUrl,
    installedUrl,
    done: hasInstalled,
  });
}

// 1. TECHOS: 10 láminas + Perfilería + Estructura
TECHOS_REFS.forEach(([num, refName, finish, color, hex, featured], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "1. Techos en PVC (TE-01 a TE-10)",
    prodId: makeUuid("2100", n),
    imgInstalledId: makeUuid("3110", n),
    imgCatalogId: makeUuid("3100", n),
    varId: makeUuid("4100", n),
    categoryId: CAT.techos,
    slug: `techo-pvc-te-${num}`,
    name: `Techo PVC Ref. TE-${num} · ${refName}`,
    shortDesc: `Lámina machihembrada para cielo raso en PVC acabado ${refName.toLowerCase()} (cód. LA · Ref. TE-${num}).`,
    longDesc: `Panel liviano de PVC de doble pared en diseño ${refName.toLowerCase()}, 100% resistente a la humedad, lavable y de rápida instalación sobre estructura metálica omega y vigueta. No requiere pintura ni mantenimiento.`,
    specs: {
      "Código lista": "LA",
      "Referencia catálogo": `TE-${num}`,
      Acabado: refName,
      Material: "PVC rígido",
      "Largo referencial": "5,95 m",
      "Área aproximada": "1,49 m² / lámina",
    },
    features: [
      "100% resistente a la humedad e insectos",
      "Superficie lavable que no requiere pintura",
      "Compatible con cornisa, unión y perfil F de 5,95 m",
      "Instalación seca rápida sin escombros",
    ],
    isFeatured: featured,
    refCode: `TE-${num}`,
    refName,
    catalogUrl: `/images/catalogo/techos/te-${num}.jpg`,
    installedUrl: `/images/referencias/techos/te-${num}-instalado.jpg`,
    variant: {
      sku: `LA-TE${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Lámina cielo raso (5,95 m)",
      lengthMm: 5950,
      widthMm: 250,
      thicknessMm: 8,
      saleUnit: "unit",
      coverageM2: 1.488,
      unitsPerBox: 10,
      priceRetail: 29000,
    },
  });
});

// Perfilería Techos & Estructura Metálica
products.push(
  {
    id: "20000000-0000-4000-8000-000000000002",
    categoryId: CAT.techos,
    slug: "perfileria-pvc-techos-595",
    name: "Perfilería PVC para Techos 5,95 m",
    shortDesc: "Cornisa 5,95 m, Unión 5,95 m y Perfil F 5,95 m para remates limpios en cielo raso.",
    longDesc:
      "Línea completa de perfiles extruidos en PVC de 5,95 m diseñados para cierres perimetrales, empalmes lineales y terminaciones exactas en cielorrasos.",
    specs: {
      Códigos: "CO · U01 · F01",
      Material: "PVC extruido",
      Largo: "5,95 m",
      Aplicación: "Remates y empalmes de techo PVC",
    },
    features: [
      "Cierre limpio contra muro y empalmes rectos",
      "Largo de 5,95 m para menor desperdicio",
      "Resistente a humedad e insectos",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000003",
    categoryId: CAT.techos,
    slug: "estructura-metalica-cielo-raso-244",
    name: "Estructura Metálica 2,44 m (Omega · Vigueta · Ángulo)",
    shortDesc: "Perfiles estructurales galvanizados de 2,44 m para armado de cielorraso en PVC.",
    longDesc:
      "Soportería metálica liviana de acero galvanizado en tramos de 2,44 m: perfil omega, vigueta principal y ángulo perimetral.",
    specs: {
      Códigos: "E01 · E02 · E03",
      Material: "Acero galvanizado",
      Largo: "2,44 m",
      Uso: "Estructura portante de cielo raso",
    },
    features: [
      "Alta rigidez y bajo peso",
      "Fácil fijación con tornillo estructura y lenteja",
      "Resistencia a la corrosión",
    ],
    isFeatured: false,
  },
);
images.push(
  {
    id: "30000000-0000-4000-8000-000000000002",
    productId: "20000000-0000-4000-8000-000000000002",
    url: "/images/referencias/perfileria-techo-instalada.jpg",
    alt: "Perfilería PVC instalada en cielo raso (Cornisa, Unión y Perfil F)",
    sortOrder: 0,
    isCover: true,
  },
  {
    id: "30000000-0000-4000-8000-000000000019",
    productId: "20000000-0000-4000-8000-000000000002",
    url: "/images/prod-perfiles.jpg",
    alt: "Detalle de perfilería PVC 5,95 m para techos",
    sortOrder: 1,
    isCover: false,
  },
  {
    id: "30000000-0000-4000-8000-000000000003",
    productId: "20000000-0000-4000-8000-000000000003",
    url: "/images/referencias/estructura-metalica-instalada.jpg",
    alt: "Estructura metálica galvanizada instalada (Omega, Vigueta y Ángulo)",
    sortOrder: 0,
    isCover: true,
  },
);
variants.push(
  { id: "40000000-0000-4000-8000-000000000002", productId: "20000000-0000-4000-8000-000000000002", sku: "CO", finish: "Cornisa", color: "Blanco / Madera", colorHex: "#F4F4F2", format: "Cornisa 5,95 m", lengthMm: 5950, widthMm: 40, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 14000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000003", productId: "20000000-0000-4000-8000-000000000002", sku: "U01", finish: "Unión H", color: "Blanco / Madera", colorHex: "#EAEAE6", format: "Unión 5,95 m", lengthMm: 5950, widthMm: 35, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 18000, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000004", productId: "20000000-0000-4000-8000-000000000002", sku: "F01", finish: "Perfil F", color: "Blanco / Madera", colorHex: "#E2E2DD", format: "Perfil F 5,95 m", lengthMm: 5950, widthMm: 35, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 18000, sortOrder: 3 },
  { id: "40000000-0000-4000-8000-000000000005", productId: "20000000-0000-4000-8000-000000000003", sku: "E01", finish: "Galvanizado", color: "Acero", colorHex: "#A7B0BC", format: "Omega 2,44 m", lengthMm: 2440, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 3800, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000006", productId: "20000000-0000-4000-8000-000000000003", sku: "E02", finish: "Galvanizado", color: "Acero", colorHex: "#9AA3AF", format: "Vigueta 2,44 m", lengthMm: 2440, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 3800, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000007", productId: "20000000-0000-4000-8000-000000000003", sku: "E03", finish: "Galvanizado", color: "Acero", colorHex: "#8E97A4", format: "Ángulo 2,44 m", lengthMm: 2440, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 3000, sortOrder: 3 },
);

// 2. PISOS: 11 Piso SPC + 9 Zócalos + 6 Perfiles Transición
PISOS_SPC_REFS.forEach(([num, refName, finish, color, hex, featured], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "2A. Pisos — Piso SPC Clic (SP-01 a SP-11)",
    prodId: makeUuid("2200", n),
    imgInstalledId: makeUuid("3210", n),
    imgCatalogId: makeUuid("3200", n),
    varId: makeUuid("4200", n),
    categoryId: CAT.pisos,
    slug: `piso-spc-sp-${num}`,
    name: `Piso SPC Ref. SP-${num} · ${refName}`,
    shortDesc: `Piso rígido impermeable SPC sistema clic tono ${refName.toLowerCase()} (cód. SP01 · Ref. SP-${num}).`,
    longDesc: `Piso SPC (Stone Plastic Composite) con núcleo mineral rígido y respaldo acústico en diseño ${refName.toLowerCase()}. 100% resistente al agua, rayones y alto tráfico residencial o comercial. Instalación clic limpia sin pegante sobre piso nivelado.`,
    specs: {
      "Código lista": "SP01",
      "Referencia catálogo": `SP-${num}`,
      Tono: refName,
      Material: "SPC núcleo mineral rígido",
      Presentación: "Caja 2,233 m² (nuevo formato 2 m²)",
      Sistema: "Clic sin pegante · 100% impermeable",
    },
    features: [
      "100% impermeable y apto para mascotas",
      "Instalación clic limpia sobre piso existente",
      "Compatible con Zócalo PVC (SP02) y Perfil Transición (SP03)",
      "Respaldo acústico integrado de confort al caminar",
    ],
    isFeatured: featured,
    refCode: `SP-${num}`,
    refName,
    catalogUrl: `/images/catalogo/pisos-spc/sp-${num}.jpg`,
    installedUrl: `/images/referencias/pisos/sp-${num}-instalado.jpg`,
    variant: {
      sku: `SP01-SP${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Caja 2,233 m² (nuevo formato 2 m²)",
      lengthMm: 1220,
      widthMm: 180,
      thicknessMm: 4,
      saleUnit: "box",
      coverageM2: 2.233,
      unitsPerBox: null,
      priceRetail: 134000,
    },
  });
});

ZOCALOS_REFS.forEach(([num, refName, finish, color, hex], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "2B. Pisos — Zócalos / Guardaescobas PVC (ZC-01 a ZC-09)",
    prodId: makeUuid("2300", n),
    imgInstalledId: makeUuid("3310", n),
    imgCatalogId: makeUuid("3300", n),
    varId: makeUuid("4300", n),
    categoryId: CAT.pisos,
    slug: `zocalo-pvc-zc-${num}`,
    name: `Zócalo PVC Ref. ZC-${num} · ${refName}`,
    shortDesc: `Guardaescoba / zócalo impermeable en PVC tono ${refName.toLowerCase()} para piso SPC (cód. SP02 · Ref. ZC-${num}).`,
    longDesc: `Zócalo decorativo en PVC coordinado en tono ${refName.toLowerCase()} para proteger la base del muro contra humedad, trapeado y golpes, brindando un cierre arquitectónico limpio con pisos SPC.`,
    specs: {
      "Código lista": "SP02",
      "Referencia catálogo": `ZC-${num}`,
      Tono: refName,
      Material: "PVC impermeable",
      Aplicación: "Guardaescoba perimetral para pisos SPC",
    },
    features: [
      "100% resistente al agua y trapeado diario",
      "Tono coordinado con nuestra línea de Piso SPC",
      "Instalación rápida con pegante SJ de montaje",
    ],
    isFeatured: false,
    refCode: `ZC-${num}`,
    refName,
    catalogUrl: `/images/catalogo/zocalos/zc-${num}.jpg`,
    installedUrl: `/images/referencias/pisos/zc-${num}-instalado.jpg`,
    variant: {
      sku: `SP02-ZC${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Guarda escoba PVC",
      lengthMm: null,
      widthMm: null,
      thicknessMm: null,
      saleUnit: "unit",
      coverageM2: null,
      unitsPerBox: null,
      priceRetail: 28000,
    },
  });
});

PERFILES_TRANSICION_REFS.forEach(([num, refName, finish, color, hex], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "2C. Pisos — Perfiles de Transición (PT-01 a PT-06)",
    prodId: makeUuid("2400", n),
    imgInstalledId: makeUuid("3410", n),
    imgCatalogId: makeUuid("3400", n),
    varId: makeUuid("4400", n),
    categoryId: CAT.pisos,
    slug: `perfil-transicion-pt-${num}`,
    name: `Perfil Transición Ref. PT-${num} · ${refName}`,
    shortDesc: `Perfil finalizador / transición para piso SPC en tono ${refName.toLowerCase()} (cód. SP03 · Ref. PT-${num}).`,
    longDesc: `Perfil de transición y remate en acabado ${refName.toLowerCase()} para unir pisos SPC en puertas, pasillos, balcones y cambios de superficie con terminación profesional.`,
    specs: {
      "Código lista": "SP03",
      "Referencia catálogo": `PT-${num}`,
      Tono: refName,
      Aplicación: "Umbrales, puertas y remates de piso SPC",
    },
    features: [
      "Remate limpio en umbrales y cambios de nivel",
      "Acabado coordinado con piso SPC y zócalos",
      "Protege los bordes del piso contra levantamiento",
    ],
    isFeatured: false,
    refCode: `PT-${num}`,
    refName,
    catalogUrl: `/images/catalogo/perfiles-transicion/pt-${num}.jpg`,
    installedUrl: `/images/referencias/pisos/pt-${num}-instalado.jpg`,
    variant: {
      sku: `SP03-PT${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Perfil finalizador / transición",
      lengthMm: null,
      widthMm: null,
      thicknessMm: null,
      saleUnit: "unit",
      coverageM2: null,
      unitsPerBox: null,
      priceRetail: 25000,
    },
  });
});

// 3. PAREDES
// 3A. Láminas UV (UV-01..UV-27)
LAMINAS_UV_REFS.forEach(([num, refName, finish, color, hex, baseCode, price, featured], idx) => {
  const n = idx + 1;
  const isMural = baseCode === "P10";
  const prefixTitle = isMural ? "Mural UV" : "Lámina UV";
  registerRefProduct({
    sectionLabel: isMural
      ? "3B. Paredes — Murales UV Artísticos y Animales (UV-21 a UV-27)"
      : "3A. Paredes — Láminas UV Mármol y Espejo (UV-01 a UV-20)",
    prodId: makeUuid("2500", n),
    imgInstalledId: makeUuid("3510", n),
    imgCatalogId: makeUuid("3500", n),
    varId: makeUuid("4500", n),
    categoryId: CAT.paredes,
    slug: `lamina-uv-${num}`,
    name: `${prefixTitle} Ref. UV-${num} · ${refName}`,
    shortDesc: isMural
      ? `Lámina mural decorativa UV 1,22 × 2,44 m diseño ${refName.toLowerCase()} (cód. P10 · Ref. UV-${num}).`
      : `Lámina decorativa UV de alto brillo 1,22 × 2,44 m acabado ${refName.toLowerCase()} (cód. P02 · Ref. UV-${num}).`,
    longDesc: isMural
      ? `Panel mural decorativo PVC con recubrimiento UV brillante en diseño ${refName.toLowerCase()}, ideal para muros protagonistas en salas, locales, oficinas y recepciones. Cubre 2,976 m² por lámina.`
      : `Lámina PVC con recubrimiento UV brillante en diseño ${refName.toLowerCase()} con casi 3 m² de cobertura por unidad. Impermeable, lavable y de instalación limpia con pegante SJ y perfil UV 2,44 m.`,
    specs: {
      "Código lista": baseCode,
      "Referencia catálogo": `UV-${num}`,
      Acabado: refName,
      Material: "PVC + recubrimiento brillante UV",
      Formato: "1,22 × 2,44 m",
      "Área por lámina": "2,976 m²",
    },
    features: [
      "Cubre casi 3 m² por lámina (1,22 × 2,44 m)",
      "Impermeable y lavable, apta para baños y cocinas",
      "Instalación limpia con Pegante SJ (PG)",
      "Compatible con Perfil UV 2,44 m (P05) y Cinta Dorada (P09)",
    ],
    isFeatured: featured,
    refCode: `UV-${num}`,
    refName,
    catalogUrl: `/images/catalogo/laminas-uv/uv-${num}.jpg`,
    installedUrl: `/images/referencias/paredes/uv-${num}-instalado.jpg`,
    variant: {
      sku: `${baseCode}-UV${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Lámina UV 1,22 × 2,44 m",
      lengthMm: 2440,
      widthMm: 1220,
      thicknessMm: 3,
      saleUnit: "unit",
      coverageM2: 2.976,
      unitsPerBox: null,
      priceRetail: price,
    },
  });
});

// 3C. Lamas WPC (WP-01..WP-23)
LAMAS_WPC_REFS.forEach(([num, refName, finish, color, hex, featured], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "3C. Paredes — Lamas Decorativas WPC Interior (WP-01 a WP-23)",
    prodId: makeUuid("2600", n),
    imgInstalledId: makeUuid("3610", n),
    imgCatalogId: makeUuid("3600", n),
    varId: makeUuid("4600", n),
    categoryId: CAT.paredes,
    slug: `lama-wpc-wp-${num}`,
    name: `Lama WPC Ref. WP-${num} · ${refName}`,
    shortDesc: `Panel acanalado WPC interior 16 × 2,90 m tono ${refName.toLowerCase()} (cód. P01 · Ref. WP-${num}).`,
    longDesc: `Revestimiento arquitectónico WPC (madera-polímero) acanalado con encaje machihembrado oculto en acabado ${refName.toLowerCase()}. Ideal para muros de TV, cabeceros, salas, oficinas y locales comerciales.`,
    specs: {
      "Código lista": "P01",
      "Referencia catálogo": `WP-${num}`,
      Acabado: refName,
      Material: "WPC (madera-polímero)",
      Formato: "16 cm × 2,90 m",
      "Área por pieza": "0,464 m²",
    },
    features: [
      "Encaje oculto sin tornillos a la vista",
      "Aporta textura arquitectónica y confort acústico",
      "Instalación seca con Anclaje WPC (E04) o Pegante SJ (PG)",
      "Compatible con Perfil WPC 2,90 m (P13)",
    ],
    isFeatured: featured,
    refCode: `WP-${num}`,
    refName,
    catalogUrl: `/images/catalogo/lamas-wpc/wp-${num}.jpg`,
    installedUrl: `/images/referencias/paredes/wp-${num}-instalado.jpg`,
    variant: {
      sku: `P01-WP${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Lama WPC 16 × 2,90 m",
      lengthMm: 2900,
      widthMm: 160,
      thicknessMm: 24,
      saleUnit: "unit",
      coverageM2: 0.464,
      unitsPerBox: null,
      priceRetail: 25000,
    },
  });
});

// 3D. Rollos Decorativos 60x3 m (PF-02..PF-22)
ROLLOS_REFS.forEach(([num, refName, finish, color, hex, baseCode, price], idx) => {
  const n = idx + 1;
  const lineShort =
    baseCode === "R02"
      ? "Rollo Metalizado"
      : baseCode === "RW01"
        ? "Rollo WPC"
        : "Rollo Adhesivo";
  registerRefProduct({
    sectionLabel: "3D. Paredes — Rollos Decorativos 60×3 m (PF-02 a PF-22)",
    prodId: makeUuid("2700", n),
    imgInstalledId: makeUuid("3710", n),
    imgCatalogId: makeUuid("3700", n),
    varId: makeUuid("4700", n),
    categoryId: CAT.paredes,
    slug: `rollo-decorativo-pf-${num}`,
    name: `${lineShort} Ref. PF-${num} · ${refName}`,
    shortDesc: `${finish} 60 cm × 3 m diseño ${refName.toLowerCase()} (cód. ${baseCode} · Ref. PF-${num}).`,
    longDesc: `Rollo decorativo flexible de 60 cm × 3 m (cubre 1,80 m²) en acabado ${refName.toLowerCase()}. Solución rápida y limpia sin obra húmeda para renovar muros, columnas y muebles.`,
    specs: {
      "Código lista": baseCode,
      "Referencia catálogo": `PF-${num}`,
      Línea: finish,
      Formato: "60 cm × 3,0 m",
      "Cobertura por rollo": "1,80 m²",
    },
    features: [
      "Renovación rápida sin herramientas pesadas",
      "Cubre 1,80 m² por rollo (60 cm × 3 m)",
      "Superficie lavable de fácil mantenimiento",
    ],
    isFeatured: false,
    refCode: `PF-${num}`,
    refName,
    catalogUrl: `/images/catalogo/paneles-rollos/pf-${num}.jpg`,
    installedUrl: `/images/referencias/paredes/pf-${num}-instalado.jpg`,
    variant: {
      sku: `${baseCode}-PF${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Rollo 60 cm × 3 m",
      lengthMm: 3000,
      widthMm: 600,
      thicknessMm: null,
      saleUnit: "unit",
      coverageM2: 1.8,
      unitsPerBox: null,
      priceRetail: price,
    },
  });
});

// 3E. Listones con detalle metálico (LM-01..LM-03)
LISTONES_REFS.forEach(([num, refName, finish, color, hex], idx) => {
  const n = idx + 1;
  registerRefProduct({
    sectionLabel: "3E. Paredes — Listones con Detalle Metálico (LM-01 a LM-03)",
    prodId: makeUuid("2800", n),
    imgInstalledId: makeUuid("3810", n),
    imgCatalogId: makeUuid("3800", n),
    varId: makeUuid("4800", n),
    categoryId: CAT.paredes,
    slug: `liston-panel-ps-lm-${num}`,
    name: `Listón Panel PS Ref. LM-${num} · ${refName}`,
    shortDesc: `Panel PS acanalado 14,5 × 2,90 m con filete metálico ${refName.toLowerCase()} (cód. P14 · Ref. LM-${num}).`,
    longDesc: `Listón decorativo liviano en poliestireno de alta densidad (PS) con detalle metálico en acabado ${refName.toLowerCase()}. Aporta elegancia en muros de sala, cabeceros y recepciones con instalación rápida usando pegante SJ.`,
    specs: {
      "Código lista": "P14",
      "Referencia catálogo": `LM-${num}`,
      Material: "PS alta densidad + filete metálico",
      Formato: "14,5 cm × 2,90 m",
      "Área por pieza": "0,421 m²",
    },
    features: [
      "Detalle metálico integrado de alto contraste",
      "Ultraliviano y rápido de instalar con pegante SJ",
      "Resistente a la humedad interior",
    ],
    isFeatured: false,
    refCode: `LM-${num}`,
    refName,
    catalogUrl: `/images/catalogo/listones-metalicos/lm-${num}.jpg`,
    installedUrl: `/images/referencias/paredes/lm-${num}-instalado.jpg`,
    variant: {
      sku: `P14-LM${num}`,
      finish,
      color,
      colorHex: hex,
      format: "Panel PS 14,5 × 2,90 m",
      lengthMm: 2900,
      widthMm: 145,
      thicknessMm: null,
      saleUnit: "unit",
      coverageM2: 0.421,
      unitsPerBox: null,
      priceRetail: 28000,
    },
  });
});

// Otros productos de Paredes de la lista de precios (Panel PS línea PF-01, WPC Plana/30x290, WPC Exterior)
products.push(
  {
    id: "20000000-0000-4000-8000-000000000008",
    categoryId: CAT.paredes,
    slug: "panel-ps-145x290",
    name: "Panel PS 14,5 × 2,90 m (Línea PS01–PS06)",
    shortDesc: "Panel decorativo liviano en poliestireno de alta densidad de 14,5 cm × 2,90 m (cód. P14 · Ref. PF-01).",
    longDesc:
      "Revestimiento interior en PS (poliestireno arquitectónico) ultraliviano, resistente a la humedad y de corte limpio para muros decorativos, cabeceros y recepciones. Consulta disponibilidad de referencias PS01 a PS06 por WhatsApp.",
    specs: {
      Código: "P14",
      "Referencia catálogo": "PF-01 (PS01–PS06)",
      Material: "PS (Poliestireno alta densidad)",
      Formato: "14,5 cm × 2,90 m",
      "Área por pieza": "0,421 m²",
    },
    features: [
      "Muy liviano y rápido de instalar con pegante SJ",
      "6 tonos disponibles (PS01 a PS06)",
      "Resistente a humedad interior",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000004",
    categoryId: CAT.paredes,
    slug: "wpc-plana-y-formato-ancho",
    name: "WPC Plana 19,5×2,90 m y Formato Ancho 30×2,90 m",
    shortDesc: "Paneles WPC interiores en formato plano (P-WPC) y formato ancho de 30 cm (PW02).",
    longDesc:
      "Variantes de mayor cobertura de nuestra línea WPC interior: WPC Plana de 19,5 × 2,90 m (0,566 m²/pieza) y WPC Ancho de 30 × 2,90 m (0,87 m²/pieza) para muros amplios con menos uniones.",
    specs: {
      Códigos: "P-WPC · PW02",
      Material: "WPC (madera-polímero)",
      Largo: "2,90 m",
      Aplicación: "Revestimiento interior",
    },
    features: [
      "Mayor rendimiento por pieza en muros amplios",
      "Encaje machihembrado oculto",
      "Compatible con Perfil WPC 2,90 m (P13)",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000005",
    categoryId: CAT.paredes,
    slug: "wpc-exterior-21x290",
    name: "WPC Exterior 21 × 2,90 m",
    shortDesc: "Panel acanalado WPC de alta resistencia para fachadas, balcones y exteriores (P15).",
    longDesc:
      "Revestimiento arquitectónico WPC formulado para intemperie, sol y lluvia. Ideal para fachadas, terrazas y zonas semiabiertas en Bucaramanga.",
    specs: {
      Código: "P15",
      Material: "WPC grado exterior",
      Formato: "21 cm × 2,90 m",
      "Área por pieza": "0,609 m²",
      Uso: "Exterior / Fachadas",
    },
    features: [
      "Resistente a humedad, sol y lluvia",
      "No requiere barniz ni pintura periódica",
      "Compatible con Anclaje Exterior (E05) y Perfil WPC Exterior (P16)",
    ],
    isFeatured: false,
  },
);

const wpcExtInstalled = "/images/referencias/paredes/wpc-exterior-instalado.jpg";
images.push(
  {
    id: "30000000-0000-4000-8000-000000000008",
    productId: "20000000-0000-4000-8000-000000000008",
    url: "/images/catalogo/paneles-rollos/pf-01.jpg",
    alt: "Ref. PF-01 · Muestrario Panel PS (PS01 a PS06)",
    sortOrder: 0,
    isCover: true,
  },
  {
    id: "30000000-0000-4000-8000-000000000004",
    productId: "20000000-0000-4000-8000-000000000004",
    url: "/images/prod-pared-wpc.jpg",
    alt: "Paneles WPC Plana y Formato Ancho instalados",
    sortOrder: 0,
    isCover: true,
  },
  {
    id: "30000000-0000-4000-8000-000000000005",
    productId: "20000000-0000-4000-8000-000000000005",
    url: fileExistsPublic(wpcExtInstalled) ? wpcExtInstalled : "/images/prod-pared-wpc.jpg",
    alt: "WPC Exterior 21 × 2,90 m fachada",
    sortOrder: 0,
    isCover: true,
  },
);
tracker.push({
  section: "3F. Paredes — WPC Exterior (P15)",
  refCode: "P15",
  sku: "P15",
  name: "WPC Exterior 21 × 2,90 m",
  catalogUrl: "/images/prod-pared-wpc.jpg",
  installedUrl: wpcExtInstalled,
  done: fileExistsPublic(wpcExtInstalled),
});

variants.push(
  { id: "40000000-0000-4000-8000-000000000014", productId: "20000000-0000-4000-8000-000000000008", sku: "P14", finish: "PS Decorativo", color: "Tonos PS01–PS06", colorHex: "#B4885A", format: "Panel PS 14,5 × 2,90 m", lengthMm: 2900, widthMm: 145, thicknessMm: null, saleUnit: "unit", coverageM2: 0.421, unitsPerBox: null, priceRetail: 28000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000009", productId: "20000000-0000-4000-8000-000000000004", sku: "P-WPC", finish: "WPC Plana", color: "Madera / Tonos surtidos", colorHex: "#9A653A", format: "WPC Plana 19,5 × 2,90 m", lengthMm: 2900, widthMm: 195, thicknessMm: null, saleUnit: "unit", coverageM2: 0.566, unitsPerBox: null, priceRetail: 30000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000010", productId: "20000000-0000-4000-8000-000000000004", sku: "PW02", finish: "WPC Formato Ancho", color: "Madera / Tonos surtidos", colorHex: "#6B3F1F", format: "WPC 30 × 2,90 m", lengthMm: 2900, widthMm: 300, thicknessMm: null, saleUnit: "unit", coverageM2: 0.87, unitsPerBox: null, priceRetail: 35000, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000011", productId: "20000000-0000-4000-8000-000000000005", sku: "P15", finish: "WPC Exterior", color: "Madera exterior", colorHex: "#6D4120", format: "WPC Exterior 21 × 2,90 m", lengthMm: 2900, widthMm: 210, thicknessMm: null, saleUnit: "unit", coverageM2: 0.609, unitsPerBox: null, priceRetail: 85000, sortOrder: 1 },
);

// 4. ILUMINACIÓN (2 productos) & 5. ACCESORIOS (3 productos)
products.push(
  {
    id: "20000000-0000-4000-8000-000000000012",
    categoryId: CAT.iluminacion,
    slug: "paneles-led-incrustar",
    name: "Paneles LED de Incrustar (12W · 18W · 24W)",
    shortDesc: "Luminarias LED redondas y cuadradas en 12W, 18W y 24W ideales para techos en PVC.",
    longDesc:
      "Paneles LED ultradelgados de bajo consumo y encendido instantáneo en formatos redondo y cuadrado, diseñados para instalarse directamente sobre láminas de cielo raso en PVC.",
    specs: {
      Códigos: "IR01 · IR02 · IR03 · IC02 · IC03",
      Potencias: "12 W · 18 W · 24 W",
      Formatos: "Redonda y Cuadrada",
      Aplicación: "Incrustar en cielo raso PVC",
    },
    features: [
      "Bajo consumo energético y luz uniforme",
      "Diseño ultradelgado para cámaras de baja altura",
      "Disponibles en 12W, 18W y 24W",
    ],
    isFeatured: true,
  },
  {
    id: "20000000-0000-4000-8000-000000000013",
    categoryId: CAT.iluminacion,
    slug: "paneles-led-pastel",
    name: "Paneles LED Redondos Línea Pastel (18W · 24W)",
    shortDesc: "Luminarias LED redondas línea Pastel en 18W y 24W con excelente relación precio-rendimiento.",
    longDesc:
      "Alternativa económica y eficiente de iluminación LED redonda para proyectos residenciales, remodelaciones y obras de gran volumen.",
    specs: {
      Códigos: "IR02 Pastel · IR01 Pastel",
      Potencias: "18 W · 24 W",
      Formato: "Redonda Pastel",
      Aplicación: "Cielorrasos en PVC",
    },
    features: [
      "Excelente rendimiento para obra y vivienda",
      "Instalación rápida en panel PVC",
      "Disponibles en 18W y 24W",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000014",
    categoryId: CAT.accesorios,
    slug: "perfileria-remates-pared-uv-wpc",
    name: "Perfilería y Remates para Pared (UV · WPC · Cenefa · Cinta)",
    shortDesc: "Perfil UV 2,44 m, Cenefa, Perfil WPC 2,90 m, Perfil WPC Exterior y Cinta Dorada × 1,5 cm.",
    longDesc:
      "Accesorios de terminación arquitectónica para empalmes, esquinas y bordes de láminas UV marmolizadas y paneles WPC de interior y exterior.",
    specs: {
      Códigos: "P05 · P06 · P09 · P13 · P16",
      Aplicación: "Remates de láminas UV y paneles WPC",
      Medidas: "2,44 m · 2,90 m · Cinta 1,5 cm",
    },
    features: [
      "Acabado arquitectónico en bordes y uniones",
      "Opciones para interior y exterior",
      "Cinta dorada decorativa de 1,5 cm para detalles",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000015",
    categoryId: CAT.accesorios,
    slug: "tornilleria-anclajes-fijacion",
    name: "Tornillería, Anclajes y Puntillas",
    shortDesc: "Tornillo lenteja, estructura, autoperforante, anclajes interior/exterior y puntillas.",
    longDesc:
      "Fijaciones completas para el montaje seguro de estructura metálica, láminas PVC y paneles WPC. Disponible por unidad, bolsa o caja (consultar precio de caja/bolsa por WhatsApp).",
    specs: {
      Códigos: "T01 · T02 · T03 · E04 · E05 · PU",
      Aplicación: "Fijación de techos PVC y muros WPC",
      Presentaciones: "Unidad · Bolsa · Caja",
    },
    features: [
      "Todo lo necesario para instalar en un solo pedido",
      "Anclajes específicos para WPC interior y exterior",
      "Tornillería galvanizada de alta fijación",
    ],
    isFeatured: false,
  },
  {
    id: "20000000-0000-4000-8000-000000000016",
    categoryId: CAT.accesorios,
    slug: "pegante-sj",
    name: "Pegante SJ de Montaje",
    shortDesc: "Adhesivo de alta adherencia para instalación de láminas UV, paneles WPC, PS y remates (PG).",
    longDesc:
      "Pegante de montaje recomendado por PVC JC CASTOR para fijar láminas UV marmolizadas, paneles PS, WPC y guarda escobas de forma firme y limpia.",
    specs: {
      Código: "PG",
      Aplicación: "Láminas UV, WPC, PS, guarda escobas y perfiles",
      Tipo: "Adhesivo de montaje",
    },
    features: [
      "Fuerte agarre inicial sobre muros nivelados",
      "Ideal para obra seca sin perforaciones",
      "Indispensable para láminas UV y panel PS",
    ],
    isFeatured: true,
  },
);

images.push(
  { id: "30000000-0000-4000-8000-000000000012", productId: "20000000-0000-4000-8000-000000000012", url: "/images/prod-led-panel.jpg", alt: "Paneles LED de Incrustar 12W 18W 24W instalados", sortOrder: 0, isCover: true },
  { id: "30000000-0000-4000-8000-000000000013", productId: "20000000-0000-4000-8000-000000000013", url: "/images/cat-iluminacion.jpg", alt: "Paneles LED Redondos Línea Pastel instalados", sortOrder: 0, isCover: true },
  { id: "30000000-0000-4000-8000-000000000014", productId: "20000000-0000-4000-8000-000000000014", url: "/images/cat-accesorios.jpg", alt: "Perfilería y Remates para Pared UV y WPC", sortOrder: 0, isCover: true },
  { id: "30000000-0000-4000-8000-000000000015", productId: "20000000-0000-4000-8000-000000000015", url: "/images/prod-perfiles.jpg", alt: "Tornillería, Anclajes y Puntillas", sortOrder: 0, isCover: true },
  { id: "30000000-0000-4000-8000-000000000016", productId: "20000000-0000-4000-8000-000000000016", url: "/images/cat-accesorios.jpg", alt: "Pegante SJ de Montaje", sortOrder: 0, isCover: true },
);

variants.push(
  { id: "40000000-0000-4000-8000-000000000021", productId: "20000000-0000-4000-8000-000000000012", sku: "IR03", finish: "Redonda 12W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 12W Redonda", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 10000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000022", productId: "20000000-0000-4000-8000-000000000012", sku: "IC03", finish: "Cuadrada 12W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 12W Cuadrada", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 12000, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000023", productId: "20000000-0000-4000-8000-000000000012", sku: "IR02", finish: "Redonda 18W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 18W Redonda", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 12000, sortOrder: 3 },
  { id: "40000000-0000-4000-8000-000000000024", productId: "20000000-0000-4000-8000-000000000012", sku: "IC02-18W", finish: "Cuadrada 18W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 18W Cuadrada (cód. IC02)", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 14000, sortOrder: 4 },
  { id: "40000000-0000-4000-8000-000000000025", productId: "20000000-0000-4000-8000-000000000012", sku: "IR01", finish: "Redonda 24W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 24W Redonda", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 22000, sortOrder: 5 },
  { id: "40000000-0000-4000-8000-000000000026", productId: "20000000-0000-4000-8000-000000000012", sku: "IC02-24W", finish: "Cuadrada 24W", color: "Luz blanca", colorHex: "#F4F7FF", format: "LED 24W Cuadrada (cód. IC02)", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 22000, sortOrder: 6 },
  { id: "40000000-0000-4000-8000-000000000027", productId: "20000000-0000-4000-8000-000000000013", sku: "IR02-PASTEL", finish: "Redonda Pastel 18W", color: "Luz LED Pastel", colorHex: "#FFF3D6", format: "LED 18W Redonda Pastel (cód. IR02)", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 10000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000028", productId: "20000000-0000-4000-8000-000000000013", sku: "IR01-PASTEL", finish: "Redonda Pastel 24W", color: "Luz LED Pastel", colorHex: "#FFF3D6", format: "LED 24W Redonda Pastel (cód. IR01)", lengthMm: null, widthMm: null, thicknessMm: 12, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 15000, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000029", productId: "20000000-0000-4000-8000-000000000014", sku: "P05", finish: "Perfil UV", color: "Metálico / PVC", colorHex: "#C68A38", format: "Perfil UV 2,44 m", lengthMm: 2440, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 18000, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000030", productId: "20000000-0000-4000-8000-000000000014", sku: "P06", finish: "Cenefa", color: "Decorativa", colorHex: "#D6D6D3", format: "Cenefa", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 18000, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000031", productId: "20000000-0000-4000-8000-000000000014", sku: "P13", finish: "Perfil WPC", color: "Interior", colorHex: "#7C4B27", format: "Perfil WPC 2,90 m", lengthMm: 2900, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 18000, sortOrder: 3 },
  { id: "40000000-0000-4000-8000-000000000032", productId: "20000000-0000-4000-8000-000000000014", sku: "P16", finish: "Perfil WPC Exterior", color: "Exterior", colorHex: "#5C3416", format: "Perfil WPC Exterior", lengthMm: 2900, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 35000, sortOrder: 4 },
  { id: "40000000-0000-4000-8000-000000000033", productId: "20000000-0000-4000-8000-000000000014", sku: "P09", finish: "Cinta Dorada", color: "Dorado", colorHex: "#D8A14B", format: "Cinta Dorada × 1,5 cm", lengthMm: null, widthMm: 15, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 25000, sortOrder: 5 },
  { id: "40000000-0000-4000-8000-000000000034", productId: "20000000-0000-4000-8000-000000000015", sku: "T01", finish: "Tornillo Lenteja", color: "Acero", colorHex: "#8E97A4", format: "Tornillo Lenteja (unidad)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 50, sortOrder: 1 },
  { id: "40000000-0000-4000-8000-000000000035", productId: "20000000-0000-4000-8000-000000000015", sku: "T01-CAJA", finish: "Tornillo Lenteja", color: "Acero", colorHex: "#8E97A4", format: "Tornillo Lenteja - Caja (cód. T01)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "box", coverageM2: null, unitsPerBox: null, priceRetail: null, sortOrder: 2 },
  { id: "40000000-0000-4000-8000-000000000036", productId: "20000000-0000-4000-8000-000000000015", sku: "T02", finish: "Tornillo Estructura", color: "Acero", colorHex: "#7C8592", format: "Tornillo Estructura (unidad)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 50, sortOrder: 3 },
  { id: "40000000-0000-4000-8000-000000000037", productId: "20000000-0000-4000-8000-000000000015", sku: "T02-CAJA", finish: "Tornillo Estructura", color: "Acero", colorHex: "#7C8592", format: "Tornillo Estructura - Caja (cód. T02)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "box", coverageM2: null, unitsPerBox: null, priceRetail: null, sortOrder: 4 },
  { id: "40000000-0000-4000-8000-000000000038", productId: "20000000-0000-4000-8000-000000000015", sku: "T03", finish: "Autoperforante", color: "Acero", colorHex: "#6D7682", format: "Tornillo Autoperforante", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "pack", coverageM2: null, unitsPerBox: null, priceRetail: 3800, sortOrder: 5 },
  { id: "40000000-0000-4000-8000-000000000039", productId: "20000000-0000-4000-8000-000000000015", sku: "E04", finish: "Anclaje WPC", color: "Acero", colorHex: "#A7B0BC", format: "Anclaje (unidad)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 1000, sortOrder: 6 },
  { id: "40000000-0000-4000-8000-000000000040", productId: "20000000-0000-4000-8000-000000000015", sku: "E04-BOLSA", finish: "Anclaje WPC", color: "Acero", colorHex: "#A7B0BC", format: "Anclaje Bolsa (cód. E04)", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "pack", coverageM2: null, unitsPerBox: null, priceRetail: null, sortOrder: 7 },
  { id: "40000000-0000-4000-8000-000000000041", productId: "20000000-0000-4000-8000-000000000015", sku: "E05", finish: "Anclaje Exterior", color: "Inoxidable", colorHex: "#949EA9", format: "Anclaje Exterior", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 1000, sortOrder: 8 },
  { id: "40000000-0000-4000-8000-000000000042", productId: "20000000-0000-4000-8000-000000000015", sku: "PU", finish: "Puntillas", color: "Acero", colorHex: "#5F6773", format: "Puntillas", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "pack", coverageM2: null, unitsPerBox: null, priceRetail: 11000, sortOrder: 9 },
  { id: "40000000-0000-4000-8000-000000000043", productId: "20000000-0000-4000-8000-000000000016", sku: "PG", finish: "Adhesivo montaje", color: "SJ", colorHex: "#E86A17", format: "Pegante SJ", lengthMm: null, widthMm: null, thicknessMm: null, saleUnit: "unit", coverageM2: null, unitsPerBox: null, priceRetail: 20000, sortOrder: 1 },
);

const esc = (s) => String(s).replace(/'/g, "''");
const sqlStr = (s) => (s == null ? "NULL" : `'${esc(s)}'`);
const sqlNum = (n) => (n == null ? "NULL" : String(n));

// ---------- GENERATE D1 (SQLite) ----------
const d1Lines = [
  "-- Seed oficial generado automáticamente por scripts/generate-catalog-seeds.mjs (Cloudflare D1 / SQLite)",
  "-- Fuente: Lista_de_precios_JC_Castor.docx + Catalogo_JC_Castor.pdf",
  "",
  "INSERT OR IGNORE INTO site_settings (id) VALUES (1);",
  "",
  "-- 5 Categorías principales",
  "INSERT OR IGNORE INTO categories (id, slug, name, description, image_url, sort_order, is_active) VALUES",
  CATEGORIES.map(
    (c, i) =>
      `  (${sqlStr(c.id)}, ${sqlStr(c.slug)}, ${sqlStr(c.name)}, ${sqlStr(c.description)}, ${sqlStr(c.imageUrl)}, ${c.sortOrder}, 1)${i < CATEGORIES.length - 1 ? "," : ";"}`,
  ).join("\n"),
  "",
  `-- ${products.length} Productos individuales`,
  "INSERT OR IGNORE INTO products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active) VALUES",
  products
    .map(
      (p, i) =>
        `  (${sqlStr(p.id)}, ${sqlStr(p.categoryId)}, ${sqlStr(p.slug)}, ${sqlStr(p.name)}, ${sqlStr(p.shortDesc)}, ${sqlStr(p.longDesc)}, ${sqlStr(JSON.stringify(p.specs))}, ${sqlStr(JSON.stringify(p.features))}, ${p.isFeatured ? 1 : 0}, 1)${i < products.length - 1 ? "," : ";"}`,
    )
    .join("\n"),
  "",
  `-- ${images.length} Imágenes de productos`,
  "INSERT OR IGNORE INTO product_images (id, product_id, url, alt, sort_order, is_cover) VALUES",
  images
    .map(
      (img, i) =>
        `  (${sqlStr(img.id)}, ${sqlStr(img.productId)}, ${sqlStr(img.url)}, ${sqlStr(img.alt)}, ${img.sortOrder}, ${img.isCover ? 1 : 0})${i < images.length - 1 ? "," : ";"}`,
    )
    .join("\n"),
  "",
  `-- ${variants.length} Variantes / SKUs`,
  "INSERT OR IGNORE INTO product_variants (id, product_id, sku, finish, color, color_hex, format, length_mm, width_mm, thickness_mm, sale_unit, coverage_m2_per_unit, units_per_box, price_retail, price_wholesale, wholesale_min_qty, stock_status, is_active, sort_order) VALUES",
  variants
    .map(
      (v, i) =>
        `  (${sqlStr(v.id)}, ${sqlStr(v.productId)}, ${sqlStr(v.sku)}, ${sqlStr(v.finish)}, ${sqlStr(v.color)}, ${sqlStr(v.colorHex)}, ${sqlStr(v.format)}, ${sqlNum(v.lengthMm)}, ${sqlNum(v.widthMm)}, ${sqlNum(v.thicknessMm)}, ${sqlStr(v.saleUnit)}, ${sqlNum(v.coverageM2)}, ${sqlNum(v.unitsPerBox)}, ${sqlNum(v.priceRetail)}, NULL, NULL, 'available', 1, ${v.sortOrder ?? 1})${i < variants.length - 1 ? "," : ";"}`,
    )
    .join("\n"),
  "",
];

fs.writeFileSync(path.join(ROOT, "migrations/d1/0002_seed.sql"), d1Lines.join("\n"));

// ---------- GENERATE POSTGRES (Supabase) ----------
const pgLines = [
  "-- Seed oficial generado automáticamente por scripts/generate-catalog-seeds.mjs (PostgreSQL / Supabase)",
  "-- Fuente: Lista_de_precios_JC_Castor.docx + Catalogo_JC_Castor.pdf",
  "",
  "insert into site_settings (id) values (1) on conflict (id) do nothing;",
  "",
  "insert into categories (id, slug, name, description, image_url, sort_order, is_active) values",
  CATEGORIES.map(
    (c, i) =>
      `  (${sqlStr(c.id)}, ${sqlStr(c.slug)}, ${sqlStr(c.name)}, ${sqlStr(c.description)}, ${sqlStr(c.imageUrl)}, ${c.sortOrder}, true)${i < CATEGORIES.length - 1 ? "," : "\non conflict (slug) do nothing;"}`,
  ).join("\n"),
  "",
  "insert into products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active) values",
  products
    .map(
      (p, i) =>
        `  (${sqlStr(p.id)}, ${sqlStr(p.categoryId)}, ${sqlStr(p.slug)}, ${sqlStr(p.name)}, ${sqlStr(p.shortDesc)}, ${sqlStr(p.longDesc)}, ${sqlStr(JSON.stringify(p.specs))}::jsonb, array[${p.features.map((f) => sqlStr(f)).join(",")}], ${p.isFeatured ? "true" : "false"}, true)${i < products.length - 1 ? "," : "\non conflict (slug) do nothing;"}`,
    )
    .join("\n"),
  "",
  "insert into product_images (id, product_id, url, alt, sort_order, is_cover) values",
  images
    .map(
      (img, i) =>
        `  (${sqlStr(img.id)}, ${sqlStr(img.productId)}, ${sqlStr(img.url)}, ${sqlStr(img.alt)}, ${img.sortOrder}, ${img.isCover ? "true" : "false"})${i < images.length - 1 ? "," : "\non conflict (id) do nothing;"}`,
    )
    .join("\n"),
  "",
  "insert into product_variants (id, product_id, sku, finish, color, color_hex, format, length_mm, width_mm, thickness_mm, sale_unit, coverage_m2_per_unit, units_per_box, price_retail, price_wholesale, wholesale_min_qty, stock_status, is_active, sort_order) values",
  variants
    .map(
      (v, i) =>
        `  (${sqlStr(v.id)}, ${sqlStr(v.productId)}, ${sqlStr(v.sku)}, ${sqlStr(v.finish)}, ${sqlStr(v.color)}, ${sqlStr(v.colorHex)}, ${sqlStr(v.format)}, ${sqlNum(v.lengthMm)}, ${sqlNum(v.widthMm)}, ${sqlNum(v.thicknessMm)}, ${sqlStr(v.saleUnit)}, ${sqlNum(v.coverageM2)}, ${sqlNum(v.unitsPerBox)}, ${sqlNum(v.priceRetail)}, null, null, 'available', true, ${v.sortOrder ?? 1})${i < variants.length - 1 ? "," : "\non conflict (sku) do nothing;"}`,
    )
    .join("\n"),
  "",
];

fs.writeFileSync(path.join(ROOT, "migrations/postgres/0003_seed.sql"), pgLines.join("\n"));

// ---------- GENERATE CHECKPOINT TRACKER ----------
const doneCount = tracker.filter((t) => t.done).length;
const pendingItems = tracker.filter((t) => !t.done);
const nextBatch = pendingItems.slice(0, 6);

const grouped = new Map();
for (const row of tracker) {
  if (!grouped.has(row.section)) grouped.set(row.section, []);
  grouped.get(row.section).push(row);
}

const md = [
  "# Progreso de Imágenes Generadas — \"Así se ve instalado\"",
  "",
  "> **Archivo de control automático** generado por `scripts/generate-catalog-seeds.mjs`.",
  "> Cada vez que generes y guardes nuevas imágenes `*-instalado.jpg` en `public/images/referencias/`, ejecuta:",
  "> ```powershell",
  "> node scripts/generate-catalog-seeds.mjs",
  "> npx.cmd wrangler d1 execute pvc-jc-castor --local --command \"DELETE FROM product_images; DELETE FROM product_variants; DELETE FROM products; DELETE FROM categories;\"",
  "> npx.cmd wrangler d1 execute pvc-jc-castor --local --file \"migrations/d1/0002_seed.sql\"",
  "> ```",
  "> El script detecta automáticamente qué archivos ya existen en disco, activa la pestaña **\"Foto catálogo | Así se ve instalado\"** en esos productos y actualiza esta lista.",
  "",
  `## Resumen general: **${doneCount} / ${tracker.length} listas** (${pendingItems.length} pendientes)`,
  "",
  "### Próxima tanda recomendada para retomar (cuando se renueve la cuota de imágenes)",
  ...nextBatch.map(
    (item) =>
      `- [ ] **${item.refCode}** (\`${item.sku}\`) — ${item.name}  \n  - Base real: \`public${item.catalogUrl}\`  \n  - Destino (960×720 JPEG q85): \`public${item.installedUrl}\``,
  ),
  "",
  "---",
  "",
];

for (const [section, rows] of grouped.entries()) {
  const secDone = rows.filter((r) => r.done).length;
  md.push(`## ${section} — ${secDone}/${rows.length} listas`);
  md.push("");
  md.push("| Estado | Ref. | SKU | Producto | Foto real base | Imagen instalada destino |");
  md.push("|---|---|---|---|---|---|");
  for (const r of rows) {
    md.push(
      `| ${r.done ? "✅ Listo" : "⏳ Pendiente"} | \`${r.refCode}\` | \`${r.sku}\` | ${r.name} | \`public${r.catalogUrl}\` | \`public${r.installedUrl}\` |`,
    );
  }
  md.push("");
}

fs.writeFileSync(path.join(ROOT, "docs/PROGRESO_IMAGENES_INSTALADAS.md"), md.join("\n"));

console.log(
  JSON.stringify(
    {
      categories: CATEGORIES.length,
      products: products.length,
      images: images.length,
      variants: variants.length,
      installedDone: doneCount,
      installedTotal: tracker.length,
      installedPending: pendingItems.length,
      nextToGenerate: nextBatch.map((x) => x.refCode),
    },
    null,
    2,
  ),
);
