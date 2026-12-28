import { Check } from "lucide-react";
import type { CatalogDesign } from "@/lib/catalog/designs";
import { cn } from "@/lib/utils";

interface DesignPickerProps {
  designs: CatalogDesign[];
  selectedId: string | null;
  onSelect: (design: CatalogDesign) => void;
}

export function DesignPicker({
  designs,
  selectedId,
  onSelect,
}: DesignPickerProps) {
  if (designs.length === 0) return null;

  const selected = designs.find((d) => d.id === selectedId) ?? designs[0]!;

  return (
    <div className="space-y-3 rounded-xl border border-stone-300 bg-white p-4 sm:p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-carbon-950 block">
            Elige el diseño real del catálogo
          </span>
          <span className="text-xs text-stone-600">
            Seleccionado:{" "}
            <strong className="text-carbon-950">
              {selected.label} · {selected.name}
            </strong>
          </span>
        </div>
        <span className="text-xs font-mono text-stone-600">
          {designs.length} {designs.length === 1 ? "referencia" : "referencias"}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Diseños reales del catálogo"
        className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2"
      >
        {designs.map((design) => {
          const active = design.id === selected.id;
          return (
            <button
              key={design.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(design)}
              className={cn(
                "group relative flex min-h-11 flex-col overflow-hidden rounded-lg border text-left transition-all cursor-pointer",
                active
                  ? "border-brand-500 bg-brand-500/[0.08] ring-2 ring-brand-500 shadow-xs"
                  : "border-stone-300 bg-paper-50 hover:border-slate-brand",
              )}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                <img
                  src={design.url}
                  alt={design.alt}
                  width={240}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
                {active && (
                  <span
                    className="absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-carbon-950 shadow"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                  </span>
                )}
              </div>
              <div className="p-1.5 space-y-0.5">
                <span className="block text-[11px] font-mono font-bold text-carbon-950 leading-tight">
                  {design.label}
                </span>
                <span className="block text-[11px] text-stone-600 line-clamp-1 leading-tight">
                  {design.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-stone-600">
        La referencia elegida se incluirá automáticamente en tu cotización por WhatsApp.
      </p>
    </div>
  );
}
