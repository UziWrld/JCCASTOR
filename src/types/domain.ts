import { z } from "zod";

export const Modality = z.enum(["detal", "mayor"]);
export type Modality = z.infer<typeof Modality>;

export const SaleUnit = z.enum(["unit", "box", "m2", "ml", "pack"]);
export type SaleUnit = z.infer<typeof SaleUnit>;

export const StockStatus = z.enum([
  "available",
  "on_request",
  "low",
  "out_of_stock",
]);
export type StockStatus = z.infer<typeof StockStatus>;

export const CustomerType = z.enum(["hogar", "maestro", "constructora"]);
export type CustomerType = z.infer<typeof CustomerType>;

export const QuoteStatus = z.enum(["sent", "contacted", "closed", "discarded"]);
export type QuoteStatus = z.infer<typeof QuoteStatus>;

export const SafeUrl = z
  .string()
  .min(1)
  .refine(
    (val) =>
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    { message: "URL inválida" },
  );

export const Variant = z.object({
  id: z.string(),
  productId: z.string(),
  sku: z.string(),
  finish: z.string().nullable(),
  color: z.string().nullable(),
  colorHex: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .nullable(),
  format: z.string().nullable(),
  lengthMm: z.number().int().nullable(),
  widthMm: z.number().int().nullable(),
  thicknessMm: z.number().nullable(),
  saleUnit: SaleUnit,
  coverageM2PerUnit: z.number().positive().nullable(),
  unitsPerBox: z.number().int().positive().nullable(),
  priceRetail: z.number().int().nonnegative().nullable(),
  priceWholesale: z.number().int().nonnegative().nullable(),
  wholesaleMinQty: z.number().int().positive().nullable(),
  stockStatus: StockStatus,
  stockQty: z.number().int().nonnegative().nullable().optional(),
  sortOrder: z.number().int().optional(),
  isActive: z.boolean(),
});
export type Variant = z.infer<typeof Variant>;

export const Category = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  imageUrl: SafeUrl.nullable(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
export type Category = z.infer<typeof Category>;

export const ProductImage = z.object({
  id: z.string(),
  url: SafeUrl,
  alt: z.string(),
  sortOrder: z.number().int(),
  isCover: z.boolean(),
  variantId: z.string().nullable(),
});
export type ProductImage = z.infer<typeof ProductImage>;

export const Product = z.object({
  id: z.string(),
  categoryId: z.string(),
  slug: z.string(),
  name: z.string(),
  shortDesc: z.string().nullable(),
  longDesc: z.string().nullable(),
  specs: z.record(z.string(), z.string()),
  features: z.array(z.string()),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  seoTitle: z.string().nullable().optional(),
  seoDescription: z.string().nullable().optional(),
  coverImageUrl: SafeUrl.nullable(),
  secondaryImageUrl: SafeUrl.nullable().optional(),
  priceFromRetail: z.number().int().nullable(),
  priceFromWholesale: z.number().int().nullable(),
  // Metadatos opcionales enriquecidos para tarjetas y panel admin
  primarySku: z.string().nullable().optional(),
  primarySaleUnit: SaleUnit.nullable().optional(),
  primaryCoverageM2: z.number().positive().nullable().optional(),
  variantCount: z.number().int().nonnegative().optional(),
  imageCount: z.number().int().nonnegative().optional(),
  hasInstalledImage: z.boolean().optional(),
  lowStockCount: z.number().int().nonnegative().optional(),
  outOfStockCount: z.number().int().nonnegative().optional(),
});
export type Product = z.infer<typeof Product>;

export const ProductWithVariants = Product.extend({
  variants: z.array(Variant),
  images: z.array(ProductImage),
  category: Category,
});
export type ProductWithVariants = z.infer<typeof ProductWithVariants>;

export const ProductSort = z.enum([
  "relevance",
  "name",
  "price_asc",
  "price_desc",
  "newest",
]);
export type ProductSort = z.infer<typeof ProductSort>;

export type ProductFilters = {
  categorySlug?: string;
  q?: string;
  finish?: string[];
  color?: string[];
  format?: string[];
  modality?: Modality;
  sort?: ProductSort;
  page?: number;
  pageSize?: number;
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export const DayHoursRange = z.tuple([z.string(), z.string()]);
export const BusinessHours = z.object({
  mon: z.array(DayHoursRange),
  tue: z.array(DayHoursRange),
  wed: z.array(DayHoursRange),
  thu: z.array(DayHoursRange),
  fri: z.array(DayHoursRange),
  sat: z.array(DayHoursRange),
  sun: z.array(DayHoursRange),
});
export type BusinessHours = z.infer<typeof BusinessHours>;

export const SiteSettings = z.object({
  businessName: z.string().min(1).max(80),
  whatsappNumber: z.string().regex(/^\d{10,15}$/),
  whatsappDisplay: z.string().min(5).max(30),
  instagramUrl: SafeUrl,
  address: z.string().min(5).max(200),
  timezone: z.string().min(3).max(60),
  businessHours: BusinessHours,
  defaultWastePercent: z.number().int().min(0).max(40),
  quoteDisclaimer: z.string().min(5).max(300),
  waMessageFooter: z.string().max(240).nullable(),
});
export type SiteSettings = z.infer<typeof SiteSettings>;

export const CustomerInfo = z.object({
  name: z.string().trim().min(2, "Ingresa tu nombre").max(60),
  city: z.string().trim().min(2, "Ingresa tu ciudad o barrio").max(60),
  type: CustomerType,
  needsInstallation: z.boolean().optional(),
  notes: z.string().trim().max(300).optional(),
  hp: z.string().max(0).optional(), // honeypot: debe ir vacío
});
export type CustomerInfo = z.infer<typeof CustomerInfo>;

export const QuoteLine = z.object({
  lineId: z.string().min(1),
  productId: z.string().min(1),
  productName: z.string().min(1).max(160),
  productSlug: z.string().min(1).max(160),
  variantId: z.string().min(1),
  sku: z.string().min(1).max(80),
  variantLabel: z.string().min(1).max(160),
  qty: z.number().positive().max(100000),
  saleUnit: SaleUnit,
  areaM2: z.number().positive().max(100000).optional(),
  wastePercent: z.number().min(0).max(40).optional(),
  unitPrice: z.number().int().nonnegative().nullable(),
  // Campos referenciales locales para recalcular en vivo al alternar Detal/Mayor
  priceRetail: z.number().int().nonnegative().nullable().optional(),
  priceWholesale: z.number().int().nonnegative().nullable().optional(),
  wholesaleMinQty: z.number().int().positive().nullable().optional(),
  coverageM2PerUnit: z.number().positive().nullable().optional(),
  imageUrl: SafeUrl.nullable().optional(),
});
export type QuoteLine = z.infer<typeof QuoteLine>;

export const QuoteLogInput = z.object({
  folio: z.string().regex(/^JC-\d{8}-[A-Z2-9]{4}$/),
  modality: Modality,
  customer: CustomerInfo,
  items: z.array(QuoteLine).min(1).max(25),
  estTotal: z.number().int().nonnegative().nullable(),
  turnstileToken: z.string().optional().default(""),
});
export type QuoteLogInput = z.infer<typeof QuoteLogInput>;

export const QuoteRecord = z.object({
  id: z.string(),
  folio: z.string(),
  modality: Modality,
  customerName: z.string(),
  customerCity: z.string(),
  customerType: CustomerType,
  notes: z.string().nullable(),
  items: z.array(QuoteLine),
  estTotal: z.number().int().nonnegative().nullable(),
  status: QuoteStatus,
  createdAt: z.string(),
});
export type QuoteRecord = z.infer<typeof QuoteRecord>;

export const QuoteStatusUpdateInput = z.object({
  status: QuoteStatus,
});
export type QuoteStatusUpdateInput = z.infer<typeof QuoteStatusUpdateInput>;

export const ProductQuickPatchInput = z.object({
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});
export type ProductQuickPatchInput = z.infer<typeof ProductQuickPatchInput>;

export const ProductImageUpdateInput = z.object({
  alt: z.string().trim().min(2).max(200).optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
  isCover: z.boolean().optional(),
});
export type ProductImageUpdateInput = z.infer<typeof ProductImageUpdateInput>;

// Esquemas de entrada para Admin
export const CategoryUpsertInput = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(400).nullable().optional(),
  imageUrl: SafeUrl.nullable().optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
  isActive: z.boolean().optional(),
});
export type CategoryUpsertInput = z.infer<typeof CategoryUpsertInput>;

