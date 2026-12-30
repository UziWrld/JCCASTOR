import type { SiteSettings } from "@/types/domain";

export const BUSINESS_DEFAULTS = {
  businessName: "PVC JC CASTOR",
  category:
    "Empresa de construcción / Comercializadora de materiales de remodelación en PVC",
  description:
    "Comercializadora de materiales de remodelación en PVC: techos, paredes, pisos, iluminación y accesorios en Bucaramanga.",
  whatsappNumber: "573104192066",
  whatsappDisplay: "310 4192066",
  whatsappBaseUrl: "https://wa.me/573104192066",
  instagramUrl: "https://www.instagram.com/pvcjccastor/",
  facebookUrl: "https://www.facebook.com/share/1dWGgozYEd/",
  tiktokUrl: "https://www.tiktok.com/@jccastor7",
  linkedinUrl: "https://www.linkedin.com/in/jc-castor-87a381454",
  address: "Calle 32 # 21-15, Bucaramanga, Santander, Colombia",
  googleMapsUrl: "https://maps.app.goo.gl/drpsoViSibwC2Tyi6",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=7.122772,-73.1226426+(PVC+JC+CASTOR)&hl=es&z=17&output=embed",
  coordinates: { lat: 7.122772, lng: -73.1226426 },
  hoursDisplay: "Lunes a Sábado 8:00 a.m. – 5:00 p.m. · Domingo: Cerrada",
  timezone: "America/Bogota",
  currency: "COP",
  paymentMethods: "Transferencia, efectivo y tarjeta",
  taxRegime: "No responsable de IVA",
  transportPolicy:
    "Retiro en tienda o te ayudamos a coordinar acarreo (se cotiza según tarifa del conductor y el cliente asume el valor del transporte).",
  installationPolicy:
    "Ofrecemos servicio de instalación (priorizando proyectos que compran el material con nosotros); cobertura y valor se consultan directamente con PVC JC CASTOR por WhatsApp.",
  wholesalePolicy:
    "Precios fijos publicados; consulta por WhatsApp tu descuento especial según tu pedido.",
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
