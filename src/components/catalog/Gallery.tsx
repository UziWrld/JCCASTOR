import { useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import type { ProductImage } from "@/types/domain";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: ProductImage[];
  productName: string;
}

function getThumbLabel(img: ProductImage, index: number, total: number): string {
  const num = String(index + 1).padStart(2, "0");
  if (img.url.includes("/images/referencias/") || /instalad[ao]/i.test(img.alt)) {
    return `${num} · Ambiente`;
  }
  if (img.url.includes("/images/catalogo/") || /^Ref\./i.test(img.alt)) {
    return `${num} · Muestra`;
  }
  if (total <= 1) return `${num} · Vista`;
  return `${num} · Vista ${index + 1}`;
}

export function Gallery({ images, productName }: GalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const orderedImages: ProductImage[] =
    images.length > 0
      ? [...images].sort((a, b) => {
          if (a.isCover !== b.isCover) return a.isCover ? -1 : 1;
          return a.sortOrder - b.sortOrder;
        })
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
  const [zoomOpen, setZoomOpen] = useState(false);

  const current = orderedImages[activeIndex] ?? orderedImages[0]!;
  const isCatalogSample =
    current.url.includes("/images/catalogo/") || /^Ref\./i.test(current.alt);
  const total = orderedImages.length;
  const indexText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.fromTo(
        ".js-gallery-main",
        { scale: 1.02, autoAlpha: 0.65 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { scope: galleryRef, dependencies: [current.url] },
  );

  return (
    <section
      ref={galleryRef}
      aria-label="Galería fotográfica del producto"
      className={cn(
        "grid gap-3 sm:gap-4",
        total > 1 ? "grid-cols-1 sm:grid-cols-12" : "grid-cols-1",
      )}
    >
      {/* Tira vertical de miniaturas en escritorio (horizontal debajo en móvil) */}
      {total > 1 && (
        <div
          className="order-2 sm:order-1 sm:col-span-2 flex flex-row sm:flex-col gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0"
          role="group"
          aria-label="Seleccionar fotografía"
        >
          {orderedImages.map((img, idx) => {
            const active = idx === activeIndex;
            const thumbLabel = getThumbLabel(img, idx, total);
            return (
              <button
                key={img.id}
                type="button"
                aria-pressed={active}
                aria-label={`Ver ${thumbLabel}: ${img.alt}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group shrink-0 w-28 sm:w-full bg-white overflow-hidden text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                  active
                    ? "border-2 border-carbon-950"
                    : "border border-stone-300 hover:border-carbon-950",
                )}
              >
                <div className="aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.alt}
                    width={240}
                    height={180}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span
                  className={cn(
                    "block px-2 py-1.5 font-mono text-[11px] border-t border-stone-300 truncate",
                    active
                      ? "bg-white font-semibold text-carbon-950"
                      : "bg-paper-50 text-stone-600",
                  )}
                >
                  {thumbLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Marco principal editorial */}
      <div
        className={cn(
          "order-1 sm:order-2 bg-white border border-stone-300 overflow-hidden",
          total > 1 ? "sm:col-span-10" : "col-span-1",
        )}
      >
        <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
          <img
            src={current.url}
            alt={current.alt}
            width={960}
            height={720}
            fetchPriority="high"
            decoding="sync"
            className={cn(
              "js-gallery-main h-full w-full",
              isCatalogSample ? "object-contain p-2 sm:p-3" : "object-cover",
            )}
          />
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Ampliar fotografía"
            className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 border border-stone-300 bg-white/95 px-3 text-xs font-semibold text-carbon-950 backdrop-blur-xs transition-colors hover:bg-white hover:border-carbon-950 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Ampliar</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-stone-300 bg-white px-4 py-3 sm:px-5 sm:py-3.5">
          <p className="text-xs sm:text-sm text-stone-600 line-clamp-2">
            {current.alt}
          </p>
          <span className="shrink-0 font-mono text-xs font-semibold text-carbon-950 tabular-nums">
            {indexText}
          </span>
        </div>
      </div>

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{current.alt || productName}</DialogTitle>
          </DialogHeader>
          <div className="flex max-h-[75vh] items-center justify-center overflow-hidden bg-stone-100">
            <img
              src={current.url}
              alt={current.alt}
              width={960}
              height={720}
              className="max-h-[75vh] w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
