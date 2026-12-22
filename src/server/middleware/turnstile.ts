import { z } from "zod";

const TurnstileResponse = z.object({
  success: z.boolean(),
});

export async function verifyTurnstileToken(args: {
  secretKey?: string;
  token?: string;
  ip?: string;
}): Promise<boolean> {
  // Si no hay clave configurada (entorno local/dev), permitir explícitamente
  if (!args.secretKey) {
    return true;
  }
  if (!args.token || args.token.length < 10) {
    return false;
  }

  const form = new URLSearchParams();
  form.set("secret", args.secretKey);
  form.set("response", args.token);
  if (args.ip) form.set("remoteip", args.ip);

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: form,
      },
    );
    if (!res.ok) return false;
    const json: unknown = await res.json();
    const parsed = TurnstileResponse.safeParse(json);
    return parsed.success && parsed.data.success;
  } catch {
    return false;
  }
}
