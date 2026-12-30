import type {
  CustomerInfo,
  Modality,
  QuoteLine,
  SiteSettings,
} from "@/types/domain";

const MAX_URL_LEN = 1900; // margen seguro para wa.me
const MAX_LINES = 25;

export function sanitize(input: string, max = 120): string {
  return input
    .normalize("NFKC")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, " ")
    .replace(/https?:\/\/\S+/gi, "[enlace omitido]")
    .replace(/[*_~`>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function makeFolio(now = new Date()): string {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" })
    .format(now)
    .replaceAll("-", "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const code = Array.from(
    bytes,
    (b) => alphabet[b % alphabet.length] ?? "A",
  ).join("");
  return `JC-${d}-${code}`;
}

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

export function getStoreStatus(settings: SiteSettings, now = new Date()): { isOpen: boolean } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: settings.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const wdPart = parts.find((p) => p.type === "weekday")?.value ?? "sun";
  const wd = wdPart.toLowerCase().slice(0, 3);
  const hh = (parts.find((p) => p.type === "hour")?.value ?? "00").replace("24", "00");
  const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
  const key = DAY_KEYS.find((k) => k === wd) ?? "sun";
  const minutes = Number(hh) * 60 + Number(mm);
  const ranges = settings.businessHours[key] ?? [];

  const open = ranges.some(([a, b]) => {
    const [ah = 0, am = 0] = a.split(":").map(Number);
    const [bh = 0, bm = 0] = b.split(":").map(Number);
    return minutes >= ah * 60 + am && minutes < bh * 60 + bm;
  });

  return { isOpen: open };
}

const fmtCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n);

const UNIT_LABEL = {
  unit: "und",
  box: "caja(s)",
  m2: "m²",
  ml: "ml",
  pack: "paquete(s)",
} as const;

const CUSTOMER_LABEL = {
  hogar: "Hogar",
  maestro: "Maestro de obra",
  constructora: "Constructora",
} as const;

export function buildWhatsAppMessage(args: {
  folio: string;
  modality?: Modality;
  customer: CustomerInfo;
  lines: QuoteLine[];
  settings: SiteSettings;
  now?: Date;
}): string {
  const { folio, customer, lines, settings } = args;
  const open = getStoreStatus(settings, args.now).isOpen;

  const body = lines
    .slice(0, MAX_LINES)
    .map((l, i) => {
      const area = l.areaM2
        ? ` (≈ ${l.areaM2} m² + ${l.wastePercent ?? 0}% desperdicio)`
        : "";
      const price =
        l.unitPrice != null ? `${fmtCOP(l.unitPrice)} c/u` : "A consultar";
      return [
        `${i + 1}. ${sanitize(l.productName, 80)} — ${sanitize(l.variantLabel, 80)}`,
        `   SKU: ${sanitize(l.sku, 40)}`,
        `   Cantidad: ${l.qty} ${UNIT_LABEL[l.saleUnit]}${area}`,
        `   Precio ref.: ${price}`,
      ].join("\n");
    })
    .join("\n");

  const pricedLines = lines.filter((l) => l.unitPrice != null);
  const unpricedCount = lines.length - pricedLines.length;
  const pricedSum = pricedLines.reduce(
    (s, l) => s + (l.unitPrice ?? 0) * l.qty,
    0,
  );
  const total =
    pricedLines.length === 0
      ? "A confirmar"
      : unpricedCount === 0
        ? fmtCOP(pricedSum)
        : `${fmtCOP(pricedSum)} (+ ${unpricedCount} ${unpricedCount === 1 ? "ítem por confirmar" : "ítems por confirmar"})`;

  const hours = open
    ? "Horario de atención: Lun–Sáb 8:00 a.m.–5:00 p.m. Te respondemos en breve."
    : "Escribes fuera de nuestro horario (Lun–Sáb 8:00 a.m.–5:00 p.m.). Tu cotización se revisará el próximo día hábil.";

  const rows = [
    "*COTIZACIÓN PVC JC CASTOR*",
    `Folio: ${folio}`,
    "",
    "*Cliente*",
    `Nombre: ${sanitize(customer.name, 60)}`,
    `Ciudad/Zona: ${sanitize(customer.city, 60)}`,
    `Tipo de cliente: ${CUSTOMER_LABEL[customer.type]}`,
    customer.needsInstallation
      ? "Servicio de instalación: Sí, deseo cotizar instalación"
      : "",
    "",
    "*Productos*",
    body,
    "",
    `Total referencial: ${total}`,
    customer.notes ? `Notas: ${sanitize(customer.notes, 300)}` : "",
    "",
    hours,
    `_${settings.quoteDisclaimer}_`,
    settings.waMessageFooter ? sanitize(settings.waMessageFooter, 200) : "",
  ];

  return rows
    .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
    .join("\n")
    .trim();
}

export function buildWhatsAppUrl(
  number: string,
  message: string,
): { url: string; tooLong: boolean } {
  const safeNum = number.replace(/\D/g, "");
  const url = `https://wa.me/${safeNum}?text=${encodeURIComponent(message)}`;
  return { url, tooLong: url.length > MAX_URL_LEN };
}

export function buildQuickContactUrl(number: string, text?: string): string {
  const safeNum = number.replace(/\D/g, "");
  const msg = text ?? "Hola, quiero información sobre materiales de PVC.";
  return `https://wa.me/${safeNum}?text=${encodeURIComponent(msg)}`;
}

export function buildProductInquiryUrl(
  number: string,
  productName: string,
  sku?: string,
): string {
  const safeNum = number.replace(/\D/g, "");
  const cleanName = sanitize(productName, 80);
  const cleanSku = sku ? ` (SKU: ${sanitize(sku, 40)})` : "";
  const msg = `Hola, quiero consultar precio y disponibilidad de: ${cleanName}${cleanSku}.`;
  return `https://wa.me/${safeNum}?text=${encodeURIComponent(msg)}`;
}
