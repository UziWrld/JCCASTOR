import type { MiddlewareHandler } from "hono";
import type { AppEnv } from "@/server/env";

const QUOTE_WINDOW_MS = 60_000;
const QUOTE_MAX_REQUESTS = 5;

const LOGIN_WINDOW_MS = 5 * 60_000;
const LOGIN_MAX_REQUESTS = 10;

const quoteBuckets = new Map<string, { count: number; resetAt: number }>();
const loginBuckets = new Map<string, { count: number; resetAt: number }>();

export async function hashIp(ip: string, salt = "jc-castor-default"): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Comparación en tiempo constante usando SHA-256 de ambos strings
 * para evitar fugas de longitud o tiempo en credenciales.
 */
export async function timingSafeEqualStrings(a: string, b: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(a)),
    crypto.subtle.digest("SHA-256", encoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
  }
  return diff === 0;
}

function createRateLimitMiddleware(
  buckets: Map<string, { count: number; resetAt: number }>,
  windowMs: number,
  maxRequests: number,
  errorMessage: string,
): MiddlewareHandler<AppEnv> {
  return async (c, next) => {
    const ip =
      c.req.header("cf-connecting-ip") ??
      c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ??
      "local";
    const key = await hashIp(ip, c.env?.IP_HASH_SALT ?? "jc-castor-default");
    const now = Date.now();

    const existing = buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
    } else if (existing.count >= maxRequests) {
      const retrySec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      c.header("Retry-After", String(retrySec));
      return c.json({ error: errorMessage }, 429);
    } else {
      existing.count += 1;
    }

    await next();
  };
}

export const quoteRateLimitMiddleware = createRateLimitMiddleware(
  quoteBuckets,
  QUOTE_WINDOW_MS,
  QUOTE_MAX_REQUESTS,
  "Demasiadas solicitudes. Intenta nuevamente en un minuto.",
);

export const adminLoginRateLimitMiddleware = createRateLimitMiddleware(
  loginBuckets,
  LOGIN_WINDOW_MS,
  LOGIN_MAX_REQUESTS,
  "Demasiados intentos de inicio de sesión. Espera unos minutos antes de reintentar.",
);
