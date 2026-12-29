import { useRef } from "react";
import { AlertCircle, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/catalog/ProductCard";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import type { Product } from "@/types/domain";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
  prioritizeFirst?: boolean;
  onRetry?: () => void;
  onClearFilters?: () => void;
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  prioritizeFirst = false,
  onRetry,
  onClearFilters,
}: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const productsKey = products.map((p) => p.id).join(",");

  useGSAP(
    () => {
      if (!productsKey || !gridRef.current) return;
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;

      gsap.fromTo(
        ".js-product-card",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.045,
          ease: "power2.out",
          clearProps: "transform",
          overwrite: "auto",
        },
      );
    },
    { scope: gridRef, dependencies: [productsKey], revertOnUpdate: true },
  );

  if (isLoading) {
    return (
      <div
        className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        aria-busy="true"
        aria-label="Cargando productos"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-stone-300 bg-white overflow-hidden"
          >
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="p-4 space-y-2.5">
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-11 w-full mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-danger/30 bg-danger/5 p-8 text-center space-y-3">
        <AlertCircle
          className="h-8 w-8 text-danger mx-auto"
          aria-hidden="true"
        />
        <h3 className="font-display text-2xl font-bold text-carbon-950">
          No pudimos cargar el catálogo
        </h3>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Ocurrió un problema al consultar los productos. Verifica tu conexión e inténtalo de nuevo.
        </p>
        {onRetry && (
          <Button type="button" onClick={onRetry} variant="outline">
            Reintentar
          </Button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-stone-300 bg-white p-8 text-center space-y-3">
        <SearchX
          className="h-8 w-8 text-slate-brand mx-auto"
          aria-hidden="true"
        />
        <h3 className="font-display text-2xl font-bold text-carbon-950">
          Sin productos con estos filtros
        </h3>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Prueba limpiando los filtros o buscando por otra palabra clave.
        </p>
        {onClearFilters && (
          <Button type="button" onClick={onClearFilters} variant="outline">
            Limpiar filtros
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={prioritizeFirst && index < 2}
          deferred={index >= 8}
        />
      ))}
    </div>
  );
}
