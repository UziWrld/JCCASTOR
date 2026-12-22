import type { SiteSettings } from "@/types/domain";

export const BUSINESS_DEFAULTS = {
  businessName: "PVC JC CASTOR",
  category:
    "Empresa de construcción / Comercializadora de materiales de remodelación en PVC (al detal y por mayor)",
  description:
    "Comercializadora de materiales de remodelación en PVC: techos, paredes, pisos, iluminación y accesorios, al detal y por mayor.",
  whatsappNumber: "573104192066",
  whatsappDisplay: "310 4192066",
  whatsappBaseUrl: "https://wa.me/573104192066",
  instagramUrl: "https://www.instagram.com/pvcjccastor/",
  address: "Calle 32 # 21-15, Bucaramanga, Santander, Colombia",
  hoursDisplay: "Lunes a Sábado 8:00 a.m. – 5:00 p.m. · Domingo: Cerrada",
  timezone: "America/Bogota",
  currency: "COP",
} as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: BUSINESS_DEFAULTS.businessName,
  whatsappNumber: BUSINESS_DEFAULTS.whatsappNumber,
  whatsappDisplay: BUSINESS_DEFAULTS.whatsappDisplay,
  instagramUrl: BUSINESS_DEFAULTS.instagramUrl,
  address: BUSINESS_DEFAULTS.address,
  timezone: BUSINESS_DEFAULTS.timezone,
  businessHours: {
    mon: [["08:00", "17:00"]],
    tue: [["08:00", "17:00"]],
    wed: [["08:00", "17:00"]],
    thu: [["08:00", "17:00"]],
    fri: [["08:00", "17:00"]],
    sat: [["08:00", "17:00"]],
    sun: [],
  },
  defaultWastePercent: 10,
  quoteDisclaimer:
    "Precios referenciales, sujetos a confirmación de disponibilidad y cantidades.",
  waMessageFooter: null,
};
