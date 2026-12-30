import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "@/server/env";
import { authMiddleware, signHs256Jwt } from "@/server/middleware/auth";
import {
  adminLoginRateLimitMiddleware,
  timingSafeEqualStrings,
} from "@/server/middleware/rateLimit";
import {
  CategoryUpsertInput,
  ProductImageInput,
  ProductImageUpdateInput,
  ProductQuickPatchInput,
  ProductUpsertInput,
  QuoteStatus,
  QuoteStatusUpdateInput,
  SiteSettings,
  VariantUpsertInput,
} from "@/types/domain";

const LoginInput = z.object({
  email: z.string().email().optional(),
  password: z.string().min(1),
});

export const adminRoutes = new Hono<AppEnv>();

// Login local (solo modo D1 con ADMIN_PASSWORD y ADMIN_JWT_SECRET en .dev.vars/secrets)
adminRoutes.post("/auth/login", adminLoginRateLimitMiddleware, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "JSON inválido." }, 400);
  }
  const parsed = LoginInput.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Credenciales inválidas." }, 400);
  }

  if (!c.env?.ADMIN_PASSWORD || !c.env?.ADMIN_JWT_SECRET) {
    return c.json(
      { error: "Autenticación local no configurada en este entorno." },
      501,
    );
  }

  const expectedEmail = c.env?.ADMIN_EMAIL ?? "admin@pvcjccastor.com";
  const providedEmail = parsed.data.email ?? expectedEmail;

  const [passwordOk, emailOk] = await Promise.all([
    timingSafeEqualStrings(parsed.data.password, c.env.ADMIN_PASSWORD),
    timingSafeEqualStrings(
      providedEmail.trim().toLowerCase(),
      expectedEmail.trim().toLowerCase(),
    ),
  ]);

  if (!passwordOk || !emailOk) {
    return c.json({ error: "Correo o contraseña incorrectos." }, 401);
  }

  const token = await signHs256Jwt(
    {
      sub: "local-admin",
      email: expectedEmail,
      role: "admin",
    },
    c.env.ADMIN_JWT_SECRET,
  );

  return c.json({
    token,
    user: { id: "local-admin", email: expectedEmail, role: "admin" },
  });
});

// Todas las demás rutas /api/admin/* exigen autenticación
adminRoutes.use("*", authMiddleware);

adminRoutes.get("/me", (c) => {
  return c.json({ user: c.get("user") });
});

adminRoutes.get("/categories", async (c) => {
  const repo = c.get("repo");
  const categories = repo.listAllCategoriesAdmin
    ? await repo.listAllCategoriesAdmin()
    : await repo.listCategories();
  return c.json(categories);
});

adminRoutes.post("/categories", async (c) => {
  const parsed = CategoryUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Categoría inválida.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertCategory(parsed.data);
  return c.json(saved, parsed.data.id ? 200 : 201);
});

adminRoutes.put("/categories/:id", async (c) => {
  const parsed = CategoryUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Categoría inválida.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertCategory({
    ...parsed.data,
    id: c.req.param("id"),
  });
  return c.json(saved);
});

adminRoutes.delete("/categories/:id", async (c) => {
  try {
    await c.get("repo").deleteCategory(c.req.param("id"));
    return c.json({ ok: true });
  } catch {
    return c.json(
      { error: "No se puede eliminar la categoría porque tiene productos asociados." },
      409,
    );
  }
});

adminRoutes.get("/products", async (c) => {
  const repo = c.get("repo");
  const items = repo.listAllProductsAdmin
    ? await repo.listAllProductsAdmin()
    : (await repo.listProducts({ pageSize: 48 })).items;
  return c.json(items);
});

adminRoutes.get("/products/:id", async (c) => {
  const repo = c.get("repo");
  const product = repo.getProductByIdAdmin
    ? await repo.getProductByIdAdmin(c.req.param("id"))
    : null;
  if (!product) {
    return c.json({ error: "Producto no encontrado." }, 404);
  }
  return c.json(product);
});

adminRoutes.post("/products", async (c) => {
  const parsed = ProductUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Producto inválido.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertProduct(parsed.data);
  return c.json(saved, parsed.data.id ? 200 : 201);
});

adminRoutes.put("/products/:id", async (c) => {
  const parsed = ProductUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Producto inválido.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertProduct({
    ...parsed.data,
    id: c.req.param("id"),
  });
  return c.json(saved);
});

