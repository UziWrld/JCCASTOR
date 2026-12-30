import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getStoreStatus,
  makeFolio,
  sanitize,
} from "@/lib/quote/whatsapp";

describe("sanitize", () => {
  it("elimina enlaces, caracteres de formato WhatsApp y control", () => {
    const out = sanitize("Hola *mundo* _test_ https://malicioso.com/x\u200B ok");
    expect(out).not.toContain("*");
    expect(out).not.toContain("_");
    expect(out).not.toContain("https://");
    expect(out).toContain("[enlace omitido]");
  });
});

describe("makeFolio", () => {
  it("genera formato JC-YYYYMMDD-XXXX en zona America/Bogota", () => {
    const folio = makeFolio(new Date("2026-12-19T18:00:00Z"));
    expect(folio).toMatch(/^JC-20261219-[A-HJ-NP-Z2-9]{4}$/);
  });
});

describe("getStoreStatus (America/Bogota UTC-5)", () => {
  it("sábado 4:59 p.m. está abierto", () => {
    // 2026-12-19 es sábado; 16:59 COT = 21:59 UTC
    expect(
      getStoreStatus(DEFAULT_SITE_SETTINGS, new Date("2026-12-19T21:59:00Z")).isOpen,
    ).toBe(true);
  });

  it("sábado 5:00 p.m. está cerrado", () => {
    // 17:00 COT = 22:00 UTC
    expect(
      getStoreStatus(DEFAULT_SITE_SETTINGS, new Date("2026-12-19T22:00:00Z")).isOpen,
    ).toBe(false);
  });

  it("domingo está cerrado todo el día", () => {
    // 2026-12-20 es domingo; 10:00 COT = 15:00 UTC
    expect(
      getStoreStatus(DEFAULT_SITE_SETTINGS, new Date("2026-12-20T15:00:00Z")).isOpen,
    ).toBe(false);
  });

  it("lunes 7:59 a.m. está cerrado", () => {
    // 2026-12-21 es lunes; 07:59 COT = 12:59 UTC
    expect(
      getStoreStatus(DEFAULT_SITE_SETTINGS, new Date("2026-12-21T12:59:00Z")).isOpen,
    ).toBe(false);
  });

  it("lunes 8:00 a.m. está abierto", () => {
    // 2026-12-21 es lunes; 08:00 COT = 13:00 UTC
    expect(
      getStoreStatus(DEFAULT_SITE_SETTINGS, new Date("2026-12-21T13:00:00Z")).isOpen,
    ).toBe(true);
  });
});

describe("buildWhatsAppMessage y URL", () => {
  it("construye el mensaje exacto dentro de horario con desperdicio y precio", () => {
    const msg = buildWhatsAppMessage({
      folio: "JC-20261219-AB23",
      customer: {
        name: "Carlos Gómez",
        city: "Bucaramanga",
        type: "maestro",
        notes: "Entrega en cabecera",
      },
      lines: [
        {
          lineId: "1",
          productId: "p1",
          productName: "Panel Cielo Raso PVC Blanco 8 mm",
          productSlug: "panel-cielo-raso-pvc-blanco-8mm",
          variantId: "v1",
          sku: "TECH-BL-25X600",
          variantLabel: "Mate · Blanco · Panel 25 cm × 6 m",
          qty: 8,
          saleUnit: "unit",
          areaM2: 10,
          wastePercent: 10,
          unitPrice: 34500,
        },
      ],
      settings: DEFAULT_SITE_SETTINGS,
      now: new Date("2026-12-19T15:00:00Z"), // sábado 10:00 a.m. COT
    });

    expect(msg).toContain("*COTIZACIÓN PVC JC CASTOR*");
    expect(msg).toContain("Folio: JC-20261219-AB23");
    expect(msg).not.toContain("Modalidad:");
    expect(msg).toContain("Tipo de cliente: Maestro de obra");
    expect(msg).toContain("SKU: TECH-BL-25X600");
    expect(msg).toContain("(≈ 10 m² + 10% desperdicio)");
    expect(msg).toContain("Te respondemos en breve.");
    expect(msg).toContain(`_${DEFAULT_SITE_SETTINGS.quoteDisclaimer}_`);

    const urlRes = buildWhatsAppUrl(DEFAULT_SITE_SETTINGS.whatsappNumber, msg);
    expect(urlRes.url.startsWith("https://wa.me/573104192066?text=")).toBe(true);
    expect(urlRes.tooLong).toBe(false);
  });

  it("incluye la solicitud de servicio de instalación cuando needsInstallation=true", () => {
    const msg = buildWhatsAppMessage({
      folio: "JC-20261230-XY45",
      customer: {
        name: "Ana Pérez",
        city: "Floridablanca",
        type: "hogar",
        needsInstallation: true,
      },
      lines: [
        {
          lineId: "1",
          productId: "p1",
          productName: "Lámina UV",
          productSlug: "lamina-uv",
          variantId: "v1",
          sku: "UV-01",
          variantLabel: "Mármol Blanco",
          qty: 4,
          saleUnit: "unit",
          unitPrice: 110000,
        },
      ],
      settings: DEFAULT_SITE_SETTINGS,
      now: new Date("2026-12-30T15:00:00Z"),
    });
    expect(msg).toContain("Servicio de instalación: Sí, deseo cotizar instalación");
  });

  it("marca tooLong=true cuando el mensaje excede 1900 caracteres en URL", () => {
    const longMsg = "A".repeat(2000);
    const res = buildWhatsAppUrl("573104192066", longMsg);
    expect(res.tooLong).toBe(true);
  });
});
