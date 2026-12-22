import { useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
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

export function Gallery({ images, productName }: GalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const safeImages: ProductImage[] =
    images.length > 0
      ? images
      : [
          {
            id: "fallback",
            url: "/images/prod-techo-blanco.svg",
            alt: productName,
            sortOrder: 0,
            isCover: true,
            variantId: null,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const current = safeImages[activeIndex] ?? safeImages[0]!;

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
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
    { scope: galleryRef, dependencies: [activeIndex] },
  );

  return (
    <div ref={galleryRef} className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone-300 bg-white">
        <img
          src={current.url}
          alt={current.alt}
          width={800}
          height={600}
          className="js-gallery-main h-full w-full object-cover"
          style={{ willChange: "transform, opacity" }}
        />
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Ampliar imagen"
          className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-md bg-carbon-950/85 text-paper-50 hover:bg-carbon-950 cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {safeImages.length > 1 && (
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
            className="w-full h-auto rounded-md"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
