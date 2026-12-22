import { useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCOP } from "@/lib/format";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import type { Modality, Product } from "@/types/domain";

interface ProductCardProps {
  product: Product;
  modality: Modality;
}

export function ProductCard({ product, modality }: ProductCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const firstModalityRender = useRef(true);

  const price =
    modality === "mayor"
      ? (product.priceFromWholesale ?? product.priceFromRetail)
      : product.priceFromRetail;

  const isWholesaleFallback =
    modality === "mayor" &&
    product.priceFromWholesale == null &&
    product.priceFromRetail != null;

  useGSAP(
    () => {
      if (firstModalityRender.current) {
        firstModalityRender.current = false;
        return;
      }
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.fromTo(
        ".js-card-price",
        { y: -5, autoAlpha: 0.35 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.26,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { scope: cardRef, dependencies: [modality] },
  );

  return (
    <article
      ref={cardRef}
      className="js-product-card group flex flex-col overflow-hidden rounded-lg border border-stone-300 bg-white shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-brand-500/70 hover:shadow-md"
    >
      <Link
        to={`/producto/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 block"
      >
        <img
          src={product.coverImageUrl ?? "/images/prod-techo-blanco.svg"}
          alt={product.name}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        {product.isFeatured && (
          <Badge className="absolute left-2.5 top-2.5">Destacado</Badge>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="font-display text-lg sm:text-xl font-bold leading-tight text-carbon-950 line-clamp-2">
          <Link
            to={`/producto/${product.slug}`}
            className="hover:text-brand-ink transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {product.shortDesc && (
          <p className="mt-1.5 text-xs sm:text-sm text-stone-600 line-clamp-2">
            {product.shortDesc}
          </p>
        )}

        <div className="mt-auto pt-4 flex flex-col gap-2.5">
          <div className="js-card-price border-t border-stone-200 pt-2.5">
            {price != null ? (
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <span className="text-xs font-medium text-stone-600">
                  {modality === "mayor" && !isWholesaleFallback
                    ? "Mayor desde"
                    : "Desde"}
                </span>
                <span className="font-sans text-base sm:text-lg font-bold text-carbon-950 tabular-nums">
                  {formatCOP(price)}
                </span>
              </div>
            ) : (
              <span className="text-sm font-semibold text-brand-ink">
                Precio a consultar
              </span>
            )}
          </div>

          <Link
            to={`/producto/${product.slug}`}
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md bg-carbon-950 px-2.5 sm:px-3 text-xs sm:text-sm font-semibold text-paper-50 whitespace-nowrap transition-colors hover:bg-slate-brand"
          >
            <span>Ver y cotizar</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
