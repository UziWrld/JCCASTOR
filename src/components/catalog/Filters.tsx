import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { Category, FilterFacets, ProductFilters } from "@/types/domain";
import { cn } from "@/lib/utils";

interface FiltersContentProps {
  categories: Category[];
  facets: FilterFacets;
  filters: ProductFilters;
  onCategoryChange: (slug?: string) => void;
  onToggleFacet: (key: "finish" | "color" | "format", value: string) => void;
  onReset: () => void;
}

export function FiltersContent({
  categories,
  facets,
  filters,
  onCategoryChange,
  onToggleFacet,
  onReset,
}: FiltersContentProps) {
  const hasActive =
    Boolean(filters.categorySlug) ||
    Boolean(filters.q) ||
    (filters.finish?.length ?? 0) > 0 ||
    (filters.color?.length ?? 0) > 0 ||
    (filters.format?.length ?? 0) > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold uppercase text-carbon-950">
          Filtros
        </h2>
        {hasActive && (
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={onReset}
            className="min-h-11 px-1"
          >
            Limpiar todo
          </Button>
        )}
      </div>

      {/* Categorías */}
      <div className="space-y-2 border-t border-stone-200 pt-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-brand">
          Categoría
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onCategoryChange(undefined)}
            className={cn(
              "flex min-h-11 items-center rounded-md px-2.5 text-left text-sm transition-colors cursor-pointer",
              !filters.categorySlug
                ? "bg-carbon-950 font-semibold text-paper-50"
                : "text-carbon-950 hover:bg-stone-100",
            )}
          >
            Todas las categorías
          </button>
          {categories.map((cat) => {
            const active = filters.categorySlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={cn(
                  "flex min-h-11 items-center rounded-md px-2.5 text-left text-sm transition-colors cursor-pointer",
                  active
                    ? "bg-carbon-950 font-semibold text-paper-50"
                    : "text-carbon-950 hover:bg-stone-100",
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Facetas */}
      {(
        [
          { key: "finish", title: "Acabado", items: facets.finishes },
          { key: "color", title: "Color", items: facets.colors },
          { key: "format", title: "Formato", items: facets.formats },
        ] as const
      ).map(
        (group) =>
          group.items.length > 0 && (
            <div key={group.key} className="space-y-2.5 border-t border-stone-200 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-brand">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => {
                  const checked = filters[group.key]?.includes(item) ?? false;
                  const id = `filter-${group.key}-${item}`;
                  return (
                    <li key={item}>
                      <label
                        htmlFor={id}
                        className="flex min-h-11 items-center gap-2.5 text-sm text-carbon-950 cursor-pointer select-none"
                      >
                        <Checkbox
                          id={id}
                          checked={checked}
                          onCheckedChange={() => onToggleFacet(group.key, item)}
                        />
                        <span>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ),
      )}
    </div>
  );
}
