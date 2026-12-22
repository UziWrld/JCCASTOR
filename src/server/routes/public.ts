import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "@/server/env";
import { Modality, ProductSort } from "@/types/domain";

const ProductsQuery = z.object({
  categorySlug: z.string().trim().max(80).optional(),
  cat: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  finish: z.string().optional(),
  color: z.string().optional(),
  format: z.string().optional(),
  modality: Modality.optional(),
  mod: Modality.optional(),
  sort: ProductSort.optional(),
  page: z.coerce.number().int().min(1).max(200).optional(),
  pageSize: z.coerce.number().int().min(1).max(48).optional(),
});

function splitCsv(val?: string): string[] | undefined {
  if (!val) return undefined;
  const items = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : undefined;
}

const CACHE_HEADER = "public, s-maxage=300, stale-while-revalidate=600";

export const publicRoutes = new Hono<AppEnv>();

publicRoutes.get("/categories", async (c) => {
  const repo = c.get("repo");
  const categories = await repo.listCategories();
  c.header("Cache-Control", CACHE_HEADER);
  return c.json(categories);
});

publicRoutes.get("/products", async (c) => {
  const parsed = ProductsQuery.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json({ error: "Parámetros de búsqueda inválidos." }, 400);
  }
  const q = parsed.data;
  const repo = c.get("repo");
  const result = await repo.listProducts({
    categorySlug: q.categorySlug || q.cat || undefined,
    q: q.q || undefined,
    finish: splitCsv(q.finish),
    color: splitCsv(q.color),
    format: splitCsv(q.format),
    modality: q.modality ?? q.mod,
    sort: q.sort ?? "relevance",
    page: q.page ?? 1,
    pageSize: q.pageSize ?? 24,
  });
  c.header("Cache-Control", CACHE_HEADER);
  return c.json(result);
});

publicRoutes.get("/products/:slug", async (c) => {
  const slug = c.req.param("slug").trim();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return c.json({ error: "Slug inválido." }, 400);
  }
  const repo = c.get("repo");
  const product = await repo.getProductBySlug(slug);
  if (!product) {
    return c.json({ error: "Producto no encontrado." }, 404);
  }
  c.header("Cache-Control", CACHE_HEADER);
  return c.json(product);
});

publicRoutes.get("/facets", async (c) => {
  const categorySlug = c.req.query("categorySlug") ?? c.req.query("cat");
  const repo = c.get("repo");
  const facets = await repo.getFilterFacets(categorySlug || undefined);
  c.header("Cache-Control", CACHE_HEADER);
  return c.json(facets);
});

publicRoutes.get("/settings", async (c) => {
  const repo = c.get("repo");
  const settings = await repo.getSiteSettings();
  c.header("Cache-Control", CACHE_HEADER);
  return c.json(settings);
});

publicRoutes.get("/media/:key", async (c) => {
  const key = c.req.param("key");
  if (!/^[a-zA-Z0-9._-]+$/.test(key)) {
    return c.json({ error: "Archivo inválido." }, 400);
  }
  if (!c.env.IMAGES) {
    return c.json({ error: "Almacenamiento de imágenes no configurado." }, 404);
  }
  const obj = await c.env.IMAGES.get(key);
  if (!obj) {
    return c.json({ error: "Imagen no encontrada." }, 404);
  }
  const headers = new Headers();
  if (obj.httpMetadata?.contentType) {
    headers.set("Content-Type", obj.httpMetadata.contentType);
  }
  if (obj.httpEtag) {
    headers.set("ETag", obj.httpEtag);
  }
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  return new Response(obj.body as unknown as BodyInit, { headers });
});
