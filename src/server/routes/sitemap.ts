import { Hono } from "hono";
import type { AppEnv } from "@/server/env";

function escapeXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const sitemapRoutes = new Hono<AppEnv>();

sitemapRoutes.get("/sitemap.xml", async (c) => {
  const origin = new URL(c.req.url).origin;
  const repo = c.get("repo");

  const [categories, productsPage] = await Promise.all([
    repo.listCategories(),
    repo.listProducts({ page: 1, pageSize: 48 }),
  ]);

  const urls: string[] = [
    `${origin}/`,
    `${origin}/catalogo`,
    `${origin}/cotizar`,
    `${origin}/nosotros`,
    `${origin}/contacto`,
    `${origin}/terminos`,
    ...categories.map((cat) => `${origin}/categoria/${cat.slug}`),
    ...productsPage.items.map((p) => `${origin}/producto/${p.slug}`),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`),
    "</urlset>",
  ].join("\n");

  c.header("Content-Type", "application/xml; charset=UTF-8");
  c.header("Cache-Control", "public, s-maxage=600, stale-while-revalidate=1200");
  return c.body(xml);
});
