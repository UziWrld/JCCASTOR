export const MIN_QUOTE_OPEN_MS = 3000;

export function checkAntispamClient(args: {
  honeypot?: string;
  openedAt: number | null;
  now?: number;
}): { ok: true } | { ok: false; reason: string } {
  if (args.honeypot && args.honeypot.trim().length > 0) {
    return { ok: false, reason: "Solicitud rechazada." };
  }
  const now = args.now ?? Date.now();
  if (args.openedAt != null && now - args.openedAt < MIN_QUOTE_OPEN_MS) {
    return {
      ok: false,
      reason: "Por favor revisa tu lista un momento antes de enviar la cotización.",
    };
  }
  return { ok: true };
}
