import type { MiddlewareHandler } from "hono";
import type { AppEnv } from "@/server/env";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const buckets = new Map<string, { count: number; resetAt: number }>();

export async function hashIp(ip: string, salt = "jc-castor-default"): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const quoteRateLimitMiddleware: MiddlewareHandler<AppEnv> = async (
  c,
  next,
) => {
  const ip =
    c.req.header("cf-connecting-ip") ??
    c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local";
  const key = await hashIp(ip, c.env?.IP_HASH_SALT ?? "jc-castor-default");
  const now = Date.now();

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else if (existing.count >= MAX_REQUESTS) {
    return c.json(
      { error: "Demasiadas solicitudes. Intenta nuevamente en un minuto." },
      429,
    );
  } else {
    existing.count += 1;
  }

  await next();
};
