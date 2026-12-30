import { describe, expect, it } from "vitest";
import { Hono } from "hono";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import type { CatalogRepository } from "@/lib/data/repository";
import type { AppEnv } from "@/server/env";
import { securityHeadersMiddleware } from "@/server/middleware/security-headers";
import { signHs256Jwt } from "@/server/middleware/auth";
import { timingSafeEqualStrings } from "@/server/middleware/rateLimit";
import { adminRoutes } from "@/server/routes/admin";
import { publicRoutes } from "@/server/routes/public";
import { quoteRoutes } from "@/server/routes/quotes";
import { sitemapRoutes } from "@/server/routes/sitemap";
import type { Category, Product, QuoteRecord } from "@/types/domain";

function createMockRepo(): CatalogRepository {
  const categories: Category[] = [
    {
      id: "c1",
      slug: "techos-pvc",
      name: "Techos en PVC",
      description: "Paneles para cielorraso",
      imageUrl: "/images/cat-techos.svg",
      sortOrder: 1,
      isActive: true,
    },
  ];
  const products: Product[] = [
    {
      id: "p1",
      categoryId: "c1",
      slug: "panel-cielo-raso-pvc-blanco-8mm",
      name: "Panel Cielo Raso PVC Blanco 8 mm",
      shortDesc: "Panel blanco",
      longDesc: null,
      specs: { Material: "PVC" },
      features: ["Impermeable"],
      isFeatured: true,
      isActive: true,
      coverImageUrl: "/images/prod-techo-blanco.svg",
      priceFromRetail: 38000,
      priceFromWholesale: 34500,
    },
  ];

  return {
    listCategories: async () => categories,
    listProducts: async () => ({
      items: products,
      total: products.length,
      page: 1,
      pageSize: 24,
    }),
    getProductBySlug: async (slug) =>
      slug === products[0]!.slug
        ? {
            ...products[0]!,
            variants: [],
            images: [],
            category: categories[0]!,
          }
        : null,
    getFilterFacets: async () => ({
      finishes: ["Mate"],
      colors: ["Blanco"],
      formats: ["Panel 25 cm × 6 m"],
    }),
    getSiteSettings: async () => DEFAULT_SITE_SETTINGS,
    logQuote: async () => ({ id: "q1" }),
    upsertCategory: async (input) => ({
      id: "c2",
      slug: input.slug ?? "nueva",
      name: input.name,
      description: input.description ?? null,
      imageUrl: input.imageUrl ?? null,
      sortOrder: input.sortOrder ?? 1,
      isActive: true,
    }),
    deleteCategory: async () => {},
    upsertProduct: async () => products[0]!,
    deleteProduct: async () => {},
    patchProductFlags: async (_id, flags) => ({
      ...products[0]!,
      isActive: flags.isActive ?? products[0]!.isActive,
      isFeatured: flags.isFeatured ?? products[0]!.isFeatured,
    }),
    updateProductImage: async (id, input) => ({
      id,
      url: "/images/prod-techo-blanco.svg",
      alt: input.alt ?? "Alt actualizado",
      sortOrder: input.sortOrder ?? 0,
      isCover: input.isCover ?? false,
      variantId: null,
    }),
    listQuotesAdmin: async () => [
      {
        id: "q1",
        folio: "JC-20261230-AB23",
        modality: "detal",
        customerName: "Ana Gómez",
        customerCity: "Bucaramanga",
        customerType: "hogar",
        notes: null,
        items: [],
        estTotal: 76000,
        status: "sent",
        createdAt: "2026-12-30 10:00:00",
      } satisfies QuoteRecord,
    ],
    updateQuoteStatus: async (id, status) => ({
      id,
      folio: "JC-20261230-AB23",
      modality: "detal",
      customerName: "Ana Gómez",
      customerCity: "Bucaramanga",
      customerType: "hogar",
      notes: null,
      items: [],
      estTotal: 76000,
      status,
      createdAt: "2026-12-30 10:00:00",
    }),
    upsertVariant: async () => {
      throw new Error("not used");
    },
    deleteVariant: async () => {},
    updateSiteSettings: async () => DEFAULT_SITE_SETTINGS,
    createImageUploadUrl: async () => ({
      uploadUrl: "/api/admin/upload/test.webp",
      publicUrl: "/api/media/test.webp",
    }),
  };
}

