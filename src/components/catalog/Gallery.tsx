import { useRef, useState } from "react";
import { Image as ImageIcon, Maximize2, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  pickInstalledImageForDesign,
  splitProductImages,
  type CatalogDesign,
} from "@/lib/catalog/designs";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import type { ProductImage } from "@/types/domain";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: ProductImage[];
  productName: string;
  selectedDesign?: CatalogDesign | null;
  viewMode?: "catalog" | "installed";
  onViewModeChange?: (mode: "catalog" | "installed") => void;
}

export function Gallery({
  images,
  productName,
  selectedDesign = null,
  viewMode: controlledViewMode,
  onViewModeChange,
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

  const { installedImages, catalogDesigns } = splitProductImages(safeImages);
  const hasCatalogDesigns = catalogDesigns.length > 0;
  const hasInstalledPreview = installedImages.length > 0;

  const [internalViewMode, setInternalViewMode] = useState<
    "catalog" | "installed"
  >(() => (hasCatalogDesigns ? "catalog" : "installed"));
  const [installedIndex, setInstalledIndex] = useState<number | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  const viewMode = controlledViewMode ?? internalViewMode;
  const setViewMode = (mode: "catalog" | "installed") => {
    setInternalViewMode(mode);
    onViewModeChange?.(mode);
  };

  const activeDesign = selectedDesign ?? catalogDesigns[0] ?? null;

  const matchedInstalled =
    installedIndex != null
      ? (installedImages[installedIndex] ?? installedImages[0] ?? null)
      : pickInstalledImageForDesign(installedImages, activeDesign);

  const activePhoto: {
    url: string;
    alt: string;
    isCatalogSample: boolean;
    badgeText: string;
  } =
    viewMode === "catalog" && activeDesign
      ? {
          url: activeDesign.url,
          alt: activeDesign.alt,
          isCatalogSample: true,
          badgeText: `Foto real · ${activeDesign.label}`,
        }
      : {
          url: matchedInstalled?.url ?? safeImages[0]!.url,
          alt: matchedInstalled?.alt ?? productName,
          isCatalogSample: false,
          badgeText: "Imagen de referencia instalada",
        };

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.fromTo(
        ".js-gallery-main",
        { scale: 1.025, autoAlpha: 0.6 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { scope: galleryRef, dependencies: [activePhoto.url, viewMode] },
  );

  return (
    <div ref={galleryRef} className="space-y-3">
      {/* Selector Foto real del catálogo | Así se ve instalado */}
      {hasCatalogDesigns && hasInstalledPreview && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex rounded-lg border border-stone-300 bg-white p-1"
            role="group"
            aria-label="Modo de visualización del producto"
          >
            <button
              type="button"
              aria-pressed={viewMode === "catalog"}
              onClick={() => setViewMode("catalog")}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "catalog"
                  ? "bg-carbon-950 text-paper-50"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Foto catálogo</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "installed"}
              onClick={() => {
                setInstalledIndex(null);
                setViewMode("installed");
              }}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "installed"
                  ? "bg-brand-500 text-carbon-950 font-bold"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Así se ve instalado</span>
            </button>
          </div>

          {activeDesign && (
            <span className="text-xs font-mono text-stone-600">
              {activeDesign.label} ·{" "}
              <strong className="text-carbon-950">{activeDesign.name}</strong>
            </span>
          )}
        </div>
      )}

      {/* Visor principal */}
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-stone-300 shadow-card",
          activePhoto.isCatalogSample ? "bg-stone-100" : "bg-white",
        )}
      >
        <img
          src={activePhoto.url}
          alt={activePhoto.alt}
          width={960}
          height={720}
          fetchPriority="high"
          decoding="sync"
          className={cn(
            "js-gallery-main h-full w-full",
            activePhoto.isCatalogSample ? "object-contain p-1.5" : "object-cover",
          )}
        />

        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-md bg-carbon-950/85 px-2.5 py-1 text-[11px] font-mono font-semibold text-paper-50 backdrop-blur-sm">
          {activePhoto.badgeText}
        </span>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Ampliar imagen"
          className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-carbon-950/85 text-paper-50 backdrop-blur-sm hover:bg-carbon-950 cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Miniaturas de vistas instaladas cuando hay más de una */}
      {viewMode === "installed" && installedImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {installedImages.map((img, idx) => {
            const isCurrent = img.url === activePhoto.url;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setInstalledIndex(idx)}
                aria-label={`Ver referencia instalada ${idx + 1}: ${img.alt}`}
                className={cn(
                  "h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 cursor-pointer transition-colors",
                  isCurrent ? "border-brand-500" : "border-stone-300",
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
            );
          })}
        </div>
      )}

      {viewMode === "installed" && (
        <p className="text-xs text-stone-600">
          Imagen generada de referencia para visualizar el acabado en un espacio real. Consulta el tono exacto en la pestaña{" "}
          {hasCatalogDesigns ? (
            <button
              type="button"
              onClick={() => setViewMode("catalog")}
              className="font-semibold text-brand-ink underline underline-offset-2 cursor-pointer"
            >
              Foto catálogo
            </button>
          ) : (
            "o por WhatsApp"
          )}
          .
        </p>
      )}

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {productName} — {activePhoto.badgeText}
            </DialogTitle>
          </DialogHeader>
          <img
            src={activePhoto.url}
            alt={activePhoto.alt}
            width={960}
            height={720}
            className="w-full max-h-[75vh] object-contain rounded-md bg-stone-100"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
