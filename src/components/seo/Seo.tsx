import { Helmet } from "react-helmet-async";
import { env } from "@/config/env";
import { BUSINESS_DEFAULTS } from "@/config/business";

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "product";
  noindex?: boolean;
}

export function Seo({
  title,
  description = BUSINESS_DEFAULTS.description,
  path = "",
  image = "/og-default.svg",
  type = "website",
  noindex = false,
}: SeoProps) {
  const fullTitle = title.includes("PVC JC CASTOR")
    ? title
    : `${title} | PVC JC CASTOR`;
  const canonical = `${env.VITE_SITE_URL.replace(/\/$/, "")}${path}`;
  const ogImage = image.startsWith("http")
    ? image
    : `${env.VITE_SITE_URL.replace(/\/$/, "")}${image}`;

  return (
    <Helmet>
      <html lang="es-CO" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="es_CO" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
