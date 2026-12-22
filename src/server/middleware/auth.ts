import type { MiddlewareHandler } from "hono";
import type { AppEnv, AuthUser } from "@/server/env";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecode(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function signHs256Jwt(
  payload: Record<string, unknown>,
  secret: string,
  expiresInSeconds = 60 * 60 * 12,
): Promise<string> {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const fullPayload = { ...payload, iat: now, exp: now + expiresInSeconds };
  const h = base64UrlEncode(encoder.encode(JSON.stringify(header)));
  const p = base64UrlEncode(encoder.encode(JSON.stringify(fullPayload)));
  const data = `${h}.${p}`;

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, encoder.encode(data)),
  );
  return `${data}.${base64UrlEncode(sig)}`;
}

export async function verifyHs256Jwt(
  token: string,
  secret: string,
): Promise<Record<string, unknown> | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [h, p, s] = parts;
    if (!h || !p || !s) return null;

    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const sigBytes = base64UrlDecode(s);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(`${h}.${p}`),
    );
    if (!valid) return null;

    const payload = JSON.parse(
      decoder.decode(base64UrlDecode(p)),
    ) as Record<string, unknown>;
    const exp = typeof payload.exp === "number" ? payload.exp : 0;
    if (exp > 0 && Math.floor(Date.now() / 1000) >= exp) return null;
    return payload;
  } catch {
    return null;
  }
}

async function verifyCfAccessJwt(
  assertion: string,
  teamDomain: string,
  aud: string,
): Promise<AuthUser | null> {
  try {
    const parts = assertion.split(".");
    if (parts.length !== 3) return null;
    const [h, p, s] = parts;
    if (!h || !p || !s) return null;

    const header = JSON.parse(decoder.decode(base64UrlDecode(h))) as {
      kid?: string;
    };
    const certsUrl = `https://${teamDomain.replace(/^https?:\/\//, "").replace(/\/$/, "")}/cdn-cgi/access/certs`;
    const res = await fetch(certsUrl);
    if (!res.ok) return null;
    const jwks = (await res.json()) as {
      keys?: Array<JsonWebKey & { kid?: string }>;
    };
    const jwk = jwks.keys?.find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const sigBytes = base64UrlDecode(s);
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(`${h}.${p}`),
    );
    if (!valid) return null;

    const payload = JSON.parse(
      decoder.decode(base64UrlDecode(p)),
    ) as Record<string, unknown>;
    const audiences = Array.isArray(payload.aud)
      ? payload.aud.map(String)
      : payload.aud
        ? [String(payload.aud)]
        : [];
    if (!audiences.includes(aud)) return null;
    const exp = typeof payload.exp === "number" ? payload.exp : 0;
    if (exp > 0 && Math.floor(Date.now() / 1000) >= exp) return null;

    return {
      id: String(payload.sub ?? "cf-access"),
      email: String(payload.email ?? "admin@pvcjccastor.com"),
      role: "admin",
      provider: "cf-access",
    };
  } catch {
    return null;
  }
}

export const authMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  // 1) Cloudflare Access (Zero Trust)
  const cfAssertion = c.req.header("Cf-Access-Jwt-Assertion");
  if (cfAssertion && c.env?.CF_ACCESS_TEAM_DOMAIN && c.env?.CF_ACCESS_AUD) {
    const user = await verifyCfAccessJwt(
      cfAssertion,
      c.env.CF_ACCESS_TEAM_DOMAIN,
      c.env.CF_ACCESS_AUD,
    );
    if (user) {
      c.set("user", user);
      await next();
      return;
    }
  }

  // 2) Authorization: Bearer <jwt>
  const authHeader = c.req.header("Authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;

  if (!token) {
    return c.json({ error: "No autorizado. Inicia sesión." }, 401);
  }

  // 2a) Supabase JWT
  if (c.env?.DATA_PROVIDER === "supabase" && c.env?.SUPABASE_JWT_SECRET) {
    const payload = await verifyHs256Jwt(token, c.env.SUPABASE_JWT_SECRET);
    if (payload && payload.sub) {
      c.set("user", {
        id: String(payload.sub),
        email: String(payload.email ?? ""),
        role: payload.role === "editor" ? "editor" : "admin",
        provider: "supabase",
      });
      await next();
      return;
    }
  }

  // 2b) JWT local (modo D1 con ADMIN_JWT_SECRET)
  if (c.env?.ADMIN_JWT_SECRET) {
    const payload = await verifyHs256Jwt(token, c.env.ADMIN_JWT_SECRET);
    if (payload && payload.sub && payload.role) {
      c.set("user", {
        id: String(payload.sub),
        email: String(payload.email ?? "admin@pvcjccastor.com"),
        role: payload.role === "editor" ? "editor" : "admin",
        provider: "local",
      });
      await next();
      return;
    }
  }

  return c.json({ error: "Token inválido o expirado." }, 401);
};
