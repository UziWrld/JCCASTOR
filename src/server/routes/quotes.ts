import { Hono } from "hono";
import type { AppEnv } from "@/server/env";
import { hashIp, quoteRateLimitMiddleware } from "@/server/middleware/rateLimit";
import { verifyTurnstileToken } from "@/server/middleware/turnstile";
import { sanitize } from "@/lib/quote/whatsapp";
import { QuoteLogInput } from "@/types/domain";

export const quoteRoutes = new Hono<AppEnv>();

quoteRoutes.post("/", quoteRateLimitMiddleware, async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "JSON inválido." }, 400);
  }

  const parsed = QuoteLogInput.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: "Datos de cotización inválidos.", details: parsed.error.flatten() },
      400,
    );
  }

  const data = parsed.data;
  if (data.customer.hp && data.customer.hp.length > 0) {
    return c.json({ error: "Solicitud inválida." }, 400);
  }

  const ip =
    c.req.header("cf-connecting-ip") ??
    c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local";

  const turnstileOk = await verifyTurnstileToken({
    secretKey: c.env?.TURNSTILE_SECRET_KEY,
    token: data.turnstileToken,
    ip,
  });
  if (!turnstileOk) {
    return c.json({ error: "Verificación antispam fallida." }, 403);
  }

  const sanitized: QuoteLogInput = {
    ...data,
    customer: {
      ...data.customer,
      name: sanitize(data.customer.name, 60),
      city: sanitize(data.customer.city, 60),
      notes: data.customer.notes
        ? sanitize(data.customer.notes, 300)
        : undefined,
    },
  };

  const repo = c.get("repo");
  if (!repo.logQuote) {
    return c.json({ ok: true, id: null });
  }

  const ipHash = await hashIp(ip, c.env?.IP_HASH_SALT ?? "jc-castor-default");
  const saved = await repo.logQuote(sanitized, {
    userAgent: c.req.header("user-agent"),
    ipHash,
  });

  return c.json({ ok: true, id: saved.id }, 201);
});
