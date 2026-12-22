import { Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCOP } from "@/lib/format";
import { getStoreStatus } from "@/lib/quote/whatsapp";
import type { SiteSettings } from "@/types/domain";

interface QuoteSummaryProps {
  estimatedTotal: number | null;
  hasUnpriced: boolean;
  settings: SiteSettings;
  isSubmitting?: boolean;
  onSubmit: () => void;
}

export function QuoteSummary({
  estimatedTotal,
  hasUnpriced,
  settings,
  isSubmitting = false,
  onSubmit,
}: QuoteSummaryProps) {
  const { isOpen } = getStoreStatus(settings);

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-stone-700">
          Total referencial
        </span>
        <span className="font-display text-2xl font-bold text-carbon-950 tabular-nums">
          {!hasUnpriced && estimatedTotal != null
            ? formatCOP(estimatedTotal)
            : "A confirmar"}
        </span>
      </div>

      <div className="flex items-start gap-2 rounded-md border border-stone-200 bg-stone-100/80 px-3 py-2 text-xs text-stone-700">
        <Clock className="h-4 w-4 text-slate-brand shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          {isOpen
            ? "Horario de atención: Lun–Sáb 8:00 a.m.–5:00 p.m. Te respondemos en breve."
            : "Escribes fuera de nuestro horario (Lun–Sáb 8:00 a.m.–5:00 p.m.). Tu cotización se revisará el próximo día hábil."}
        </span>
      </div>

      <Button
        type="button"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
        onClick={onSubmit}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Enviar cotización por WhatsApp</span>
      </Button>

      <p className="text-[11px] leading-snug text-stone-600 text-center">
        {settings.quoteDisclaimer}
      </p>
    </div>
  );
}
