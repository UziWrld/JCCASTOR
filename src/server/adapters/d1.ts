import type { D1Database } from "@cloudflare/workers-types";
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
  ProductImageUpdateInput,
  ProductQuickPatchInput,
  ProductUpsertInput,
  ProductWithVariants,
  QuoteLine,
  QuoteLogInput,
  QuoteRecord,
  QuoteStatus,
  SiteSettings,
  Variant,
  VariantUpsertInput,
} from "@/types/domain";
import { BusinessHours, QuoteLine as QuoteLineSchema } from "@/types/domain";

type D1CategoryRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: number;
};

type D1ProductRow = {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  short_desc: string | null;
  long_desc: string | null;
  specs: string;
  features: string;
  is_featured: number;
  is_active: number;
  seo_title: string | null;
  seo_description: string | null;
  cover_image_url?: string | null;
  secondary_image_url?: string | null;
  price_from_retail?: number | null;
  price_from_wholesale?: number | null;
  primary_sku?: string | null;
  primary_sale_unit?: Variant["saleUnit"] | null;
  primary_coverage_m2?: number | null;
  variant_count?: number | null;
  image_count?: number | null;
  has_installed_image?: number | null;
  low_stock_count?: number | null;
  out_of_stock_count?: number | null;
};

type D1QuoteRow = {
  id: string;
  folio: string;
  modality: QuoteRecord["modality"];
  customer_name: string;
  customer_city: string;
  customer_type: QuoteRecord["customerType"];
  notes: string | null;
  items: string;
  est_total: number | null;
  status: QuoteStatus;
  created_at: string;
};

type D1VariantRow = {
  id: string;
  product_id: string;
  sku: string;
  finish: string | null;
  color: string | null;
  color_hex: string | null;
  format: string | null;
  length_mm: number | null;
  width_mm: number | null;
  thickness_mm: number | null;
  sale_unit: Variant["saleUnit"];
  coverage_m2_per_unit: number | null;
  units_per_box: number | null;
  price_retail: number | null;
  price_wholesale: number | null;
  wholesale_min_qty: number | null;
  stock_status: Variant["stockStatus"];
  stock_qty: number | null;
  sort_order: number;
  is_active: number;
};

type D1ImageRow = {
  id: string;
  product_id: string;
  variant_id: string | null;
  url: string;
  alt: string;
  sort_order: number;
  is_cover: number;
};

type D1SettingsRow = {
  business_name: string;
  whatsapp_number: string;
  whatsapp_display: string;
  instagram_url: string;
  address: string;
  timezone: string;
  business_hours: string;
  default_waste_percent: number;
  quote_disclaimer: string;
  wa_message_footer: string | null;
};

function parseJsonRecord(raw: string | null | undefined): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        out[k] = String(v);
      }
      return out;
    }
    return {};
  } catch {
    return {};
  }
}

function parseJsonStringArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((x) => String(x));
    }
    return [];
  } catch {
    return [];
  }
}

function mapCategory(row: D1CategoryRow): Category {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
    isActive: row.is_active === 1,
  };
}

function mapProduct(row: D1ProductRow): Product {
  return {
    id: row.id,
    categoryId: row.category_id,
    slug: row.slug,
    name: row.name,
    shortDesc: row.short_desc,
    longDesc: row.long_desc,
    specs: parseJsonRecord(row.specs),
    features: parseJsonStringArray(row.features),
    isFeatured: row.is_featured === 1,
    isActive: row.is_active === 1,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    coverImageUrl: row.cover_image_url ?? null,
    secondaryImageUrl: row.secondary_image_url ?? null,
    priceFromRetail: row.price_from_retail ?? null,
    priceFromWholesale: row.price_from_wholesale ?? null,
    ...(row.primary_sku !== undefined ? { primarySku: row.primary_sku } : {}),
    ...(row.primary_sale_unit !== undefined
      ? { primarySaleUnit: row.primary_sale_unit }
      : {}),
    ...(row.primary_coverage_m2 !== undefined
      ? { primaryCoverageM2: row.primary_coverage_m2 }
      : {}),
    ...(row.variant_count != null ? { variantCount: Number(row.variant_count) } : {}),
    ...(row.image_count != null ? { imageCount: Number(row.image_count) } : {}),
    ...(row.has_installed_image != null
      ? { hasInstalledImage: row.has_installed_image === 1 }
      : {}),
    ...(row.low_stock_count != null
      ? { lowStockCount: Number(row.low_stock_count) }
      : {}),
    ...(row.out_of_stock_count != null
      ? { outOfStockCount: Number(row.out_of_stock_count) }
      : {}),
  };
}

