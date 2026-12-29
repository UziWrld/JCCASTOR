import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCOP } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/domain";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  deferred?: boolean;
}

export function ProductCard({
  product,
  priority = false,
  deferred = false,
}: ProductCardProps) {
  const price = product.priceFromRetail;
  const coverUrl = product.coverImageUrl ?? "/images/prod-techo-blanco.jpg";
  const secondaryUrl = product.secondaryImageUrl ?? null;
  const isSecondarySample = Boolean(
    secondaryUrl && secondaryUrl.includes("/images/catalogo/"),
  );
  const specSummary =
    product.specs["Formato"] ??
    product.specs["Largo referencial"] ??
    product.specs["Presentación"] ??
    product.specs["Potencias"] ??
    null;
  const refTag =
    product.specs["Referencia catálogo"]
      ? `Ref. ${product.specs["Referencia catálogo"]}`
      : product.specs["Código"] ?? product.specs["Códigos"] ?? null;

  return (
    <article
      className={cn(
        "js-product-card group flex flex-col overflow-hidden border border-stone-300 bg-white transition-colors duration-200 hover:border-carbon-950",
        deferred && "deferred-card",
      )}
    >
      <Link
        to={`/producto/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone-300 bg-stone-100 block"
      >
        <img
          src={coverUrl}
          alt={product.name}
          width={800}
          height={600}
          loading={priority ? undefined : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding={priority ? "sync" : "async"}
          className={cn(
            "h-full w-full object-cover transition-[transform,opacity] duration-300",
            secondaryUrl
              ? "group-hover:opacity-0"
              : "group-hover:scale-[1.03]",
          )}
        />

        {secondaryUrl && (
          <img
            src={secondaryUrl}
            alt=""
            aria-hidden="true"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full bg-stone-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
              isSecondarySample ? "object-contain p-2" : "object-cover",
            )}
          />
        )}

        {product.isFeatured && (
          <Badge className="absolute left-2.5 top-2.5 rounded-none">
            Destacado
          </Badge>
        )}

        {secondaryUrl && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 border border-stone-300 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-carbon-950 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            {isSecondarySample ? "02 · Muestra" : "Vista 02"}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        {refTag && (
          <span className="font-mono text-[11px] font-medium text-stone-600">
            {refTag}
          </span>
        )}

        <h3 className="mt-1 font-display text-base sm:text-lg font-bold leading-snug text-carbon-950 line-clamp-2">
          <Link
            to={`/producto/${product.slug}`}
            className="hover:text-brand-ink transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {specSummary ? (
          <p className="mt-1 font-mono text-[11px] text-stone-600 truncate">
            {specSummary}
          </p>
        ) : (
          product.shortDesc && (
            <p className="mt-1 text-xs text-stone-600 line-clamp-2">
              {product.shortDesc}
            </p>
          )
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-stone-300 pt-3">
            <div className="min-w-0">
              {price != null ? (
                <span className="block font-mono text-sm sm:text-base font-bold text-carbon-950 tabular-nums">
                  {formatCOP(price)}
                </span>
              ) : (
                <span className="block text-xs sm:text-sm font-semibold text-brand-ink">
                  A consultar
                </span>
              )}
            </div>

            <Link
              to={`/producto/${product.slug}`}
              className="inline-flex min-h-11 items-center gap-1 px-1 text-xs sm:text-sm font-semibold text-brand-ink transition-colors hover:text-carbon-950 whitespace-nowrap"
            >
              <span>
                Ver ficha
                <span className="sr-only"> de {product.name}</span>
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
