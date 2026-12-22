import { Hono } from "hono";
import { cors } from "hono/cors";
import { createRepository } from "@/server/adapters";
import type { AppEnv } from "@/server/env";
import { securityHeadersMiddleware } from "@/server/middleware/security-headers";
import { adminRoutes } from "@/server/routes/admin";
import { publicRoutes } from "@/server/routes/public";
import { quoteRoutes } from "@/server/routes/quotes";
import { sitemapRoutes } from "@/server/routes/sitemap";
import { uploadRoutes } from "@/server/routes/upload";
import { rewriteCatalogHtml } from "@/server/seo/htmlRewriter";

export function createApp() {
  const app = new Hono<AppEnv>();

  app.use("*", securityHeadersMiddleware);

  app.use(
    "/api/*",
    cors({
      origin: (origin, c) => {
        const allowed = c.env.ALLOWED_ORIGIN;
        if (!origin) return allowed ?? "*";
        if (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")) {
          return origin;
        }
        return allowed && origin === allowed ? origin : "";
      },
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization", "Cf-Access-Jwt-Assertion"],
    }),
  );

  // Inyección del repositorio si no fue pre-inyectado (tests pueden inyectar uno mock)
  app.use("/api/*", async (c, next) => {
    if (!c.get("repo")) {
      c.set("repo", createRepository(c.env));
    }
    await next();
  });

  app.use("/sitemap.xml", async (c, next) => {
    if (!c.get("repo")) {
      c.set("repo", createRepository(c.env));
    }
    await next();
  });

  app.route("/api", publicRoutes);
  app.route("/api/quotes", quoteRoutes);
  app.route("/api/admin", adminRoutes);
  app.route("/api/admin", uploadRoutes);
  app.route("/", sitemapRoutes);

  app.onError((err, c) => {
    console.error("API error:", err);
    return c.json({ error: "Error interno del servidor." }, 500);
  });

  app.all("*", async (c) => {
    if (c.req.path.startsWith("/api/")) {
      return c.json({ error: "Ruta no encontrada." }, 404);
    }
    if (!c.env.ASSETS) {
      return c.text("Not found", 404);
    }
    const assetRes = (await c.env.ASSETS.fetch(
      c.req.raw as unknown as Parameters<NonNullable<typeof c.env.ASSETS>["fetch"]>[0],
    )) as unknown as Response;
    const contentType = assetRes.headers.get("content-type") ?? "";
    if (
      contentType.includes("text/html") &&
      (c.req.path.startsWith("/producto/") || c.req.path.startsWith("/categoria/"))
    ) {
      const repo = c.get("repo") ?? createRepository(c.env);
      return rewriteCatalogHtml(c.req.raw, assetRes, repo);
    }
    return assetRes;
  });

  return app;
}

const app = createApp();

export default app;