function mapQuote(row: D1QuoteRow): QuoteRecord {
  let items: QuoteLine[] = [];
  try {
    const raw: unknown = JSON.parse(row.items);
    if (Array.isArray(raw)) {
      const parsed: QuoteLine[] = [];
      for (const entry of raw) {
        const res = QuoteLineSchema.safeParse(entry);
        if (res.success) parsed.push(res.data);
      }
      items = parsed;
    }
  } catch {
    items = [];
  }
  return {
    id: row.id,
    folio: row.folio,
    modality: row.modality,
    customerName: row.customer_name,
    customerCity: row.customer_city,
    customerType: row.customer_type,
    notes: row.notes,
    items,
    estTotal: row.est_total,
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapVariant(row: D1VariantRow): Variant {
  return {
    id: row.id,
    productId: row.product_id,
    sku: row.sku,
    finish: row.finish,
    color: row.color,
    colorHex: row.color_hex,
    format: row.format,
    lengthMm: row.length_mm,
    widthMm: row.width_mm,
    thicknessMm: row.thickness_mm,
    saleUnit: row.sale_unit,
    coverageM2PerUnit: row.coverage_m2_per_unit,
    unitsPerBox: row.units_per_box,
    priceRetail: row.price_retail,
    priceWholesale: row.price_wholesale,
    wholesaleMinQty: row.wholesale_min_qty,
    stockStatus: row.stock_status,
    stockQty: row.stock_qty,
    sortOrder: row.sort_order,
    isActive: row.is_active === 1,
  };
}

function mapImage(row: D1ImageRow): ProductImage {
  return {
    id: row.id,
    variantId: row.variant_id,
    url: row.url,
    alt: row.alt,
    sortOrder: row.sort_order,
    isCover: row.is_cover === 1,
  };
}

export class D1CatalogRepository implements CatalogRepository {
  constructor(
    private readonly db: D1Database,
    private readonly r2PublicBaseUrl?: string,
  ) {}

  async listCategories(): Promise<Category[]> {
    const res = await this.db
      .prepare(
        "SELECT id, slug, name, description, image_url, sort_order, is_active FROM categories WHERE is_active = 1 ORDER BY sort_order ASC, name ASC",
      )
      .all<D1CategoryRow>();
    return (res.results ?? []).map(mapCategory);
  }

  async listAllCategoriesAdmin(): Promise<Category[]> {
    const res = await this.db
      .prepare(
        "SELECT id, slug, name, description, image_url, sort_order, is_active FROM categories ORDER BY sort_order ASC, name ASC",
      )
      .all<D1CategoryRow>();
    return (res.results ?? []).map(mapCategory);
  }

  async listProducts(filters: ProductFilters): Promise<Paginated<Product>> {
    const page = Math.max(1, filters.page ?? 1);
    const pageSize = Math.min(48, Math.max(1, filters.pageSize ?? 24));
    const offset = (page - 1) * pageSize;

    const where: string[] = ["p.is_active = 1", "c.is_active = 1"];
    const params: unknown[] = [];

    if (filters.categorySlug) {
      where.push("c.slug = ?");
      params.push(filters.categorySlug);
    }

    if (filters.q && filters.q.trim().length > 0) {
      const like = `%${filters.q.trim().toLowerCase()}%`;
      where.push(
        "(LOWER(p.name) LIKE ? OR LOWER(COALESCE(p.short_desc, '')) LIKE ? OR EXISTS (SELECT 1 FROM product_variants vq WHERE vq.product_id = p.id AND vq.is_active = 1 AND (LOWER(vq.sku) LIKE ? OR LOWER(COALESCE(vq.finish, '')) LIKE ? OR LOWER(COALESCE(vq.color, '')) LIKE ?)))",
      );
      params.push(like, like, like, like, like);
    }

    if (filters.finish && filters.finish.length > 0) {
      const placeholders = filters.finish.map(() => "?").join(", ");
      where.push(
        `EXISTS (SELECT 1 FROM product_variants vf WHERE vf.product_id = p.id AND vf.is_active = 1 AND vf.finish IN (${placeholders}))`,
      );
      params.push(...filters.finish);
    }

    if (filters.color && filters.color.length > 0) {
      const placeholders = filters.color.map(() => "?").join(", ");
      where.push(
        `EXISTS (SELECT 1 FROM product_variants vc WHERE vc.product_id = p.id AND vc.is_active = 1 AND vc.color IN (${placeholders}))`,
      );
      params.push(...filters.color);
    }

    if (filters.format && filters.format.length > 0) {
      const placeholders = filters.format.map(() => "?").join(", ");
      where.push(
        `EXISTS (SELECT 1 FROM product_variants vfm WHERE vfm.product_id = p.id AND vfm.is_active = 1 AND vfm.format IN (${placeholders}))`,
      );
      params.push(...filters.format);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

    const priceExpr =
      filters.modality === "mayor"
        ? "COALESCE(price_from_wholesale, price_from_retail)"
        : "price_from_retail";

    const trimmedQ = filters.q?.trim().toLowerCase() ?? "";
    const exactSkuOrder =
      trimmedQ.length > 0
        ? "CASE WHEN EXISTS (SELECT 1 FROM product_variants ve WHERE ve.product_id = p.id AND ve.is_active = 1 AND LOWER(ve.sku) = ?) THEN 0 ELSE 1 END ASC, "
        : "";

    let orderSql = `ORDER BY ${exactSkuOrder}p.is_featured DESC, p.name ASC`;
    if (filters.sort === "name") orderSql = `ORDER BY ${exactSkuOrder}p.name ASC`;
    if (filters.sort === "newest") orderSql = `ORDER BY ${exactSkuOrder}p.created_at DESC`;
    if (filters.sort === "price_asc") {
      orderSql = `ORDER BY ${exactSkuOrder}(${priceExpr} IS NULL) ASC, ${priceExpr} ASC, p.name ASC`;
    }
    if (filters.sort === "price_desc") {
      orderSql = `ORDER BY ${exactSkuOrder}(${priceExpr} IS NULL) ASC, ${priceExpr} DESC, p.name ASC`;
    }

    const baseSelect = `
      FROM products p
      INNER JOIN categories c ON c.id = p.category_id
      ${whereSql}
    `;

    const countStmt = this.db
      .prepare(`SELECT COUNT(*) as total ${baseSelect}`)
      .bind(...params);
    const countRow = await countStmt.first<{ total: number }>();
    const total = countRow?.total ?? 0;

    const listSql = `
      SELECT
        p.id, p.category_id, p.slug, p.name, p.short_desc, p.long_desc,
        p.specs, p.features, p.is_featured, p.is_active, p.seo_title, p.seo_description,
        (
          SELECT pi.url FROM product_images pi
          WHERE pi.product_id = p.id
          ORDER BY pi.is_cover DESC, pi.sort_order ASC
          LIMIT 1
        ) AS cover_image_url,
        (
          SELECT pi2.url FROM product_images pi2
          WHERE pi2.product_id = p.id
          ORDER BY pi2.is_cover DESC, pi2.sort_order ASC
          LIMIT 1 OFFSET 1
        ) AS secondary_image_url,
        (
          SELECT MIN(vr.price_retail) FROM product_variants vr
          WHERE vr.product_id = p.id AND vr.is_active = 1 AND vr.price_retail IS NOT NULL
        ) AS price_from_retail,
        (
          SELECT MIN(vw.price_wholesale) FROM product_variants vw
          WHERE vw.product_id = p.id AND vw.is_active = 1 AND vw.price_wholesale IS NOT NULL
        ) AS price_from_wholesale,
        (
          SELECT v1.sku FROM product_variants v1
          WHERE v1.product_id = p.id AND v1.is_active = 1
          ORDER BY v1.sort_order ASC, v1.sku ASC
          LIMIT 1
        ) AS primary_sku,
        (
          SELECT v2.sale_unit FROM product_variants v2
          WHERE v2.product_id = p.id AND v2.is_active = 1
          ORDER BY v2.sort_order ASC, v2.sku ASC
          LIMIT 1
        ) AS primary_sale_unit,
        (
          SELECT v3.coverage_m2_per_unit FROM product_variants v3
          WHERE v3.product_id = p.id AND v3.is_active = 1
          ORDER BY v3.sort_order ASC, v3.sku ASC
          LIMIT 1
        ) AS primary_coverage_m2
      ${baseSelect}
      ${orderSql}
      LIMIT ? OFFSET ?
    `;

    const orderBind = trimmedQ.length > 0 ? [trimmedQ] : [];
    const res = await this.db
      .prepare(listSql)
      .bind(...params, ...orderBind, pageSize, offset)
      .all<D1ProductRow>();

    return {
      items: (res.results ?? []).map(mapProduct),
      total,
      page,
      pageSize,
    };
  }

  async listAllProductsAdmin(): Promise<Product[]> {
    const res = await this.db
      .prepare(`
        SELECT
          p.id, p.category_id, p.slug, p.name, p.short_desc, p.long_desc,
          p.specs, p.features, p.is_featured, p.is_active, p.seo_title, p.seo_description,
          (
            SELECT pi.url FROM product_images pi
            WHERE pi.product_id = p.id
            ORDER BY pi.is_cover DESC, pi.sort_order ASC
            LIMIT 1
          ) AS cover_image_url,
          (
            SELECT MIN(vr.price_retail) FROM product_variants vr
            WHERE vr.product_id = p.id AND vr.price_retail IS NOT NULL
          ) AS price_from_retail,
          (
            SELECT MIN(vw.price_wholesale) FROM product_variants vw
            WHERE vw.product_id = p.id AND vw.price_wholesale IS NOT NULL
          ) AS price_from_wholesale,
          (
            SELECT vsku.sku FROM product_variants vsku
            WHERE vsku.product_id = p.id
            ORDER BY vsku.sort_order ASC, vsku.sku ASC
            LIMIT 1
          ) AS primary_sku,
          (
            SELECT COUNT(*) FROM product_variants vc
            WHERE vc.product_id = p.id
          ) AS variant_count,
          (
            SELECT COUNT(*) FROM product_images pic
            WHERE pic.product_id = p.id
          ) AS image_count,
          CASE WHEN EXISTS (
            SELECT 1 FROM product_images pii
            WHERE pii.product_id = p.id
              AND (pii.url LIKE '%-instalado.%' OR LOWER(pii.alt) LIKE '%instalado%')
          ) THEN 1 ELSE 0 END AS has_installed_image,
          (
            SELECT COUNT(*) FROM product_variants vlow
            WHERE vlow.product_id = p.id AND vlow.stock_status = 'low'
          ) AS low_stock_count,
          (
            SELECT COUNT(*) FROM product_variants vout
            WHERE vout.product_id = p.id AND vout.stock_status = 'out_of_stock'
          ) AS out_of_stock_count
        FROM products p
        ORDER BY p.updated_at DESC, p.name ASC
      `)
      .all<D1ProductRow>();
    return (res.results ?? []).map(mapProduct);
  }

  async getProductBySlug(slug: string): Promise<ProductWithVariants | null> {
    const prodRow = await this.db
      .prepare(`
        SELECT
          p.id, p.category_id, p.slug, p.name, p.short_desc, p.long_desc,
          p.specs, p.features, p.is_featured, p.is_active, p.seo_title, p.seo_description,
          (
            SELECT pi.url FROM product_images pi
            WHERE pi.product_id = p.id
            ORDER BY pi.is_cover DESC, pi.sort_order ASC
            LIMIT 1
          ) AS cover_image_url,
          (
            SELECT MIN(vr.price_retail) FROM product_variants vr
            WHERE vr.product_id = p.id AND vr.is_active = 1 AND vr.price_retail IS NOT NULL
          ) AS price_from_retail,
          (
            SELECT MIN(vw.price_wholesale) FROM product_variants vw
            WHERE vw.product_id = p.id AND vw.is_active = 1 AND vw.price_wholesale IS NOT NULL
          ) AS price_from_wholesale
        FROM products p
        WHERE p.slug = ? AND p.is_active = 1
        LIMIT 1
      `)
      .bind(slug)
      .first<D1ProductRow>();

    if (!prodRow) return null;

    return this.hydrateProduct(prodRow, true);
  }

  async getProductByIdAdmin(id: string): Promise<ProductWithVariants | null> {
    const prodRow = await this.db
      .prepare(`
        SELECT
          p.id, p.category_id, p.slug, p.name, p.short_desc, p.long_desc,
          p.specs, p.features, p.is_featured, p.is_active, p.seo_title, p.seo_description,
          (
            SELECT pi.url FROM product_images pi
            WHERE pi.product_id = p.id
            ORDER BY pi.is_cover DESC, pi.sort_order ASC
            LIMIT 1
          ) AS cover_image_url,
          (
            SELECT MIN(vr.price_retail) FROM product_variants vr
            WHERE vr.product_id = p.id AND vr.price_retail IS NOT NULL
          ) AS price_from_retail,
          (
            SELECT MIN(vw.price_wholesale) FROM product_variants vw
            WHERE vw.product_id = p.id AND vw.price_wholesale IS NOT NULL
          ) AS price_from_wholesale
        FROM products p
        WHERE p.id = ?
        LIMIT 1
      `)
      .bind(id)
      .first<D1ProductRow>();

    if (!prodRow) return null;

    return this.hydrateProduct(prodRow, false);
  }

  private async hydrateProduct(
    prodRow: D1ProductRow,
    activeOnly: boolean,
  ): Promise<ProductWithVariants> {
    const catRow = await this.db
      .prepare(
        "SELECT id, slug, name, description, image_url, sort_order, is_active FROM categories WHERE id = ? LIMIT 1",
      )
      .bind(prodRow.category_id)
      .first<D1CategoryRow>();

    const varSql = activeOnly
      ? "SELECT * FROM product_variants WHERE product_id = ? AND is_active = 1 ORDER BY sort_order ASC, sku ASC"
      : "SELECT * FROM product_variants WHERE product_id = ? ORDER BY sort_order ASC, sku ASC";
    const varRes = await this.db.prepare(varSql).bind(prodRow.id).all<D1VariantRow>();

    const imgRes = await this.db
      .prepare(
        "SELECT id, product_id, variant_id, url, alt, sort_order, is_cover FROM product_images WHERE product_id = ? ORDER BY is_cover DESC, sort_order ASC",
      )
      .bind(prodRow.id)
      .all<D1ImageRow>();

    const fallbackCat: Category = {
      id: prodRow.category_id,
      slug: "general",
      name: "Catálogo",
      description: null,
      imageUrl: null,
      sortOrder: 0,
      isActive: true,
    };

    return {
      ...mapProduct(prodRow),
      category: catRow ? mapCategory(catRow) : fallbackCat,
      variants: (varRes.results ?? []).map(mapVariant),
      images: (imgRes.results ?? []).map(mapImage),
    };
  }

  async getFilterFacets(categorySlug?: string): Promise<FilterFacets> {
    const join = categorySlug
      ? "INNER JOIN products p ON p.id = v.product_id INNER JOIN categories c ON c.id = p.category_id WHERE v.is_active = 1 AND p.is_active = 1 AND c.slug = ?"
      : "INNER JOIN products p ON p.id = v.product_id WHERE v.is_active = 1 AND p.is_active = 1";
    const bindArgs = categorySlug ? [categorySlug] : [];

    const [finRes, colRes, fmtRes] = await Promise.all([
      this.db
        .prepare(`SELECT DISTINCT v.finish AS val FROM product_variants v ${join} AND v.finish IS NOT NULL ORDER BY v.finish ASC`)
        .bind(...bindArgs)
        .all<{ val: string }>(),
      this.db
        .prepare(`SELECT DISTINCT v.color AS val FROM product_variants v ${join} AND v.color IS NOT NULL ORDER BY v.color ASC`)
        .bind(...bindArgs)
        .all<{ val: string }>(),
      this.db
        .prepare(`SELECT DISTINCT v.format AS val FROM product_variants v ${join} AND v.format IS NOT NULL ORDER BY v.format ASC`)
        .bind(...bindArgs)
        .all<{ val: string }>(),
    ]);

    return {
      finishes: (finRes.results ?? []).map((r) => r.val),
      colors: (colRes.results ?? []).map((r) => r.val),
      formats: (fmtRes.results ?? []).map((r) => r.val),
    };
  }

  async getSiteSettings(): Promise<SiteSettings> {
    const row = await this.db
      .prepare("SELECT * FROM site_settings WHERE id = 1 LIMIT 1")
      .first<D1SettingsRow>();

    if (!row) return DEFAULT_SITE_SETTINGS;

    let hours = DEFAULT_SITE_SETTINGS.businessHours;
    try {
      const parsed = BusinessHours.safeParse(JSON.parse(row.business_hours));
      if (parsed.success) hours = parsed.data;
    } catch {
      hours = DEFAULT_SITE_SETTINGS.businessHours;
    }

    return {
      businessName: row.business_name,
      whatsappNumber: row.whatsapp_number,
      whatsappDisplay: row.whatsapp_display,
      instagramUrl: row.instagram_url,
      address: row.address,
      timezone: row.timezone,
      businessHours: hours,
      defaultWastePercent: row.default_waste_percent,
      quoteDisclaimer: row.quote_disclaimer,
      waMessageFooter: row.wa_message_footer,
    };
  }

  async logQuote(
    input: QuoteLogInput,
    meta?: { userAgent?: string; ipHash?: string },
  ): Promise<{ id: string }> {
    const id = crypto.randomUUID();
    await this.db
      .prepare(
        `INSERT INTO quotes (id, folio, modality, customer_name, customer_city, customer_type, notes, items, est_total, status, user_agent, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'sent', ?, ?)`,
      )
      .bind(
        id,
        input.folio,
        input.modality,
        input.customer.name,
        input.customer.city,
        input.customer.type,
        input.customer.notes ?? null,
        JSON.stringify(input.items),
        input.estTotal,
        meta?.userAgent?.slice(0, 200) ?? null,
        meta?.ipHash ?? null,
      )
      .run();
    return { id };
  }

  async upsertCategory(input: CategoryUpsertInput): Promise<Category> {
    const id = input.id ?? crypto.randomUUID();
    const slug = input.slug || slugify(input.name);
    const description = input.description ?? null;
    const imageUrl = input.imageUrl ?? null;
    const sortOrder = input.sortOrder ?? 0;
    const isActive = input.isActive === false ? 0 : 1;

    await this.db
      .prepare(
        `INSERT INTO categories (id, slug, name, description, image_url, sort_order, is_active, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(id) DO UPDATE SET
           slug = excluded.slug,
           name = excluded.name,
           description = excluded.description,
           image_url = excluded.image_url,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active,
           updated_at = datetime('now')`,
      )
      .bind(id, slug, input.name, description, imageUrl, sortOrder, isActive)
      .run();

    return {
      id,
      slug,
      name: input.name,
      description,
      imageUrl,
      sortOrder,
      isActive: isActive === 1,
    };
  }

  async deleteCategory(id: string): Promise<void> {
    await this.db.prepare("DELETE FROM categories WHERE id = ?").bind(id).run();
  }

  async upsertProduct(input: ProductUpsertInput): Promise<Product> {
    const id = input.id ?? crypto.randomUUID();
    const slug = input.slug || slugify(input.name);
    const specs = input.specs ?? {};
    const features = input.features ?? [];
    const isFeatured = input.isFeatured ? 1 : 0;
    const isActive = input.isActive === false ? 0 : 1;

    await this.db
      .prepare(
        `INSERT INTO products (id, category_id, slug, name, short_desc, long_desc, specs, features, is_featured, is_active, seo_title, seo_description, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(id) DO UPDATE SET
           category_id = excluded.category_id,
           slug = excluded.slug,
           name = excluded.name,
           short_desc = excluded.short_desc,
           long_desc = excluded.long_desc,
           specs = excluded.specs,
           features = excluded.features,
           is_featured = excluded.is_featured,
           is_active = excluded.is_active,
           seo_title = excluded.seo_title,
           seo_description = excluded.seo_description,
           updated_at = datetime('now')`,
      )
      .bind(
        id,
        input.categoryId,
        slug,
        input.name,
        input.shortDesc ?? null,
        input.longDesc ?? null,
        JSON.stringify(specs),
        JSON.stringify(features),
        isFeatured,
        isActive,
        input.seoTitle ?? null,
        input.seoDescription ?? null,
      )
      .run();

    const saved = await this.getProductByIdAdmin(id);
    if (!saved) {
      throw new Error("No se pudo recuperar el producto guardado");
    }
    return {
      id: saved.id,
      categoryId: saved.categoryId,
      slug: saved.slug,
      name: saved.name,
      shortDesc: saved.shortDesc,
      longDesc: saved.longDesc,
      specs: saved.specs,
      features: saved.features,
      isFeatured: saved.isFeatured,
      isActive: saved.isActive,
      seoTitle: saved.seoTitle,
      seoDescription: saved.seoDescription,
      coverImageUrl: saved.coverImageUrl,
      priceFromRetail: saved.priceFromRetail,
      priceFromWholesale: saved.priceFromWholesale,
    };
  }

  async patchProductFlags(
    id: string,
    flags: ProductQuickPatchInput,
  ): Promise<Product | null> {
    const sets: string[] = [];
    const params: unknown[] = [];
    if (flags.isActive !== undefined) {
      sets.push("is_active = ?");
      params.push(flags.isActive ? 1 : 0);
    }
    if (flags.isFeatured !== undefined) {
      sets.push("is_featured = ?");
      params.push(flags.isFeatured ? 1 : 0);
    }
    if (sets.length > 0) {
      sets.push("updated_at = datetime('now')");
      await this.db
        .prepare(`UPDATE products SET ${sets.join(", ")} WHERE id = ?`)
        .bind(...params, id)
        .run();
    }
    const saved = await this.getProductByIdAdmin(id);
    if (!saved) return null;
    return {
      id: saved.id,
      categoryId: saved.categoryId,
      slug: saved.slug,
      name: saved.name,
      shortDesc: saved.shortDesc,
      longDesc: saved.longDesc,
      specs: saved.specs,
      features: saved.features,
      isFeatured: saved.isFeatured,
      isActive: saved.isActive,
      seoTitle: saved.seoTitle,
      seoDescription: saved.seoDescription,
      coverImageUrl: saved.coverImageUrl,
      priceFromRetail: saved.priceFromRetail,
      priceFromWholesale: saved.priceFromWholesale,
    };
  }

  async deleteProduct(id: string): Promise<void> {
    await this.db.prepare("DELETE FROM products WHERE id = ?").bind(id).run();
  }

  async upsertVariant(input: VariantUpsertInput): Promise<Variant> {
    const id = input.id ?? crypto.randomUUID();
    const saleUnit = input.saleUnit ?? "unit";
    const stockStatus = input.stockStatus ?? "available";
    const isActive = input.isActive === false ? 0 : 1;
    const sortOrder = input.sortOrder ?? 0;

    await this.db
      .prepare(
        `INSERT INTO product_variants (
           id, product_id, sku, finish, color, color_hex, format, length_mm, width_mm, thickness_mm,
           sale_unit, coverage_m2_per_unit, units_per_box, price_retail, price_wholesale, wholesale_min_qty,
           stock_status, stock_qty, sort_order, is_active, updated_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(id) DO UPDATE SET
           product_id = excluded.product_id,
           sku = excluded.sku,
           finish = excluded.finish,
           color = excluded.color,
           color_hex = excluded.color_hex,
           format = excluded.format,
           length_mm = excluded.length_mm,
           width_mm = excluded.width_mm,
           thickness_mm = excluded.thickness_mm,
           sale_unit = excluded.sale_unit,
           coverage_m2_per_unit = excluded.coverage_m2_per_unit,
           units_per_box = excluded.units_per_box,
           price_retail = excluded.price_retail,
           price_wholesale = excluded.price_wholesale,
           wholesale_min_qty = excluded.wholesale_min_qty,
           stock_status = excluded.stock_status,
           stock_qty = excluded.stock_qty,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active,
           updated_at = datetime('now')`,
      )
      .bind(
        id,
        input.productId,
        input.sku,
        input.finish ?? null,
        input.color ?? null,
        input.colorHex ?? null,
        input.format ?? null,
        input.lengthMm ?? null,
        input.widthMm ?? null,
        input.thicknessMm ?? null,
        saleUnit,
        input.coverageM2PerUnit ?? null,
        input.unitsPerBox ?? null,
        input.priceRetail ?? null,
        input.priceWholesale ?? null,
        input.wholesaleMinQty ?? null,
        stockStatus,
        input.stockQty ?? null,
        sortOrder,
        isActive,
      )
      .run();

    return {
      id,
      productId: input.productId,
      sku: input.sku,
      finish: input.finish ?? null,
      color: input.color ?? null,
      colorHex: input.colorHex ?? null,
      format: input.format ?? null,
      lengthMm: input.lengthMm ?? null,
      widthMm: input.widthMm ?? null,
      thicknessMm: input.thicknessMm ?? null,
      saleUnit,
      coverageM2PerUnit: input.coverageM2PerUnit ?? null,
      unitsPerBox: input.unitsPerBox ?? null,
      priceRetail: input.priceRetail ?? null,
      priceWholesale: input.priceWholesale ?? null,
      wholesaleMinQty: input.wholesaleMinQty ?? null,
      stockStatus,
      stockQty: input.stockQty ?? null,
      sortOrder,
      isActive: isActive === 1,
    };
  }

  async deleteVariant(id: string): Promise<void> {
    await this.db.prepare("DELETE FROM product_variants WHERE id = ?").bind(id).run();
  }

  async addProductImage(input: ProductImageInput): Promise<ProductImage> {
    const id = crypto.randomUUID();
    if (input.isCover) {
      await this.db
        .prepare("UPDATE product_images SET is_cover = 0 WHERE product_id = ?")
        .bind(input.productId)
        .run();
    }
    await this.db
      .prepare(
        "INSERT INTO product_images (id, product_id, variant_id, url, alt, sort_order, is_cover) VALUES (?, ?, ?, ?, ?, ?, ?)",
      )
      .bind(
        id,
        input.productId,
        input.variantId ?? null,
        input.url,
        input.alt,
        input.sortOrder ?? 0,
        input.isCover ? 1 : 0,
      )
      .run();

    return {
      id,
      variantId: input.variantId ?? null,
      url: input.url,
      alt: input.alt,
      sortOrder: input.sortOrder ?? 0,
      isCover: Boolean(input.isCover),
    };
  }

  async updateProductImage(
    id: string,
    input: ProductImageUpdateInput,
  ): Promise<ProductImage | null> {
    const existing = await this.db
      .prepare(
        "SELECT id, product_id, variant_id, url, alt, sort_order, is_cover FROM product_images WHERE id = ? LIMIT 1",
      )
      .bind(id)
      .first<D1ImageRow>();
    if (!existing) return null;

    if (input.isCover === true) {
      await this.db
        .prepare("UPDATE product_images SET is_cover = 0 WHERE product_id = ?")
        .bind(existing.product_id)
        .run();
    }

    const nextAlt = input.alt ?? existing.alt;
    const nextSort = input.sortOrder ?? existing.sort_order;
    const nextCover =
      input.isCover !== undefined ? (input.isCover ? 1 : 0) : existing.is_cover;

    await this.db
      .prepare(
        "UPDATE product_images SET alt = ?, sort_order = ?, is_cover = ? WHERE id = ?",
      )
      .bind(nextAlt, nextSort, nextCover, id)
      .run();

    return {
      id: existing.id,
      variantId: existing.variant_id,
      url: existing.url,
      alt: nextAlt,
      sortOrder: nextSort,
      isCover: nextCover === 1,
    };
  }

  async deleteProductImage(id: string): Promise<void> {
    await this.db.prepare("DELETE FROM product_images WHERE id = ?").bind(id).run();
  }

  async listQuotesAdmin(filters?: {
    status?: QuoteStatus;
    q?: string;
    limit?: number;
  }): Promise<QuoteRecord[]> {
    const where: string[] = [];
    const params: unknown[] = [];

    if (filters?.status) {
      where.push("status = ?");
      params.push(filters.status);
    }
    if (filters?.q && filters.q.trim().length > 0) {
      const like = `%${filters.q.trim().toLowerCase()}%`;
      where.push(
        "(LOWER(folio) LIKE ? OR LOWER(customer_name) LIKE ? OR LOWER(customer_city) LIKE ?)",
      );
      params.push(like, like, like);
    }

    const limit = Math.min(200, Math.max(1, filters?.limit ?? 100));
    const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
    const res = await this.db
      .prepare(
        `SELECT id, folio, modality, customer_name, customer_city, customer_type, notes, items, est_total, status, created_at
         FROM quotes
         ${whereSql}
         ORDER BY created_at DESC
         LIMIT ?`,
      )
      .bind(...params, limit)
      .all<D1QuoteRow>();

    return (res.results ?? []).map(mapQuote);
  }

  async updateQuoteStatus(
    id: string,
    status: QuoteStatus,
  ): Promise<QuoteRecord | null> {
    await this.db
      .prepare("UPDATE quotes SET status = ? WHERE id = ?")
      .bind(status, id)
      .run();

    const row = await this.db
      .prepare(
        "SELECT id, folio, modality, customer_name, customer_city, customer_type, notes, items, est_total, status, created_at FROM quotes WHERE id = ? LIMIT 1",
      )
      .bind(id)
      .first<D1QuoteRow>();

    return row ? mapQuote(row) : null;
  }

  async updateSiteSettings(input: Partial<SiteSettings>): Promise<SiteSettings> {
    const current = await this.getSiteSettings();
    const merged: SiteSettings = {
      businessName: input.businessName ?? current.businessName,
      whatsappNumber: input.whatsappNumber ?? current.whatsappNumber,
      whatsappDisplay: input.whatsappDisplay ?? current.whatsappDisplay,
      instagramUrl: input.instagramUrl ?? current.instagramUrl,
      address: input.address ?? current.address,
      timezone: input.timezone ?? current.timezone,
      businessHours: input.businessHours ?? current.businessHours,
      defaultWastePercent:
        input.defaultWastePercent ?? current.defaultWastePercent,
      quoteDisclaimer: input.quoteDisclaimer ?? current.quoteDisclaimer,
      waMessageFooter:
        input.waMessageFooter !== undefined
          ? input.waMessageFooter
          : current.waMessageFooter,
    };

    await this.db
      .prepare(
        `INSERT INTO site_settings (
           id, business_name, whatsapp_number, whatsapp_display, instagram_url, address,
           timezone, business_hours, default_waste_percent, quote_disclaimer, wa_message_footer, updated_at
         ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(id) DO UPDATE SET
           business_name = excluded.business_name,
           whatsapp_number = excluded.whatsapp_number,
           whatsapp_display = excluded.whatsapp_display,
           instagram_url = excluded.instagram_url,
           address = excluded.address,
           timezone = excluded.timezone,
           business_hours = excluded.business_hours,
           default_waste_percent = excluded.default_waste_percent,
           quote_disclaimer = excluded.quote_disclaimer,
           wa_message_footer = excluded.wa_message_footer,
           updated_at = datetime('now')`,
      )
      .bind(
        merged.businessName,
        merged.whatsappNumber,
        merged.whatsappDisplay,
        merged.instagramUrl,
        merged.address,
        merged.timezone,
        JSON.stringify(merged.businessHours),
        merged.defaultWastePercent,
        merged.quoteDisclaimer,
        merged.waMessageFooter,
      )
      .run();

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
    const safeKey = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const publicBase = this.r2PublicBaseUrl?.replace(/\/$/, "");
    const publicUrl = publicBase
      ? `${publicBase}/${safeKey}`
      : `/api/media/${safeKey}`;
    return {
      uploadUrl: `/api/admin/upload/${safeKey}`,
      publicUrl,
    };
  }
}
