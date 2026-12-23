import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Box, Image as ImageIcon, Maximize2, Move3d } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import { hasWebGLSupport } from "@/lib/three/webgl";
import type { ProductImage, Variant } from "@/types/domain";
import { cn } from "@/lib/utils";

const ProductSample3D = lazy(
  () => import("@/components/catalog/ProductSample3D"),
);

interface GalleryProps {
  images: ProductImage[];
  productName: string;
  categorySlug?: string;
  productSlug?: string;
  activeVariant?: Variant | null;
}

export function Gallery({
  images,
  productName,
  categorySlug,
  productSlug,
  activeVariant = null,
}: GalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const safeImages: ProductImage[] =
    images.length > 0
      ? images
      : [
          {
            id: "fallback",
            url: "/images/prod-techo-blanco.jpg",
            alt: productName,
            sortOrder: 0,
            isCover: true,
            variantId: null,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"photo" | "3d">("photo");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [canRender3D] = useState(
    () => Boolean(categorySlug && productSlug) && hasWebGLSupport(),
  );
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(GSAP_MEDIA.reduceMotion).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(GSAP_MEDIA.reduceMotion);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const current = safeImages[activeIndex] ?? safeImages[0]!;

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      if (viewMode !== "photo") return;
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.fromTo(
        ".js-gallery-main",
        { scale: 1.035, autoAlpha: 0.55 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.34,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { scope: galleryRef, dependencies: [activeIndex, viewMode] },
  );

  return (
    <div ref={galleryRef} className="space-y-3">
      {/* Selector Foto | Muestra 3D arriba para no tapar la imagen */}
      {canRender3D && (
        <div className="flex items-center justify-between gap-2">
          <div
            className="inline-flex rounded-lg border border-stone-300 bg-white p-1"
            role="group"
            aria-label="Modo de visualización del producto"
          >
            <button
              type="button"
              aria-pressed={viewMode === "photo"}
              onClick={() => setViewMode("photo")}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "photo"
                  ? "bg-carbon-950 text-paper-50"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fotografía</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "3d"}
              onClick={() => setViewMode("3d")}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "3d"
                  ? "bg-brand-500 text-carbon-950 font-bold"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Muestra 3D</span>
            </button>
          </div>

          {viewMode === "3d" && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-600">
              <Move3d className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
              <span>Gira 360°</span>
            </span>
          )}
        </div>
      )}

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-stone-300 bg-white shadow-card">
        {viewMode === "3d" && canRender3D && categorySlug && productSlug ? (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[#101318] text-xs font-mono text-stone-300">
                Cargando muestra 3D…
              </div>
            }
          >
            <ProductSample3D
              categorySlug={categorySlug}
              productSlug={productSlug}
              variant={activeVariant}
              reduceMotion={reduceMotion}
            />
          </Suspense>
        ) : (
          <>
            <img
              src={current.url}
              alt={current.alt}
              width={960}
              height={720}
              className="js-gallery-main h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Ampliar imagen"
              className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-carbon-950/85 text-paper-50 backdrop-blur-sm hover:bg-carbon-950 cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {viewMode === "3d" && activeVariant && (
        <p className="text-xs font-mono text-stone-600">
          Acabado en vista:{" "}
          <strong className="text-carbon-950">
            {[activeVariant.finish, activeVariant.color]
              .filter(Boolean)
              .join(" · ") || activeVariant.sku}
          </strong>{" "}
          — cambia de variante para actualizar el material 3D.
        </p>
      )}

      {viewMode === "photo" && safeImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ver imagen ${idx + 1}: ${img.alt}`}
              className={cn(
                "h-16 w-20 shrink-0 overflow-hidden rounded-md border-2 cursor-pointer transition-colors",
                idx === activeIndex ? "border-brand-500" : "border-stone-300",
              )}
            >
              <img
                src={img.url}
                alt={img.alt}
                width={160}
                height={120}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{productName}</DialogTitle>
          </DialogHeader>
          <img
            src={current.url}
            alt={current.alt}
            width={960}
            height={720}
            className="w-full h-auto rounded-md"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
