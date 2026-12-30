import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCOP, UNIT_LABELS } from "@/lib/format";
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
  const saleUnitLabel = product.primarySaleUnit
    ? UNIT_LABELS[product.primarySaleUnit]
    : null;
  const pricePerM2 =
    price != null &&
    product.primaryCoverageM2 != null &&
    product.primaryCoverageM2 > 0 &&
    Math.abs(product.primaryCoverageM2 - 1) > 0.01
      ? Math.round(price / product.primaryCoverageM2)
      : null;
  const coverUrl = product.coverImageUrl ?? "/images/prod-techo-blanco.jpg";
  const secondaryUrl = product.secondaryImageUrl ?? null;
  const specSummary =
    product.specs["Formato"] ??
    product.specs["Largo referencial"] ??
    product.specs["Presentación"] ??
    product.specs["Potencias"] ??
    null;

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
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 scale-[1.03] transition-[opacity,transform] duration-300 group-hover:opacity-100 group-hover:scale-100"
          />
        )}

        {product.isFeatured && (
          <Badge className="absolute left-2.5 top-2.5 rounded-none">
            Destacado
          </Badge>
        )}

        {product.primarySku && (
          <span className="absolute bottom-2 right-2 bg-carbon-950/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-paper-50">
            {product.primarySku}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-carbon-950 line-clamp-2">
          <Link
            to={`/producto/${product.slug}`}
            className="hover:text-brand-ink transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {specSummary ? (
          <p className="mt-1.5 font-mono text-[11px] text-stone-600 truncate">
            {specSummary}
          </p>
        ) : (
          product.shortDesc && (
            <p className="mt-1.5 text-xs text-stone-600 line-clamp-2">
              {product.shortDesc}
            </p>
          )
        )}

        <div className="mt-auto pt-3 sm:pt-4">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-stone-300 pt-2.5 sm:pt-3">
            <div className="min-w-0 shrink-0">
              {price != null ? (
                <>
                  <span className="block font-mono text-sm sm:text-base font-bold text-carbon-950 tabular-nums">
                    {formatCOP(price)}
                    {saleUnitLabel && (
                      <span className="font-sans text-[11px] font-normal text-stone-600">
                        {" "}
                        / {saleUnitLabel}
                      </span>
                    )}
                  </span>
                  {pricePerM2 != null && (
                    <span className="block font-mono text-[11px] text-stone-600 tabular-nums">
                      ≈ {formatCOP(pricePerM2)} / m²
                    </span>
                  )}
                </>
              ) : (
                <span className="block text-xs sm:text-sm font-semibold text-brand-ink">
                  A consultar
                </span>
              )}
            </div>

            <Link
              to={`/producto/${product.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-1 px-0.5 text-xs sm:text-sm font-semibold text-brand-ink transition-colors hover:text-carbon-950 whitespace-nowrap"
            >
              <span>
                <span className="sm:hidden">Ver</span>
                <span className="hidden sm:inline">Ver producto</span>
                <span className="sr-only">: {product.name}</span>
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