export const ProductUpsertInput = z.object({
  id: z.string().optional(),
  categoryId: z.string().min(1),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  name: z.string().trim().min(2).max(160),
  shortDesc: z.string().trim().max(260).nullable().optional(),
  longDesc: z.string().trim().max(2000).nullable().optional(),
  specs: z.record(z.string(), z.string()).optional(),
  features: z.array(z.string().trim().max(160)).max(20).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  seoTitle: z.string().trim().max(160).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
});
export type ProductUpsertInput = z.infer<typeof ProductUpsertInput>;

export const VariantUpsertInput = z.object({
  id: z.string().optional(),
  productId: z.string().min(1),
  sku: z.string().trim().min(2).max(60),
  finish: z.string().trim().max(80).nullable().optional(),
  color: z.string().trim().max(80).nullable().optional(),
  colorHex: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .nullable()
    .optional(),
  format: z.string().trim().max(120).nullable().optional(),
  lengthMm: z.number().int().positive().nullable().optional(),
  widthMm: z.number().int().positive().nullable().optional(),
  thicknessMm: z.number().positive().nullable().optional(),
  saleUnit: SaleUnit.optional(),
  coverageM2PerUnit: z.number().positive().nullable().optional(),
  unitsPerBox: z.number().int().positive().nullable().optional(),
  priceRetail: z.number().int().nonnegative().nullable().optional(),
  priceWholesale: z.number().int().nonnegative().nullable().optional(),
  wholesaleMinQty: z.number().int().positive().nullable().optional(),
  stockStatus: StockStatus.optional(),
  stockQty: z.number().int().nonnegative().nullable().optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
  isActive: z.boolean().optional(),
});
export type VariantUpsertInput = z.infer<typeof VariantUpsertInput>;

export const ProductImageInput = z.object({
  productId: z.string().min(1),
  variantId: z.string().nullable().optional(),
  url: SafeUrl,
  alt: z.string().trim().min(2).max(200),
  sortOrder: z.number().int().min(0).max(999).optional(),
  isCover: z.boolean().optional(),
});
export type ProductImageInput = z.infer<typeof ProductImageInput>;

export const ImageUploadRequest = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  sizeBytes: z.number().int().positive().max(5 * 1024 * 1024).optional(),
});
export type ImageUploadRequest = z.infer<typeof ImageUploadRequest>;

export const FilterFacets = z.object({
  finishes: z.array(z.string()),
  colors: z.array(z.string()),
  formats: z.array(z.string()),
});
export type FilterFacets = z.infer<typeof FilterFacets>;
