import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import type { CatalogRepository } from "@/lib/data/repository";
import { slugify } from "@/lib/utils";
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
import { BusinessHours } from "@/types/domain";

const STORAGE_BUCKET = "catalog-images";

type SupaRow = Record<string, unknown>;

function mapCategory(row: SupaRow): Category {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    description: row.description ? String(row.description) : null,
    imageUrl: row.image_url ? String(row.image_url) : null,
    sortOrder: Number(row.sort_order ?? 0),
    isActive: Boolean(row.is_active),
  };
}

function mapVariant(row: SupaRow): Variant {
  return {
    id: String(row.id),
    productId: String(row.product_id),
    sku: String(row.sku),
    finish: row.finish ? String(row.finish) : null,
    color: row.color ? String(row.color) : null,
    colorHex: row.color_hex ? String(row.color_hex) : null,
    format: row.format ? String(row.format) : null,
    lengthMm: row.length_mm != null ? Number(row.length_mm) : null,
    widthMm: row.width_mm != null ? Number(row.width_mm) : null,
    thicknessMm: row.thickness_mm != null ? Number(row.thickness_mm) : null,
    saleUnit: (row.sale_unit as Variant["saleUnit"]) ?? "unit",
    coverageM2PerUnit:
      row.coverage_m2_per_unit != null ? Number(row.coverage_m2_per_unit) : null,
    unitsPerBox: row.units_per_box != null ? Number(row.units_per_box) : null,
    priceRetail: row.price_retail != null ? Number(row.price_retail) : null,
    priceWholesale:
      row.price_wholesale != null ? Number(row.price_wholesale) : null,
    wholesaleMinQty:
      row.wholesale_min_qty != null ? Number(row.wholesale_min_qty) : null,
    stockStatus: (row.stock_status as Variant["stockStatus"]) ?? "available",
    stockQty: row.stock_qty != null ? Number(row.stock_qty) : null,
    sortOrder: row.sort_order != null ? Number(row.sort_order) : 0,
    isActive: Boolean(row.is_active),
  };
}

function mapProduct(row: SupaRow): Product {
  const specsRaw = row.specs;
  const specs: Record<string, string> = {};
  if (specsRaw && typeof specsRaw === "object" && !Array.isArray(specsRaw)) {
    for (const [k, v] of Object.entries(specsRaw)) {
      specs[k] = String(v);
    }
  }
  const features = Array.isArray(row.features)
    ? row.features.map((f) => String(f))
    : [];

  return {
    id: String(row.id),
    categoryId: String(row.category_id),
    slug: String(row.slug),
    name: String(row.name),
    shortDesc: row.short_desc ? String(row.short_desc) : null,
    longDesc: row.long_desc ? String(row.long_desc) : null,
    specs,
    features,
    isFeatured: Boolean(row.is_featured),
    isActive: Boolean(row.is_active),
    seoTitle: row.seo_title ? String(row.seo_title) : null,
    seoDescription: row.seo_description ? String(row.seo_description) : null,
    coverImageUrl: row.cover_image_url ? String(row.cover_image_url) : null,
    priceFromRetail:
      row.price_from_retail != null ? Number(row.price_from_retail) : null,
    priceFromWholesale:
      row.price_from_wholesale != null ? Number(row.price_from_wholesale) : null,
  };
}

export class SupabaseCatalogRepository implements CatalogRepository {
  private readonly client: SupabaseClient;

  constructor(url: string, serviceRoleKey: string) {
    this.client = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  async listCategories(): Promise<Category[]> {
    const { data, error } = await this.client
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => mapCategory(r as SupaRow));
  }

