import type { ProductImage } from "@/types/domain";

export interface CatalogDesign {
  id: string;
  code: string;
  label: string;
  name: string;
  url: string;
  alt: string;
}

const DESIGN_REF_RE = /^Ref\.\s*([A-Z]{2}-\d{2})(?:\s*[·—-]\s*(.+))?$/i;

export function parseCatalogDesign(img: ProductImage): CatalogDesign | null {
  const match = DESIGN_REF_RE.exec(img.alt.trim());
  if (!match?.[1]) return null;
  const code = match[1].toUpperCase();
  const name = match[2]?.trim() || `Diseño ${code}`;
  return {
    id: img.id,
    code,
    label: `Ref. ${code}`,
    name,
    url: img.url,
    alt: img.alt,
  };
}

export function splitProductImages(images: ProductImage[]): {
  installedImages: ProductImage[];
  catalogDesigns: CatalogDesign[];
} {
  const installedImages: ProductImage[] = [];
  const catalogDesigns: CatalogDesign[] = [];

  for (const img of images) {
    const design = parseCatalogDesign(img);
    if (design) {
      catalogDesigns.push(design);
    } else {
      installedImages.push(img);
    }
  }

  // Asegura que la portada vaya primero en las vistas instaladas
  installedImages.sort((a, b) => {
    if (a.isCover !== b.isCover) return a.isCover ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  return { installedImages, catalogDesigns };
}

const WOOD_KEYWORDS =
  /\b(madera|nogal|roble|caoba|cedro|teca|café|cafe|caramelo|miel|wengué|wengue|castaño|castano|chocolate)\b/i;

export function pickInstalledImageForDesign(
  installedImages: ProductImage[],
  design: CatalogDesign | null,
): ProductImage | null {
  if (installedImages.length === 0) return null;
  if (!design || installedImages.length === 1) return installedImages[0] ?? null;

  const isWood = WOOD_KEYWORDS.test(design.name);
  if (isWood) {
    const woodMatch = installedImages.find((img) =>
      WOOD_KEYWORDS.test(`${img.alt} ${img.url}`),
    );
    if (woodMatch) return woodMatch;
  }

  return installedImages[0] ?? null;
}
