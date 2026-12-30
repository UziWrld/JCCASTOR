import { BUSINESS_DEFAULTS } from "@/config/business";
import type { ProductWithVariants, SiteSettings } from "@/types/domain";

export function buildStoreJsonLd(
  siteUrl: string,
  settings: SiteSettings,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: settings.businessName,
    description: BUSINESS_DEFAULTS.description,
    url: siteUrl,
    logo: `${siteUrl}/brand/jc.png`,
    telephone: `+57 ${settings.whatsappDisplay}`,
    image: `${siteUrl}/og-default.svg`,
    hasMap: BUSINESS_DEFAULTS.googleMapsUrl,
    sameAs: [
      settings.instagramUrl,
      BUSINESS_DEFAULTS.facebookUrl,
      BUSINESS_DEFAULTS.tiktokUrl,
      BUSINESS_DEFAULTS.linkedinUrl,
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_DEFAULTS.coordinates.lat,
      longitude: BUSINESS_DEFAULTS.coordinates.lng,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle 32 # 21-15",
      addressLocality: "Bucaramanga",
      addressRegion: "Santander",
      addressCountry: "CO",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Santander, Colombia",
    },
  };
}

export function buildProductJsonLd(
  siteUrl: string,
  product: ProductWithVariants,
): Record<string, unknown> {
  const imageUrl = product.coverImageUrl
    ? product.coverImageUrl.startsWith("http")
      ? product.coverImageUrl
      : `${siteUrl}${product.coverImageUrl}`
    : `${siteUrl}/og-default.svg`;

  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description:
      product.shortDesc ??
      `${product.name} — precio referencial sujeto a confirmación por WhatsApp.`,
    image: imageUrl,
    category: product.category.name,
    url: `${siteUrl}/producto/${product.slug}`,
  };

  if (product.priceFromRetail != null) {
    base.offers = {
      "@type": "Offer",
      priceCurrency: "COP",
      price: product.priceFromRetail,
      url: `${siteUrl}/producto/${product.slug}`,
      description:
        "Precio referencial estándar; sujeto a confirmación de disponibilidad y cantidades.",
    };
  }

  return base;
}
