import { useState } from "react";
import { Link } from "react-router";
import { Calculator, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
import { WasteCalculator } from "@/components/quote/WasteCalculator";
import { formatCOP, UNIT_LABELS } from "@/lib/format";
import type { QuoteLine } from "@/types/domain";

interface QuoteLineItemProps {
  line: QuoteLine;
  defaultWastePercent: number;
  onUpdateQty: (lineId: string, qty: number) => void;
  onUpdateWaste: (
    lineId: string,
    opts: { areaM2?: number; wastePercent?: number; qty: number },
  ) => void;
  onRemove: (lineId: string) => void;
}

export function QuoteLineItem({
  line,
  defaultWastePercent,
  onUpdateQty,
  onUpdateWaste,
  onRemove,
}: QuoteLineItemProps) {
  const [showCalc, setShowCalc] = useState(false);
  const [qtyDraft, setQtyDraft] = useState<string | null>(null);
  const subtotal =
    line.unitPrice != null ? line.unitPrice * line.qty : null;

  return (
    <li className="border border-stone-300 bg-white p-3.5 space-y-3">
      <div className="flex gap-3">
        <Link
          to={`/producto/${line.productSlug}`}
          className="h-16 w-20 shrink-0 overflow-hidden border border-stone-300 bg-stone-100"
        >
          <img
            src={line.imageUrl ?? "/images/prod-techo-blanco.jpg"}
            alt={line.productName}
            width={160}
            height={120}
            className="h-full w-full object-cover"
          />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/producto/${line.productSlug}`}
              className="text-sm font-bold text-carbon-950 hover:text-brand-ink leading-snug line-clamp-2"
            >
              {line.productName}
            </Link>
            <button
              type="button"
              onClick={() => onRemove(line.lineId)}
              aria-label={`Eliminar ${line.productName}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-stone-500 hover:bg-danger/10 hover:text-danger cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-stone-600 mt-0.5 truncate">
            {line.variantLabel}
          </p>
          <p className="text-[11px] font-mono text-stone-500">Ref. {line.sku}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-md border border-stone-300 bg-paper-50 p-0.5 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-1">
          <button
            type="button"
            onClick={() => {
              setQtyDraft(null);
              onUpdateQty(line.lineId, Math.max(1, line.qty - 1));
            }}
            aria-label="Disminuir cantidad"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-stone-200 cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            id={`line-qty-${line.lineId}`}
            name="qty"
            type="text"
            inputMode="numeric"
            aria-label="Cantidad"
            value={qtyDraft ?? String(line.qty)}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^\d]/g, "");
              setQtyDraft(raw);
              const parsed = Number(raw);
              if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 10000) {
                onUpdateQty(line.lineId, parsed);
              }
            }}
            onBlur={() => {
              const parsed = Number(qtyDraft ?? line.qty);
              const clamped =
                Number.isFinite(parsed) && parsed >= 1
                  ? Math.min(10000, Math.floor(parsed))
                  : 1;
              onUpdateQty(line.lineId, clamped);
              setQtyDraft(null);
            }}
            className="h-11 w-14 bg-transparent text-center text-sm font-bold tabular-nums focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setQtyDraft(null);
              onUpdateQty(line.lineId, Math.min(10000, line.qty + 1));
            }}
            aria-label="Aumentar cantidad"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-stone-200 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
          <span className="pr-2 text-xs text-stone-600">
            {UNIT_LABELS[line.saleUnit]}
          </span>
        </div>

        <div className="text-right">
          <div className="text-xs text-stone-500 tabular-nums">
            {line.unitPrice != null
              ? `${formatCOP(line.unitPrice)} c/u`
              : "A consultar"}
          </div>
          <div className="text-sm font-bold text-carbon-950 tabular-nums">
            {subtotal != null ? (
              <NumberOdometer value={formatCOP(subtotal)} />
            ) : (
              "A confirmar"
            )}
          </div>
        </div>
      </div>

      {line.areaM2 != null && (
        <p className="text-xs text-slate-brand bg-slate-brand/5 rounded px-2 py-1">
          Calculado para ≈ {line.areaM2} m² + {line.wastePercent ?? 0}% desperdicio
        </p>
      )}

      {line.coverageM2PerUnit != null && (
        <div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowCalc((v) => !v)}
            className="h-9 px-2 text-xs text-brand-ink"
          >
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showCalc ? "Ocultar calculadora" : "Calcular por m² y desperdicio"}
            </span>
          </Button>
          {showCalc && (
            <div className="mt-2">
              <WasteCalculator
                compact
                coveragePerUnit={line.coverageM2PerUnit}
                saleUnit={line.saleUnit}
                defaultWastePercent={defaultWastePercent}
                initialAreaM2={line.areaM2}
                initialWastePercent={line.wastePercent}
                onApply={(res) => {
                  onUpdateWaste(line.lineId, {
                    areaM2: res.areaM2,
                    wastePercent: res.wastePercent,
                    qty: res.units,
                  });
                  setShowCalc(false);
                }}
              />
            </div>
          )}
        </div>
      )}
    </li>
  );
}
