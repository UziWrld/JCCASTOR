import type {
  Category,
  CategoryUpsertInput,
  FilterFacets,
  Paginated,
  Product,
  ProductFilters,
  ProductImage,
  ProductImageInput,
  ProductUpsertInput,
  ProductWithVariants,
  QuoteLogInput,
  SiteSettings,
  Variant,
  VariantUpsertInput,
} from "@/types/domain";

export interface CatalogRepository {
  // Lectura pública
  listCategories(): Promise<Category[]>;
  listProducts(filters: ProductFilters): Promise<Paginated<Product>>;
  getProductBySlug(slug: string): Promise<ProductWithVariants | null>;
  getFilterFacets(categorySlug?: string): Promise<FilterFacets>;
  getSiteSettings(): Promise<SiteSettings>;
  logQuote?(input: QuoteLogInput, meta?: { userAgent?: string; ipHash?: string }): Promise<{ id: string }>;

  // Lectura admin
  listAllCategoriesAdmin?(): Promise<Category[]>;
  listAllProductsAdmin?(): Promise<Product[]>;
  getProductByIdAdmin?(id: string): Promise<ProductWithVariants | null>;

  // Escritura admin (requiere auth)
  upsertCategory(input: CategoryUpsertInput): Promise<Category>;
  deleteCategory(id: string): Promise<void>;
  upsertProduct(input: ProductUpsertInput): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  upsertVariant(input: VariantUpsertInput): Promise<Variant>;
  deleteVariant(id: string): Promise<void>;
  addProductImage?(input: ProductImageInput): Promise<ProductImage>;
  deleteProductImage?(id: string): Promise<void>;
  updateSiteSettings(input: Partial<SiteSettings>): Promise<SiteSettings>;
  createImageUploadUrl(input: {
    filename: string;
    contentType: string;
  }): Promise<{ uploadUrl: string; publicUrl: string }>;
}
