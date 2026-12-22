import { Badge } from "@/components/ui/badge";
import { STOCK_STATUS_LABELS, UNIT_LABELS } from "@/lib/format";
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
        <span className="text-xs text-stone-600">{variants.length} opciones</span>
      </div>

      <div className="grid gap-2" role="radiogroup" aria-label="Variantes del producto">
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

          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(v)}
              className={cn(
                "flex min-h-14 w-full items-center justify-between gap-3 rounded-md border p-3 text-left transition-colors cursor-pointer",
                active
                  ? "border-brand-500 bg-brand-500/10 ring-1 ring-brand-500"
                  : "border-stone-300 bg-white hover:border-slate-brand",
              )}
            >
              <div className="flex flex-1 items-center gap-3 min-w-0">
                {v.colorHex && (
                  <span
                    className="h-7 w-7 shrink-0 rounded-full border border-stone-400 shadow-inner"
                    style={{ backgroundColor: v.colorHex }}
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-carbon-950 break-words">
                    {labelParts.join(" · ") || v.sku}
                  </div>
                  <div className="text-xs text-stone-600 font-mono break-words">
                    SKU: {v.sku} · Venta por {UNIT_LABELS[v.saleUnit]}
                    {v.coverageM2PerUnit ? ` (${v.coverageM2PerUnit} m²)` : ""}
                  </div>
                </div>
              </div>

              <Badge variant={statusVariant} className="shrink-0">
                {STOCK_STATUS_LABELS[v.stockStatus]}
              </Badge>
            </button>
          );
        })}
      </div>
    </div>
  );
}
