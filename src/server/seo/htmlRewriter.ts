import type { CatalogRepository } from "@/lib/data/repository";
import { buildProductJsonLd } from "@/server/seo/jsonld";

function escapeAttr(val: string): string {
  return val
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function rewriteCatalogHtml(
  req: Request,
  res: Response,
  repo: CatalogRepository,
): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname;
  const prodMatch = /^\/producto\/([a-z0-9-]+)\/?$/.exec(path);
  const catMatch = /^\/categoria\/([a-z0-9-]+)\/?$/.exec(path);

  if (!prodMatch && !catMatch) return res;
  if (typeof HTMLRewriter === "undefined") return res;

  let title = "PVC JC CASTOR — Catálogo";
  let description =
    "Comercializadora de materiales de remodelación en PVC en Bucaramanga.";
  let ogImage = `${url.origin}/og-default.svg`;
  let jsonLd: Record<string, unknown> | null = null;

  try {
    if (prodMatch?.[1]) {
      const product = await repo.getProductBySlug(prodMatch[1]);
      if (!product) return res;
      title = `${product.seoTitle ?? product.name} | PVC JC CASTOR`;
      description =
        product.seoDescription ??
        product.shortDesc ??
        "Precios referenciales al detal y por mayor. Cotiza por WhatsApp.";
      if (product.coverImageUrl) {
        ogImage = product.coverImageUrl.startsWith("http")
          ? product.coverImageUrl
          : `${url.origin}${product.coverImageUrl}`;
      }
      jsonLd = buildProductJsonLd(url.origin, product);
    } else if (catMatch?.[1]) {
      const categories = await repo.listCategories();
      const cat = categories.find((c) => c.slug === catMatch[1]);
      if (!cat) return res;
      title = `${cat.name} | PVC JC CASTOR`;
      description =
        cat.description ?? `Catálogo de ${cat.name} al detal y por mayor.`;
    }
  } catch {
    return res;
  }

  const headExtra = [
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:type" content="${prodMatch ? "product" : "website"}" />`,
    `<link rel="canonical" href="${escapeAttr(url.origin + path)}" />`,
    jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", description);
      },
    })
    .on("head", {
      element(el) {
        el.append(headExtra, { html: true });
      },
    })
    .transform(res);
}