function buildTestApp() {
  const app = new Hono<AppEnv>();
  const mockRepo = createMockRepo();
  app.use("*", securityHeadersMiddleware);
  app.use("*", async (c, next) => {
    c.set("repo", mockRepo);
    await next();
  });
  app.route("/api", publicRoutes);
  app.route("/api/quotes", quoteRoutes);
  app.route("/api/admin", adminRoutes);
  app.route("/", sitemapRoutes);
  return app;
}

describe("Worker API routes", () => {
  const app = buildTestApp();

  it("GET /api/categories responde 200 con caché edge y CSP sin unsafe-inline en scripts", async () => {
    const res = await app.request("/api/categories");
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("s-maxage=300");
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    const csp = res.headers.get("Content-Security-Policy") ?? "";
    expect(csp).toContain("script-src 'self'");
    expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);
    const data = (await res.json()) as Category[];
    expect(data).toHaveLength(1);
    expect(data[0]?.slug).toBe("techos-pvc");
  });

  it("GET /api/products responde 200 con paginación", async () => {
    const res = await app.request("/api/products?cat=techos-pvc&mod=mayor");
    expect(res.status).toBe(200);
    const json = (await res.json()) as { items: Product[]; total: number };
    expect(json.total).toBe(1);
    expect(json.items[0]?.priceFromWholesale).toBe(34500);
  });

  it("GET /api/admin/products sin sesión devuelve 401", async () => {
    const res = await app.request("/api/admin/products");
    expect(res.status).toBe(401);
  });

  it("POST /api/quotes rechaza honeypot relleno con 400", async () => {
    const res = await app.request("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        folio: "JC-20261219-AB23",
        modality: "detal",
        customer: {
          name: "Bot",
          city: "Bogotá",
          type: "hogar",
          hp: "spam-value",
        },
        items: [
          {
            lineId: "1",
            productId: "p1",
            productName: "Panel PVC",
            productSlug: "panel-pvc",
            variantId: "v1",
            sku: "SKU-1",
            variantLabel: "Blanco",
            qty: 2,
            saleUnit: "unit",
            unitPrice: 38000,
          },
        ],
        estTotal: 76000,
      }),
    });
    expect(res.status).toBe(400);
  });

  it("GET /sitemap.xml incluye categorías y productos activos", async () => {
    const res = await app.request("/sitemap.xml");
    expect(res.status).toBe(200);
    const xml = await res.text();
    expect(xml).toContain("/categoria/techos-pvc");
    expect(xml).toContain("/producto/panel-cielo-raso-pvc-blanco-8mm");
  });

  it("rutas admin nuevas exigen autenticación y permiten gestionar cotizaciones, flags e imágenes", async () => {
    const unauthQuotes = await app.request("/api/admin/quotes");
    expect(unauthQuotes.status).toBe(401);

    const secret = "test-secret-hs256";
    const token = await signHs256Jwt(
      { sub: "local-admin", email: "admin@pvcjccastor.com", role: "admin" },
      secret,
    );
    const env = { ADMIN_JWT_SECRET: secret } as AppEnv["Bindings"];
    const authHeaders = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    const quotesRes = await app.request("/api/admin/quotes", { headers: authHeaders }, env);
    expect(quotesRes.status).toBe(200);
    const quotes = (await quotesRes.json()) as QuoteRecord[];
    expect(quotes).toHaveLength(1);
    expect(quotes[0]?.folio).toBe("JC-20261230-AB23");

    const patchQuoteRes = await app.request(
      "/api/admin/quotes/q1",
      {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ status: "contacted" }),
      },
      env,
    );
    expect(patchQuoteRes.status).toBe(200);
    const updatedQuote = (await patchQuoteRes.json()) as QuoteRecord;
    expect(updatedQuote.status).toBe("contacted");

    const patchProdRes = await app.request(
      "/api/admin/products/p1",
      {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ isFeatured: false }),
      },
      env,
    );
    expect(patchProdRes.status).toBe(200);
    const patchedProd = (await patchProdRes.json()) as Product;
    expect(patchedProd.isFeatured).toBe(false);

    const patchImgRes = await app.request(
      "/api/admin/images/img1",
      {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ isCover: true, alt: "Así se ve instalado" }),
      },
      env,
    );
    expect(patchImgRes.status).toBe(200);
  });

  it("timingSafeEqualStrings compara correctamente cadenas iguales y distintas", async () => {
    expect(await timingSafeEqualStrings("clave-secreta", "clave-secreta")).toBe(true);
    expect(await timingSafeEqualStrings("clave-secreta", "clave-distinta")).toBe(false);
    expect(await timingSafeEqualStrings("a", "ab")).toBe(false);
  });
});
