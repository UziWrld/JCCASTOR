import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "@/server/env";
import { authMiddleware } from "@/server/middleware/auth";
import { ImageUploadRequest } from "@/types/domain";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export const uploadRoutes = new Hono<AppEnv>();

uploadRoutes.use("*", authMiddleware);

uploadRoutes.post("/upload-url", async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "JSON inválido." }, 400);
  }

  const parsed = ImageUploadRequest.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: "Tipo o tamaño de imagen no permitido (máx 5 MB)." },
      400,
    );
  }

  const repo = c.get("repo");
  const result = await repo.createImageUploadUrl({
    filename: parsed.data.filename,
    contentType: parsed.data.contentType,
  });
  return c.json(result);
});

uploadRoutes.put("/upload/:key", async (c) => {
  const key = c.req.param("key");
  if (!/^[a-zA-Z0-9._-]+$/.test(key)) {
    return c.json({ error: "Nombre de archivo inválido." }, 400);
  }

  const contentType = c.req.header("content-type")?.split(";")[0]?.trim() ?? "";
  if (!ALLOWED_TYPES.has(contentType)) {
    return c.json(
      { error: "Formato no permitido. Usa JPEG, PNG, WebP o AVIF." },
      400,
    );
  }

  const buf = await c.req.arrayBuffer();
  if (buf.byteLength === 0 || buf.byteLength > MAX_UPLOAD_BYTES) {
    return c.json(
      { error: "La imagen debe pesar entre 1 byte y 5 MB." },
      400,
    );
  }

  if (!c.env.IMAGES) {
    return c.json(
      { error: "Bucket R2 IMAGES no configurado en este entorno." },
      501,
    );
  }

  await c.env.IMAGES.put(key, buf, {
    httpMetadata: { contentType },
  });

  const publicBase = c.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
  const publicUrl = publicBase ? `${publicBase}/${key}` : `/api/media/${key}`;
  return c.json({ ok: true, key, publicUrl });
});

export const DeleteImageParams = z.object({ id: z.string().min(1) });
