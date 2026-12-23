import { Clock } from "lucide-react";
import { useSiteSettings } from "@/features/catalog/queries";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { getStoreStatus } from "@/lib/quote/whatsapp";
import { cn } from "@/lib/utils";

interface StoreStatusBadgeProps {
  dark?: boolean;
  className?: string;
}

export function StoreStatusBadge({ dark = true, className }: StoreStatusBadgeProps) {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const { isOpen } = getStoreStatus(settings);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        dark
          ? isOpen
            ? "border-success/50 bg-success/15 text-[#9EE8C2]"
            : "border-graphite-700 bg-graphite-900 text-stone-300"
          : isOpen
            ? "border-success/40 bg-success/10 text-success-ink"
            : "border-stone-300 bg-stone-100 text-stone-700",
        className,
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          isOpen ? "bg-[#34D399]" : "bg-stone-400",
        )}
        aria-hidden="true"
      />
      <Clock className="h-3.5 w-3.5 hidden sm:inline" aria-hidden="true" />
      <span>{isOpen ? "Abierto ahora" : "Cerrado"}</span>
    </span>
  );
}
