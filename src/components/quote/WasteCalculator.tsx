import { useState } from "react";
import { Calculator } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { unitsForArea } from "@/lib/quote/calc";
import { UNIT_LABELS } from "@/lib/format";
import type { SaleUnit } from "@/types/domain";

interface WasteCalculatorProps {
  coveragePerUnit: number;
  saleUnit: SaleUnit;
  defaultWastePercent?: number;
  initialAreaM2?: number;
  initialWastePercent?: number;
  onApply: (result: {
    areaM2: number;
    wastePercent: number;
    units: number;
  }) => void;
  compact?: boolean;
}

export function WasteCalculator({
  coveragePerUnit,
  saleUnit,
  defaultWastePercent = 10,
  initialAreaM2,
  initialWastePercent,
  onApply,
  compact = false,
}: WasteCalculatorProps) {
  const [area, setArea] = useState(
    initialAreaM2 != null ? String(initialAreaM2) : "",
  );
  const [waste, setWaste] = useState(
    String(initialWastePercent ?? defaultWastePercent),
  );

  const areaNum = Number(area.replace(",", "."));
  const wasteNum = Math.min(40, Math.max(0, Number(waste) || 0));
  const validArea = Number.isFinite(areaNum) && areaNum > 0;

  const calc = validArea
    ? unitsForArea({
        areaM2: areaNum,
        wastePercent: wasteNum,
        coveragePerUnit,
      })
    : null;

  const handleApply = () => {
    if (!calc || calc.units <= 0) return;
    onApply({
      areaM2: Math.round(areaNum * 100) / 100,
      wastePercent: wasteNum,
      units: calc.units,
    });
  };

  return (
    <div
      className={
        compact
          ? "rounded-md border border-stone-300 bg-stone-100/70 p-3 space-y-2.5"
          : "rounded-lg border border-stone-300 bg-stone-100/70 p-4 space-y-3"
      }
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-carbon-950">
        <Calculator className="h-4 w-4 text-brand-ink" aria-hidden="true" />
        <span>Calculadora de material y desperdicio</span>
      </div>

      <p className="text-xs text-stone-600">
        Cada {UNIT_LABELS[saleUnit]} cubre{" "}
        <strong className="tabular-nums text-carbon-950">
          {coveragePerUnit} m²
        </strong>
        . Redondeamos hacia arriba para evitar faltantes en obra.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor={`area-${compact ? "c" : "d"}`} className="text-xs">
            Área (m²)
          </Label>
          <Input
            id={`area-${compact ? "c" : "d"}`}
            type="text"
            inputMode="decimal"
            placeholder="Ej. 18.5"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-10 tabular-nums"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`waste-${compact ? "c" : "d"}`} className="text-xs">
            Desperdicio (0–40%)
          </Label>
          <Input
            id={`waste-${compact ? "c" : "d"}`}
            type="number"
            min={0}
            max={40}
            inputMode="numeric"
            value={waste}
            onChange={(e) => setWaste(e.target.value)}
            className="h-10 tabular-nums"
          />
        </div>
      </div>

      {calc && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-white border border-stone-300 px-3 py-2 text-xs">
          <div className="text-carbon-950">
            Con {wasteNum}%:{" "}
            <strong className="tabular-nums">{calc.m2WithWaste} m²</strong> →{" "}
            <strong className="tabular-nums text-brand-ink">
              {calc.units} {UNIT_LABELS[saleUnit]}
            </strong>
          </div>
          <Button type="button" size="sm" variant="secondary" onClick={handleApply}>
            Aplicar cantidad
          </Button>
        </div>
      )}
    </div>
  );
}
