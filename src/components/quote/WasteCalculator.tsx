import { useState } from "react";
import { Calculator, Ruler } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { unitsForArea } from "@/lib/quote/calc";
import { formatCOP, UNIT_LABELS } from "@/lib/format";
import type { SaleUnit } from "@/types/domain";
import { cn } from "@/lib/utils";

interface WasteCalculatorProps {
  coveragePerUnit: number;
  saleUnit: SaleUnit;
  defaultWastePercent?: number;
  initialAreaM2?: number;
  initialWastePercent?: number;
  unitPrice?: number | null;
  onApply: (result: {
    areaM2: number;
    wastePercent: number;
    units: number;
  }) => void;
  compact?: boolean;
}

const WASTE_PRESETS = [
  { pct: 5, label: "5% recto" },
  { pct: 10, label: "10% estándar" },
  { pct: 15, label: "15% cortes" },
] as const;

export function WasteCalculator({
  coveragePerUnit,
  saleUnit,
  defaultWastePercent = 10,
  initialAreaM2,
  initialWastePercent,
  unitPrice = null,
  onApply,
  compact = false,
}: WasteCalculatorProps) {
  const [mode, setMode] = useState<"area" | "dims">("area");
  const [area, setArea] = useState(
    initialAreaM2 != null ? String(initialAreaM2) : "",
  );
  const [lengthM, setLengthM] = useState("");
  const [widthM, setWidthM] = useState("");
  const [waste, setWaste] = useState(
    String(initialWastePercent ?? defaultWastePercent),
  );

  const parsedArea =
    mode === "area"
      ? Number(area.replace(",", "."))
      : Number(lengthM.replace(",", ".")) * Number(widthM.replace(",", "."));

  const wasteNum = Math.min(40, Math.max(0, Number(waste) || 0));
  const validArea = Number.isFinite(parsedArea) && parsedArea > 0;

  const calc = validArea
    ? unitsForArea({
        areaM2: parsedArea,
        wastePercent: wasteNum,
        coveragePerUnit,
      })
    : null;

  const estimatedSubtotal =
    calc && unitPrice != null ? calc.units * unitPrice : null;

  const handleApply = () => {
    if (!calc || calc.units <= 0) return;
    onApply({
      areaM2: Math.round(parsedArea * 100) / 100,
      wastePercent: wasteNum,
      units: calc.units,
    });
  };

  return (
    <div
      className={
        compact
          ? "rounded-lg border border-stone-300 bg-stone-100/70 p-3 space-y-2.5"
          : "rounded-xl border border-stone-300 bg-stone-100/80 p-4 space-y-3.5"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-carbon-950">
          <Calculator className="h-4 w-4 text-brand-ink" aria-hidden="true" />
          <span>Calculadora de material y desperdicio</span>
        </div>

        {!compact && (
          <div
            className="inline-flex rounded-lg border border-stone-300 bg-white p-0.5"
            role="group"
            aria-label="Modo de ingreso de medidas"
          >
            <button
              type="button"
              aria-pressed={mode === "area"}
              onClick={() => setMode("area")}
              className={cn(
                "min-h-11 rounded-md px-3 text-xs font-semibold transition-colors cursor-pointer",
                mode === "area"
                  ? "bg-carbon-950 text-paper-50"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              Área (m²)
            </button>
            <button
              type="button"
              aria-pressed={mode === "dims"}
              onClick={() => setMode("dims")}
              className={cn(
                "inline-flex min-h-11 items-center gap-1 rounded-md px-3 text-xs font-semibold transition-colors cursor-pointer",
                mode === "dims"
                  ? "bg-carbon-950 text-paper-50"
                  : "text-stone-600 hover:text-carbon-950",
              )}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Largo × Ancho</span>
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-stone-600">
        Cada {UNIT_LABELS[saleUnit]} cubre{" "}
        <strong className="tabular-nums text-carbon-950">
          {coveragePerUnit} m²
        </strong>
        . Redondeamos hacia arriba para evitar faltantes en obra.
      </p>

      {mode === "area" ? (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label htmlFor={`area-${compact ? "c" : "d"}`} className="text-xs">
              Área total (m²)
            </Label>
            <Input
              id={`area-${compact ? "c" : "d"}`}
              type="text"
              inputMode="decimal"
              placeholder="Ej. 18.5"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="h-10 bg-white tabular-nums"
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
              className="h-10 bg-white tabular-nums"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          <div className="space-y-1">
            <Label htmlFor="calc-length" className="text-xs">
              Largo (m)
            </Label>
            <Input
              id="calc-length"
              type="text"
              inputMode="decimal"
              placeholder="Ej. 4.2"
              value={lengthM}
              onChange={(e) => setLengthM(e.target.value)}
              className="h-10 bg-white tabular-nums"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="calc-width" className="text-xs">
              Ancho (m)
            </Label>
            <Input
              id="calc-width"
              type="text"
              inputMode="decimal"
              placeholder="Ej. 3.5"
              value={widthM}
              onChange={(e) => setWidthM(e.target.value)}
              className="h-10 bg-white tabular-nums"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="calc-waste-dims" className="text-xs">
              Desp. (%)
            </Label>
            <Input
              id="calc-waste-dims"
              type="number"
              min={0}
              max={40}
              inputMode="numeric"
              value={waste}
              onChange={(e) => setWaste(e.target.value)}
              className="h-10 bg-white tabular-nums"
            />
          </div>
        </div>
      )}

      {/* Chips rápidos de desperdicio */}
      {!compact && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-stone-600">Desperdicio:</span>
          {WASTE_PRESETS.map((item) => {
            const active = wasteNum === item.pct;
            return (
              <button
                key={item.pct}
                type="button"
                aria-pressed={active}
                onClick={() => setWaste(String(item.pct))}
                className={cn(
                  "min-h-11 rounded-full border px-3 font-mono text-[11px] font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-brand-500 bg-brand-500 text-carbon-950 font-bold"
                    : "border-stone-300 bg-white text-stone-700 hover:border-slate-brand",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {((mode === "area" && area.trim() !== "") ||
        (mode === "dims" && lengthM.trim() !== "" && widthM.trim() !== "")) &&
        !validArea && (
          <p role="alert" className="text-xs font-medium text-danger">
            Ingresa una medida numérica mayor a 0 (ej. 18.5).
          </p>
        )}

      {calc && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg bg-white border border-stone-300 px-3.5 py-2.5 text-xs">
          <div className="space-y-0.5 text-carbon-950">
            <div>
              Con {wasteNum}%:{" "}
              <strong className="tabular-nums">{calc.m2WithWaste} m²</strong> →{" "}
              <strong className="tabular-nums text-brand-ink">
                {calc.units} {UNIT_LABELS[saleUnit]}
              </strong>
            </div>
            {estimatedSubtotal != null && (
              <div className="text-[11px] text-stone-600 tabular-nums">
                Estimado referencial:{" "}
                <strong className="text-carbon-950">
                  {formatCOP(estimatedSubtotal)}
                </strong>
              </div>
            )}
          </div>
          <Button type="button" size="sm" onClick={handleApply}>
            Aplicar cantidad
          </Button>
        </div>
      )}
    </div>
  );
}