  async listAllCategoriesAdmin(): Promise<Category[]> {
    const { data, error } = await this.client
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => mapCategory(r as SupaRow));
  }

  async listProducts(filters: ProductFilters): Promise<Paginated<Product>> {
    const page = Math.max(1, filters.page ?? 1);
    const pageSize = Math.min(48, Math.max(1, filters.pageSize ?? 24));
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = this.client
      .from("v_catalog_products")
      .select("*", { count: "exact" });

    if (filters.categorySlug) {
      const { data: cat } = await this.client
        .from("categories")
        .select("id")
        .eq("slug", filters.categorySlug)
        .eq("is_active", true)
        .maybeSingle();
      if (!cat) return { items: [], total: 0, page, pageSize };
      query = query.eq("category_id", String((cat as SupaRow).id));
    }

    if (filters.q && filters.q.trim().length > 0) {
      const safe = filters.q.trim().replace(/[%,]/g, " ");
      query = query.or(`name.ilike.%${safe}%,short_desc.ilike.%${safe}%`);
    }

    const priceCol =
      filters.modality === "mayor" ? "price_from_wholesale" : "price_from_retail";

    if (filters.sort === "name") query = query.order("name", { ascending: true });
    else if (filters.sort === "price_asc") {
      query = query.order(priceCol, { ascending: true, nullsFirst: false });
    } else if (filters.sort === "price_desc") {
      query = query.order(priceCol, { ascending: false, nullsFirst: false });
    } else {
      query = query
        .order("is_featured", { ascending: false })
        .order("name", { ascending: true });
    }

    const { data, count, error } = await query.range(from, to);
    if (error) throw error;

    return {
      items: (data ?? []).map((r) => mapProduct(r as SupaRow)),
      total: count ?? 0,
      page,
      pageSize,
    };
  }

  async listAllProductsAdmin(): Promise<Product[]> {
    const { data, error } = await this.client
      .from("products")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((r) => mapProduct(r as SupaRow));
  }

  async getProductBySlug(slug: string): Promise<ProductWithVariants | null> {
    const { data: prod, error } = await this.client
      .from("v_catalog_products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    if (!prod) return null;

    const p = mapProduct(prod as SupaRow);
    const [catRes, varRes, imgRes] = await Promise.all([
      this.client.from("categories").select("*").eq("id", p.categoryId).single(),
      this.client
        .from("product_variants")
        .select("*")
        .eq("product_id", p.id)
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      this.client
        .from("product_images")
        .select("*")
        .eq("product_id", p.id)
        .order("is_cover", { ascending: false })
        .order("sort_order", { ascending: true }),
    ]);

    return {
      ...p,
      category: mapCategory((catRes.data ?? {}) as SupaRow),
      variants: (varRes.data ?? []).map((v) => mapVariant(v as SupaRow)),
      images: (imgRes.data ?? []).map((i) => {
        const r = i as SupaRow;
        return {
          id: String(r.id),
          url: String(r.url),
          alt: String(r.alt),
          sortOrder: Number(r.sort_order ?? 0),
          isCover: Boolean(r.is_cover),
          variantId: r.variant_id ? String(r.variant_id) : null,
        };
      }),
    };
  }

  async getProductByIdAdmin(id: string): Promise<ProductWithVariants | null> {
    const { data: prod, error } = await this.client
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (!prod) return null;

    const p = mapProduct(prod as SupaRow);
    const [catRes, varRes, imgRes] = await Promise.all([
      this.client.from("categories").select("*").eq("id", p.categoryId).single(),
      this.client
        .from("product_variants")
        .select("*")
        .eq("product_id", p.id)
        .order("sort_order", { ascending: true }),
      this.client
        .from("product_images")
        .select("*")
        .eq("product_id", p.id)
        .order("is_cover", { ascending: false })
        .order("sort_order", { ascending: true }),
    ]);

    return {
      ...p,
      category: mapCategory((catRes.data ?? {}) as SupaRow),
      variants: (varRes.data ?? []).map((v) => mapVariant(v as SupaRow)),
      images: (imgRes.data ?? []).map((i) => {
        const r = i as SupaRow;
        return {
          id: String(r.id),
          url: String(r.url),
          alt: String(r.alt),
          sortOrder: Number(r.sort_order ?? 0),
          isCover: Boolean(r.is_cover),
          variantId: r.variant_id ? String(r.variant_id) : null,
        };
      }),
    };
  }

  async getFilterFacets(categorySlug?: string): Promise<FilterFacets> {
    let productIds: string[] | null = null;
    if (categorySlug) {
      const { data: cat } = await this.client
        .from("categories")
        .select("id")
        .eq("slug", categorySlug)
        .maybeSingle();
      if (!cat) return { finishes: [], colors: [], formats: [] };
      const { data: prods } = await this.client
        .from("products")
        .select("id")
        .eq("category_id", String((cat as SupaRow).id))
        .eq("is_active", true);
      productIds = (prods ?? []).map((p) => String((p as SupaRow).id));
      if (productIds.length === 0) return { finishes: [], colors: [], formats: [] };
    }

    let query = this.client
      .from("product_variants")
      .select("finish, color, format")
      .eq("is_active", true);
    if (productIds) query = query.in("product_id", productIds);

    const { data, error } = await query;
    if (error) throw error;

    const finishes = new Set<string>();
    const colors = new Set<string>();
    const formats = new Set<string>();
    for (const raw of data ?? []) {
      const r = raw as SupaRow;
      if (r.finish) finishes.add(String(r.finish));
      if (r.color) colors.add(String(r.color));
      if (r.format) formats.add(String(r.format));
    }
    return {
      finishes: [...finishes].sort(),
      colors: [...colors].sort(),
      formats: [...formats].sort(),
    };
  }

  async getSiteSettings(): Promise<SiteSettings> {
    const { data, error } = await this.client
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return DEFAULT_SITE_SETTINGS;

    const r = data as SupaRow;
    const parsedHours = BusinessHours.safeParse(r.business_hours);
    return {
      businessName: String(r.business_name ?? DEFAULT_SITE_SETTINGS.businessName),
      whatsappNumber: String(r.whatsapp_number ?? DEFAULT_SITE_SETTINGS.whatsappNumber),
      whatsappDisplay: String(r.whatsapp_display ?? DEFAULT_SITE_SETTINGS.whatsappDisplay),
      instagramUrl: String(r.instagram_url ?? DEFAULT_SITE_SETTINGS.instagramUrl),
      address: String(r.address ?? DEFAULT_SITE_SETTINGS.address),
      timezone: String(r.timezone ?? DEFAULT_SITE_SETTINGS.timezone),
      businessHours: parsedHours.success
        ? parsedHours.data
        : DEFAULT_SITE_SETTINGS.businessHours,
      defaultWastePercent: Number(
        r.default_waste_percent ?? DEFAULT_SITE_SETTINGS.defaultWastePercent,
      ),
      quoteDisclaimer: String(
        r.quote_disclaimer ?? DEFAULT_SITE_SETTINGS.quoteDisclaimer,
      ),
      waMessageFooter: r.wa_message_footer ? String(r.wa_message_footer) : null,
    };
  }

  async logQuote(
    input: QuoteLogInput,
    meta?: { userAgent?: string; ipHash?: string },
  ): Promise<{ id: string }> {
    const { data, error } = await this.client
      .from("quotes")
      .insert({
        folio: input.folio,
        modality: input.modality,
        customer_name: input.customer.name,
        customer_city: input.customer.city,
        customer_type: input.customer.type,
        notes: input.customer.notes ?? null,
        items: input.items,
        est_total: input.estTotal,
        status: "sent",
        user_agent: meta?.userAgent?.slice(0, 200) ?? null,
        ip_hash: meta?.ipHash ?? null,
      })
      .select("id")
      .single();
    if (error) throw error;
    return { id: String((data as SupaRow).id) };
  }

  async upsertCategory(input: CategoryUpsertInput): Promise<Category> {
    const payload = {
      ...(input.id ? { id: input.id } : {}),
      slug: input.slug || slugify(input.name),
      name: input.name,
      description: input.description ?? null,
      image_url: input.imageUrl ?? null,
      sort_order: input.sortOrder ?? 0,
      is_active: input.isActive !== false,
    };
    const { data, error } = await this.client
      .from("categories")
      .upsert(payload)
      .select("*")
      .single();
    if (error) throw error;
    return mapCategory(data as SupaRow);
  }

  async deleteCategory(id: string): Promise<void> {
    const { error } = await this.client.from("categories").delete().eq("id", id);
    if (error) throw error;
  }

  async upsertProduct(input: ProductUpsertInput): Promise<Product> {
    const payload = {
      ...(input.id ? { id: input.id } : {}),
      category_id: input.categoryId,
      slug: input.slug || slugify(input.name),
      name: input.name,
      short_desc: input.shortDesc ?? null,
      long_desc: input.longDesc ?? null,
      specs: input.specs ?? {},
      features: input.features ?? [],
      is_featured: Boolean(input.isFeatured),
      is_active: input.isActive !== false,
      seo_title: input.seoTitle ?? null,
      seo_description: input.seoDescription ?? null,
    };
    const { data, error } = await this.client
      .from("products")
      .upsert(payload)
      .select("*")
      .single();
    if (error) throw error;
    return mapProduct(data as SupaRow);
  }

  async deleteProduct(id: string): Promise<void> {
    const { error } = await this.client.from("products").delete().eq("id", id);
    if (error) throw error;
  }

  async upsertVariant(input: VariantUpsertInput): Promise<Variant> {
    const payload = {
      ...(input.id ? { id: input.id } : {}),
      product_id: input.productId,
      sku: input.sku,
      finish: input.finish ?? null,
      color: input.color ?? null,
      color_hex: input.colorHex ?? null,
      format: input.format ?? null,
      length_mm: input.lengthMm ?? null,
      width_mm: input.widthMm ?? null,
      thickness_mm: input.thicknessMm ?? null,
      sale_unit: input.saleUnit ?? "unit",
      coverage_m2_per_unit: input.coverageM2PerUnit ?? null,
      units_per_box: input.unitsPerBox ?? null,
      price_retail: input.priceRetail ?? null,
      price_wholesale: input.priceWholesale ?? null,
      wholesale_min_qty: input.wholesaleMinQty ?? null,
      stock_status: input.stockStatus ?? "available",
      stock_qty: input.stockQty ?? null,
      sort_order: input.sortOrder ?? 0,
      is_active: input.isActive !== false,
    };
    const { data, error } = await this.client
      .from("product_variants")
      .upsert(payload)
      .select("*")
      .single();
    if (error) throw error;
    return mapVariant(data as SupaRow);
  }

  async deleteVariant(id: string): Promise<void> {
    const { error } = await this.client
      .from("product_variants")
      .delete()
      .eq("id", id);
    if (error) throw error;
  }

  async addProductImage(input: ProductImageInput): Promise<ProductImage> {
    if (input.isCover) {
      await this.client
        .from("product_images")
        .update({ is_cover: false })
        .eq("product_id", input.productId);
    }
    const { data, error } = await this.client
      .from("product_images")
      .insert({
        product_id: input.productId,
        variant_id: input.variantId ?? null,
        url: input.url,
        alt: input.alt,
        sort_order: input.sortOrder ?? 0,
        is_cover: Boolean(input.isCover),
      })
      .select("*")
      .single();
    if (error) throw error;
    const r = data as SupaRow;
    return {
      id: String(r.id),
      url: String(r.url),
      alt: String(r.alt),
      sortOrder: Number(r.sort_order ?? 0),
      isCover: Boolean(r.is_cover),
      variantId: r.variant_id ? String(r.variant_id) : null,
    };
  }

  async deleteProductImage(id: string): Promise<void> {
    const { error } = await this.client
      .from("product_images")
      .delete()
      .eq("id", id);
    if (error) throw error;
  }

  async updateSiteSettings(input: Partial<SiteSettings>): Promise<SiteSettings> {
    const current = await this.getSiteSettings();
    const merged: SiteSettings = { ...current, ...input };
    const { error } = await this.client.from("site_settings").upsert({
      id: 1,
      business_name: merged.businessName,
      whatsapp_number: merged.whatsappNumber,
      whatsapp_display: merged.whatsappDisplay,
      instagram_url: merged.instagramUrl,
      address: merged.address,
      timezone: merged.timezone,
      business_hours: merged.businessHours,
      default_waste_percent: merged.defaultWastePercent,
      quote_disclaimer: merged.quoteDisclaimer,
      wa_message_footer: merged.waMessageFooter,
    });
    if (error) throw error;
    return merged;
  }

  async createImageUploadUrl(input: {
    filename: string;
    contentType: string;
  }): Promise<{ uploadUrl: string; publicUrl: string }> {
    const ext =
      input.contentType === "image/png"
        ? "png"
        : input.contentType === "image/webp"
          ? "webp"
          : input.contentType === "image/avif"
            ? "avif"
            : "jpg";
    const path = `products/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const { data, error } = await this.client.storage
      .from(STORAGE_BUCKET)
      .createSignedUploadUrl(path);
    if (error || !data) throw error ?? new Error("No se pudo generar URL de subida");
    const pub = this.client.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    return {
      uploadUrl: data.signedUrl,
      publicUrl: pub.data.publicUrl,
    };
  }
}
