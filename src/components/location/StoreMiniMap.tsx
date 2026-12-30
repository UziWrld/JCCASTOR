import { ExternalLink, MapPin } from "lucide-react";
import { BUSINESS_DEFAULTS } from "@/config/business";
import { cn } from "@/lib/utils";

interface StoreMiniMapProps {
  address: string;
  businessName?: string;
  variant?: "full" | "compact";
  className?: string;
}

export function StoreMiniMap({
  address,
  businessName = BUSINESS_DEFAULTS.businessName,
  variant = "full",
  className,
}: StoreMiniMapProps) {
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "overflow-hidden border border-stone-300 bg-white",
        isCompact && "border-white/20 bg-carbon-950",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b",
          isCompact
            ? "border-graphite-700 bg-graphite-900 text-paper-50"
            : "border-stone-200 bg-paper-50 text-carbon-950",
        )}
      >
        <div className="flex items-center gap-2 min-w-0">
          <MapPin
            className={cn(
              "h-4 w-4 shrink-0",
              isCompact ? "text-brand-500" : "text-brand-ink",
            )}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider truncate">
              {businessName} · Ubicación en mapa
            </div>
            <div
              className={cn(
                "text-xs truncate",
                isCompact ? "text-stone-300" : "text-stone-600",
              )}
            >
              {address}
            </div>
          </div>
        </div>

        <a
          href={BUSINESS_DEFAULTS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors",
            isCompact
              ? "border border-graphite-700 bg-carbon-950 text-paper-50 hover:border-brand-500 hover:text-ochre-300"
              : "bg-brand-500 text-carbon-950 hover:bg-brand-600",
          )}
        >
          <span>Abrir en Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div
        className={cn(
          "relative w-full bg-stone-100",
          isCompact ? "h-64 sm:h-72" : "h-80 sm:h-96",
        )}
      >
        <iframe
          src={BUSINESS_DEFAULTS.googleMapsEmbedUrl}
          title={`Mapa de ubicación de ${businessName} en ${address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
