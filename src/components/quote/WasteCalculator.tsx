import { useState } from "react";
import { Calculator } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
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
  className?: string;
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
  className,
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
    <section
      aria-label="Calculadora de material"
      className={cn(
        compact
          ? "border border-stone-300 bg-paper-50 p-3 space-y-2.5"
          : "border border-stone-300 bg-paper-50 p-4 sm:p-5 space-y-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base sm:text-lg font-bold text-carbon-950">
            Calcula cuánto material necesitas
          </h2>
          <p className="text-xs text-stone-600 mt-0.5">
            Rendimiento:{" "}
            <strong className="font-mono text-carbon-950 tabular-nums">
              {coveragePerUnit} m² / {UNIT_LABELS[saleUnit]}
            </strong>
          </p>
        </div>
        <Calculator
          className="h-5 w-5 shrink-0 text-slate-brand"
          aria-hidden="true"
        />
      </div>

      {!compact && (
        <div
          className="grid grid-cols-2 border border-stone-300 bg-white"
          role="group"
          aria-label="Modo de ingreso de medidas"
        >
          <button
            type="button"
            aria-pressed={mode === "area"}
            onClick={() => setMode("area")}
            className={cn(
              "min-h-11 px-3 text-xs font-semibold transition-colors cursor-pointer",
              mode === "area"
                ? "bg-carbon-950 text-paper-50"
                : "text-stone-600 hover:text-carbon-950",
            )}
          >
            Por área total (m²)
          </button>
          <button
            type="button"
            aria-pressed={mode === "dims"}
            onClick={() => setMode("dims")}
            className={cn(
              "min-h-11 px-3 text-xs font-semibold transition-colors cursor-pointer border-l border-stone-300",
              mode === "dims"
                ? "bg-carbon-950 text-paper-50"
                : "text-stone-600 hover:text-carbon-950",
            )}
          >
            Por largo × ancho (m)
          </button>
        </div>
      )}

      {mode === "area" ? (
        <div className={compact ? "grid grid-cols-2 gap-2.5" : "space-y-1.5"}>
          <div className="space-y-1.5">
            <Label htmlFor={`area-${compact ? "c" : "d"}`} className="text-xs font-medium text-carbon-950">
              Área total a revestir (m²)
            </Label>
            <Input
              id={`area-${compact ? "c" : "d"}`}
              type="text"
              inputMode="decimal"
              placeholder="Ej. 12"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="min-h-11 rounded-none border-stone-300 bg-white font-mono tabular-nums"
            />
          </div>
          {compact && (
            <div className="space-y-1.5">
              <Label htmlFor="waste-c" className="text-xs font-medium text-carbon-950">
                Desperdicio (%)
              </Label>
              <Input
                id="waste-c"
                type="number"
                min={0}
                max={40}
                inputMode="numeric"
                value={waste}
                onChange={(e) => setWaste(e.target.value)}
                className="min-h-11 rounded-none border-stone-300 bg-white font-mono tabular-nums"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="calc-length" className="text-xs font-medium text-carbon-950">
              Largo (m)
            </Label>
            <Input
              id="calc-length"
              type="text"
              inputMode="decimal"
              placeholder="Ej. 4.0"
              value={lengthM}
              onChange={(e) => setLengthM(e.target.value)}
              className="min-h-11 rounded-none border-stone-300 bg-white font-mono tabular-nums"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="calc-width" className="text-xs font-medium text-carbon-950">
              Alto / Ancho (m)
            </Label>
            <Input
              id="calc-width"
              type="text"
              inputMode="decimal"
              placeholder="Ej. 3.0"
              value={widthM}
              onChange={(e) => setWidthM(e.target.value)}
              className="min-h-11 rounded-none border-stone-300 bg-white font-mono tabular-nums"
            />
          </div>
        </div>
      )}

      {/* Chips de desperdicio estilo arquitectónico */}
      {!compact && (
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-carbon-950">
            Desperdicio por cortes
          </span>
          <div className="grid grid-cols-3 gap-2">
            {WASTE_PRESETS.map((item) => {
              const active = wasteNum === item.pct;
              return (
                <button
                  key={item.pct}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setWaste(String(item.pct))}
                  className={cn(
                    "min-h-11 px-2 text-xs transition-colors cursor-pointer bg-white",
                    active
                      ? "border-2 border-carbon-950 font-semibold text-carbon-950"
                      : "border border-stone-300 font-medium text-stone-700 hover:border-carbon-950",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {((mode === "area" && area.trim() !== "") ||
        (mode === "dims" && lengthM.trim() !== "" && widthM.trim() !== "")) &&
        !validArea && (
          <p role="alert" className="text-xs font-medium text-danger">
            Ingresa una medida numérica mayor a 0 (ej. 12).
          </p>
        )}

      {calc && (
        <div className="space-y-3 border border-stone-300 bg-white p-3.5">
          <p className="font-mono text-xs text-carbon-950 tabular-nums leading-relaxed">
            Área{" "}
            <strong>{Math.round(parsedArea * 100) / 100} m²</strong> +{" "}
            {wasteNum}% ={" "}
            <strong className="text-brand-ink">
              <NumberOdometer value={String(calc.units)} />{" "}
              {UNIT_LABELS[saleUnit]}
            </strong>
            {estimatedSubtotal != null && (
              <>
                {" · "}Subtotal ref.{" "}
                <strong>
                  <NumberOdometer value={formatCOP(estimatedSubtotal)} />
                </strong>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={handleApply}
            className="min-h-11 w-full border border-carbon-950 bg-paper-50 px-4 text-xs sm:text-sm font-semibold text-carbon-950 transition-colors hover:bg-carbon-950 hover:text-paper-50 cursor-pointer"
          >
            Aplicar cantidad
          </button>
        </div>
      )}
    </section>
  );
}