adminRoutes.patch("/products/:id", async (c) => {
  const parsed = ProductQuickPatchInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Datos inválidos.", details: parsed.error.flatten() }, 400);
  }
  const repo = c.get("repo");
  if (!repo.patchProductFlags) {
    return c.json({ error: "No soportado por el adaptador." }, 501);
  }
  const saved = await repo.patchProductFlags(c.req.param("id"), parsed.data);
  if (!saved) {
    return c.json({ error: "Producto no encontrado." }, 404);
  }
  return c.json(saved);
});

adminRoutes.delete("/products/:id", async (c) => {
  await c.get("repo").deleteProduct(c.req.param("id"));
  return c.json({ ok: true });
});

adminRoutes.post("/variants", async (c) => {
  const parsed = VariantUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Variante inválida.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertVariant(parsed.data);
  return c.json(saved, parsed.data.id ? 200 : 201);
});

adminRoutes.put("/variants/:id", async (c) => {
  const parsed = VariantUpsertInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Variante inválida.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").upsertVariant({
    ...parsed.data,
    id: c.req.param("id"),
  });
  return c.json(saved);
});

adminRoutes.delete("/variants/:id", async (c) => {
  await c.get("repo").deleteVariant(c.req.param("id"));
  return c.json({ ok: true });
});

adminRoutes.post("/images", async (c) => {
  const parsed = ProductImageInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Datos de imagen inválidos." }, 400);
  }
  const repo = c.get("repo");
  if (!repo.addProductImage) {
    return c.json({ error: "No soportado por el adaptador." }, 501);
  }
  const saved = await repo.addProductImage(parsed.data);
  return c.json(saved, 201);
});

adminRoutes.patch("/images/:id", async (c) => {
  const parsed = ProductImageUpdateInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Datos de imagen inválidos.", details: parsed.error.flatten() }, 400);
  }
  const repo = c.get("repo");
  if (!repo.updateProductImage) {
    return c.json({ error: "No soportado por el adaptador." }, 501);
  }
  const saved = await repo.updateProductImage(c.req.param("id"), parsed.data);
  if (!saved) {
    return c.json({ error: "Imagen no encontrada." }, 404);
  }
  return c.json(saved);
});

adminRoutes.delete("/images/:id", async (c) => {
  const repo = c.get("repo");
  if (!repo.deleteProductImage) {
    return c.json({ error: "No soportado por el adaptador." }, 501);
  }
  await repo.deleteProductImage(c.req.param("id"));
  return c.json({ ok: true });
});

adminRoutes.get("/quotes", async (c) => {
  const repo = c.get("repo");
  if (!repo.listQuotesAdmin) {
    return c.json([]);
  }
  const rawStatus = c.req.query("status");
  const parsedStatus = rawStatus ? QuoteStatus.safeParse(rawStatus) : null;
  if (parsedStatus && !parsedStatus.success) {
    return c.json({ error: "Estado de cotización inválido." }, 400);
  }
  const q = c.req.query("q");
  const quotes = await repo.listQuotesAdmin({
    status: parsedStatus?.success ? parsedStatus.data : undefined,
    q: q || undefined,
  });
  return c.json(quotes);
});

adminRoutes.patch("/quotes/:id", async (c) => {
  const parsed = QuoteStatusUpdateInput.safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Estado inválido." }, 400);
  }
  const repo = c.get("repo");
  if (!repo.updateQuoteStatus) {
    return c.json({ error: "No soportado por el adaptador." }, 501);
  }
  const updated = await repo.updateQuoteStatus(c.req.param("id"), parsed.data.status);
  if (!updated) {
    return c.json({ error: "Cotización no encontrada." }, 404);
  }
  return c.json(updated);
});

adminRoutes.get("/settings", async (c) => {
  const settings = await c.get("repo").getSiteSettings();
  return c.json(settings);
});

adminRoutes.put("/settings", async (c) => {
  const parsed = SiteSettings.partial().safeParse(await c.req.json());
  if (!parsed.success) {
    return c.json({ error: "Ajustes inválidos.", details: parsed.error.flatten() }, 400);
  }
  const saved = await c.get("repo").updateSiteSettings(parsed.data);
  return c.json(saved);
});
