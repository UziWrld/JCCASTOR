import { Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
import { BUSINESS_DEFAULTS } from "@/config/business";
import { formatCOP } from "@/lib/format";
import { getStoreStatus } from "@/lib/quote/whatsapp";
import type { SiteSettings } from "@/types/domain";

interface QuoteSummaryProps {
  estimatedTotal: number | null;
  pricedSubtotal?: number | null;
  unpricedCount?: number;
  hasUnpriced: boolean;
  settings: SiteSettings;
  isSubmitting?: boolean;
  onSubmit: () => void;
}

export function QuoteSummary({
  estimatedTotal,
  pricedSubtotal = null,
  unpricedCount = 0,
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
          {hasUnpriced && pricedSubtotal != null
            ? "Subtotal referencial"
            : "Total referencial"}
        </span>
        <div className="text-right">
          <span className="font-mono text-2xl font-bold text-carbon-950 tabular-nums block leading-tight">
            {!hasUnpriced && estimatedTotal != null ? (
              <NumberOdometer value={formatCOP(estimatedTotal)} />
            ) : pricedSubtotal != null ? (
              <NumberOdometer value={formatCOP(pricedSubtotal)} />
            ) : (
              "A confirmar"
            )}
          </span>
          {hasUnpriced && pricedSubtotal != null && unpricedCount > 0 && (
            <span className="text-[11px] font-medium text-brand-ink">
              + {unpricedCount}{" "}
              {unpricedCount === 1 ? "ítem por confirmar" : "ítems por confirmar"}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-md border border-stone-200 bg-stone-100/80 px-3 py-2 text-xs text-stone-700">
        <Clock className="h-4 w-4 text-slate-brand shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          {isOpen
            ? `Horario de atención: ${BUSINESS_DEFAULTS.hoursDisplay}. Te respondemos en breve.`
            : `Escribes fuera de nuestro horario (${BUSINESS_DEFAULTS.hoursDisplay}). Tu cotización se revisará el próximo día hábil.`}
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
        {settings.quoteDisclaimer} Descuentos e instalación (prioridad con compra de material) directo por WhatsApp. Pagos: {BUSINESS_DEFAULTS.paymentMethods.toLowerCase()} · {BUSINESS_DEFAULTS.taxRegime} · Retiro en tienda o acarreo coordinado.
      </p>
    </div>
  );
}
