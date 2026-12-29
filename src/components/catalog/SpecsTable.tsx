import { CheckCircle2 } from "lucide-react";
import type { Variant } from "@/types/domain";

interface SpecsTableProps {
  specs: Record<string, string>;
  features: string[];
  longDesc?: string | null;
  activeVariant?: Variant | null;
}

export function SpecsTable({
  specs,
  features,
  longDesc = null,
  activeVariant = null,
}: SpecsTableProps) {
  const mergedSpecs: Array<[string, string]> = Object.entries(specs);

  // Enriquece la ficha técnica con medidas exactas de la variante seleccionada si no están ya presentes
  if (activeVariant) {
    const existingKeys = new Set(mergedSpecs.map(([k]) => k.toLowerCase()));
    if (activeVariant.thicknessMm != null && !existingKeys.has("espesor")) {
      mergedSpecs.push(["Espesor", `${activeVariant.thicknessMm} mm`]);
    }
    if (
      activeVariant.widthMm != null &&
      activeVariant.lengthMm != null &&
      !existingKeys.has("medidas exactas")
    ) {
      mergedSpecs.push([
        "Medidas exactas",
        `${activeVariant.widthMm} mm × ${activeVariant.lengthMm} mm`,
      ]);
    } else if (
      activeVariant.lengthMm != null &&
      !existingKeys.has("largo") &&
      !existingKeys.has("largo referencial")
    ) {
      mergedSpecs.push(["Largo", `${activeVariant.lengthMm / 1000} m`]);
    }
    if (
      activeVariant.unitsPerBox != null &&
      !existingKeys.has("unidades por caja")
    ) {
      mergedSpecs.push([
        "Unidades por caja/paquete",
        `${activeVariant.unitsPerBox} und`,
      ]);
    }
  }

  if (mergedSpecs.length === 0 && features.length === 0 && !longDesc) {
    return null;
  }

  return (
    <section
      aria-labelledby="specs-heading"
      className="min-w-0 border border-stone-300 bg-white p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone-300 pb-5">
        <div>
          <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-brand">
            Ficha de Ingeniería
          </p>
          <h2
            id="specs-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-carbon-950"
          >
            Especificaciones técnicas
          </h2>
        </div>
        {activeVariant && (
          <span className="font-mono text-xs text-stone-600">
            SKU · {activeVariant.sku}
          </span>
        )}
      </div>

      {longDesc && (
        <p className="border-b border-stone-300 py-5 text-sm sm:text-base leading-relaxed text-stone-700">
          {longDesc}
        </p>
      )}

      {mergedSpecs.length > 0 && (
        <dl className="divide-y divide-stone-300">
          {mergedSpecs.map(([key, value]) => (
            <div
              key={key}
              className="grid grid-cols-12 items-baseline gap-3 py-3.5"
            >
              <dt className="col-span-5 text-xs sm:text-sm text-stone-600">
                {key}
              </dt>
              <dd className="col-span-7 font-mono text-xs sm:text-sm font-medium text-carbon-950 tabular-nums break-words">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {features.length > 0 && (
        <div
          className={
            mergedSpecs.length > 0 || longDesc
              ? "mt-7 border-t border-stone-300 pt-6"
              : ""
          }
        >
          <h3 className="mb-4 font-display text-lg sm:text-xl font-bold text-carbon-950">
            Ventajas del sistema
          </h3>
          <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-carbon-950"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-brand"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
