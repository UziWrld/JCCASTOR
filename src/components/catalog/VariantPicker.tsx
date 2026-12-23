import { Badge } from "@/components/ui/badge";
import { formatCOP, STOCK_STATUS_LABELS, UNIT_LABELS } from "@/lib/format";
import type { Variant } from "@/types/domain";
import { cn } from "@/lib/utils";

interface VariantPickerProps {
  variants: Variant[];
  selectedId: string;
  onSelect: (variant: Variant) => void;
}

export function VariantPicker({
  variants,
  selectedId,
  onSelect,
}: VariantPickerProps) {
  if (variants.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-carbon-950">
          Selecciona acabado / formato
        </span>
        <span className="text-xs font-mono text-stone-600">
          {variants.length} {variants.length === 1 ? "opción" : "opciones"}
        </span>
      </div>

      <div
        className="grid gap-2.5"
        role="radiogroup"
        aria-label="Variantes del producto"
      >
        {variants.map((v) => {
          const active = v.id === selectedId;
          const labelParts = [v.finish, v.color, v.format].filter(Boolean);
          const statusVariant =
            v.stockStatus === "available"
              ? "success"
              : v.stockStatus === "low"
                ? "warning"
                : v.stockStatus === "out_of_stock"
                  ? "danger"
                  : "outline";

          const displayPrice = v.priceRetail;

          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(v)}
              className={cn(
                "flex min-h-16 w-full flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border p-3.5 text-left transition-all cursor-pointer",
                active
                  ? "border-brand-500 bg-brand-500/[0.08] ring-1 ring-brand-500 shadow-xs"
                  : "border-stone-300 bg-white hover:border-slate-brand",
              )}
            >
              <div className="flex flex-1 items-start sm:items-center gap-3 min-w-0">
                {v.colorHex && (
                  <span
                    className="mt-0.5 sm:mt-0 h-8 w-8 shrink-0 rounded-full border border-stone-400 shadow-inner"
                    style={{ backgroundColor: v.colorHex }}
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-sm font-semibold text-carbon-950 break-words">
                    {labelParts.join(" · ") || v.sku}
                  </div>
                  <div className="text-xs text-stone-600 font-mono break-words">
                    SKU: {v.sku} · {UNIT_LABELS[v.saleUnit]}
                    {v.coverageM2PerUnit ? ` (${v.coverageM2PerUnit} m²)` : ""}
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 border-t sm:border-t-0 border-stone-200 pt-2 sm:pt-0">
                <span className="font-sans text-sm font-bold text-carbon-950 tabular-nums">
                  {displayPrice != null
                    ? formatCOP(displayPrice)
                    : "A consultar"}
                </span>
                <Badge variant={statusVariant}>
                  {STOCK_STATUS_LABELS[v.stockStatus]}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
