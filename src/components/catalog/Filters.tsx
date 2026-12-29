import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { Category, FilterFacets, ProductFilters } from "@/types/domain";
import { cn } from "@/lib/utils";

type FacetKey = "finish" | "color" | "format";

const COLOR_SWATCHES: Array<[RegExp, string]> = [
  [/blanco|nieve|perla|marfil/i, "#F5F4EF"],
  [/negro|carb[oó]n|grafito/i, "#1C1D20"],
  [/gris|humo|cemento|concreto|plata|acero|inoxidable/i, "#8E9196"],
  [/crema|arena|beige|hueso/i, "#DDD1BC"],
  [/dorado|oro|champ[aá]n|bronce/i, "#C6973F"],
  [/nogal|wengu[eé]|caf[eé]|oscuro|chocolate/i, "#583924"],
  [/caoba|cerezo|rojizo/i, "#7F3424"],
  [/roble|cedro|miel|caramelo|madera|teca|natural/i, "#B68652"],
  [/azul/i, "#2F5475"],
  [/verde/i, "#3E6B52"],
  [/rosa|rosado/i, "#D9A7AE"],
  [/pastel|multicolor|decorativ/i, "linear-gradient(135deg,#E86A17,#2B4C65,#DFD3BE)"],
  [/luz/i, "#FFF3C4"],
];

function getColorSwatch(label: string): string | null {
  for (const [pattern, color] of COLOR_SWATCHES) {
    if (pattern.test(label)) return color;
  }
  return null;
}

function sortWithSelectedFirst(items: string[], selected: string[]): string[] {
  if (selected.length === 0) return items;
  const set = new Set(selected);
  return [...items].sort((a, b) => {
    const aSel = set.has(a) ? 0 : 1;
    const bSel = set.has(b) ? 0 : 1;
    if (aSel !== bSel) return aSel - bSel;
    return a.localeCompare(b, "es");
  });
}

interface FacetListBodyProps {
  facetKey: FacetKey;
  title: string;
  items: string[];
  selected: string[];
  onToggle: (value: string) => void;
  onClearGroup: () => void;
  maxHeightClass?: string;
}

function FacetListBody({
  facetKey,
  title,
  items,
  selected,
  onToggle,
  onClearGroup,
  maxHeightClass = "max-h-60",
}: FacetListBodyProps) {
  const [term, setTerm] = useState("");
  const baseId = useId();
  const showSearch = items.length > 7;

  const visibleItems = useMemo(() => {
    const ordered = sortWithSelectedFirst(items, selected);
    const q = term.trim().toLowerCase();
    if (!q) return ordered;
    return ordered.filter((item) => item.toLowerCase().includes(q));
  }, [items, selected, term]);

  return (
    <div className="space-y-2.5">
      {showSearch && (
        <div className="relative">
          <label htmlFor={`${baseId}-search`} className="sr-only">
            Filtrar {title.toLowerCase()}
          </label>
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-500"
            aria-hidden="true"
          />
          <input
            id={`${baseId}-search`}
            name={`filter-search-${facetKey}`}
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder={`Filtrar ${title.toLowerCase()}…`}
            className="h-9 w-full border border-stone-300 bg-paper-50 pl-8 pr-8 text-xs text-carbon-950 placeholder:text-stone-500 focus:border-carbon-950 focus:bg-white focus:outline-none"
          />
          {term && (
            <button
              type="button"
              onClick={() => setTerm("")}
              aria-label={`Limpiar búsqueda de ${title.toLowerCase()}`}
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center text-stone-500 hover:text-carbon-950 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {visibleItems.length > 0 ? (
        <ul
          data-lenis-prevent
          className={cn(
            "filter-scroll overscroll-contain overflow-y-auto pr-1 divide-y divide-stone-100",
            maxHeightClass,
          )}
        >
          {visibleItems.map((item, idx) => {
            const checked = selected.includes(item);
            const checkboxId = `${baseId}-${facetKey}-${idx}`;
            const swatch = facetKey === "color" ? getColorSwatch(item) : null;
            return (
              <li key={item}>
                <label
                  htmlFor={checkboxId}
                  className={cn(
                    "flex min-h-11 items-center gap-2.5 px-2 text-xs sm:text-sm transition-colors cursor-pointer select-none",
                    checked
                      ? "bg-paper-50 font-semibold text-carbon-950"
                      : "text-carbon-950 hover:bg-paper-50",
                  )}
                >
                  <Checkbox
                    id={checkboxId}
                    checked={checked}
                    onCheckedChange={() => onToggle(item)}
                  />
                  {swatch && (
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-stone-400"
                      style={{ background: swatch }}
                    />
                  )}
                  <span className="truncate">{item}</span>
                </label>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="py-4 text-center text-xs text-stone-600">
          Sin coincidencias para “{term}”
        </p>
      )}

      <div className="flex items-center justify-between border-t border-stone-200 pt-2 text-[11px] font-mono text-stone-600">
        <span className="tabular-nums">
          {visibleItems.length} de {items.length}
        </span>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClearGroup}
            className="font-sans text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
          >
            Limpiar ({selected.length})
          </button>
        )}
      </div>
    </div>
  );
}

interface FacetDropdownProps {
  facetKey: FacetKey;
  title: string;
  items: string[];
  selected: string[];
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  onToggleFacet: (key: FacetKey, value: string) => void;
  onClearGroup: (key: FacetKey) => void;
}

function FacetDropdown({
  facetKey,
  title,
  items,
  selected,
  isOpen,
  onToggleOpen,
  onClose,
  onToggleFacet,
  onClearGroup,
}: FacetDropdownProps) {
  const panelId = useId();
  const hasSelection = selected.length > 0;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 border px-3.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
          isOpen
            ? "border-carbon-950 bg-carbon-950 text-paper-50"
            : hasSelection
              ? "border-carbon-950 bg-paper-50 text-carbon-950"
              : "border-stone-300 bg-white text-carbon-950 hover:border-carbon-950",
        )}
      >
        <span>{title}</span>
        {hasSelection && (
          <span
            className={cn(
              "inline-flex h-5 min-w-5 items-center justify-center px-1.5 font-mono text-[11px] font-bold tabular-nums",
              isOpen
                ? "bg-brand-500 text-carbon-950"
                : "bg-brand-500 text-carbon-950",
            )}
          >
            {selected.length}
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 transition-transform duration-150",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={panelId}
          data-lenis-prevent
          className="absolute left-0 top-full z-40 mt-2 w-72 sm:w-80 border border-stone-300 bg-white p-3.5 shadow-xl overscroll-contain"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-brand">
              {title}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Cerrar filtro de ${title.toLowerCase()}`}
              className="inline-flex h-7 w-7 items-center justify-center text-stone-500 hover:text-carbon-950 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <FacetListBody
            facetKey={facetKey}
            title={title}
            items={items}
            selected={selected}
            onToggle={(value) => onToggleFacet(facetKey, value)}
            onClearGroup={() => onClearGroup(facetKey)}
          />
        </div>
      )}
    </div>
  );
}

interface DesktopFacetBarProps {
  facets: FilterFacets;
  filters: ProductFilters;
  onToggleFacet: (key: FacetKey, value: string) => void;
  onClearGroup: (key: FacetKey) => void;
}

export function DesktopFacetBar({
  facets,
  filters,
  onToggleFacet,
  onClearGroup,
}: DesktopFacetBarProps) {
  const [openKey, setOpenKey] = useState<FacetKey | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openKey) return;
    const onPointerDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenKey(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openKey]);

  const allGroups: Array<{ key: FacetKey; title: string; items: string[] }> = [
    { key: "finish", title: "Acabado", items: facets.finishes },
    { key: "color", title: "Color", items: facets.colors },
    { key: "format", title: "Formato", items: facets.formats },
  ];
  const groups = allGroups.filter((g) => g.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <div
      ref={barRef}
      className="hidden lg:flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filtros técnicos del catálogo"
    >
      <span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-600">
        <SlidersHorizontal className="h-3.5 w-3.5 text-slate-brand" aria-hidden="true" />
        Filtrar:
      </span>
      {groups.map((group) => (
        <FacetDropdown
          key={group.key}
          facetKey={group.key}
          title={group.title}
          items={group.items}
          selected={filters[group.key] ?? []}
          isOpen={openKey === group.key}
          onToggleOpen={() =>
            setOpenKey((cur) => (cur === group.key ? null : group.key))
          }
          onClose={() => setOpenKey(null)}
          onToggleFacet={onToggleFacet}
          onClearGroup={onClearGroup}
        />
      ))}
    </div>
  );
}

interface FiltersContentProps {
  categories: Category[];
  facets: FilterFacets;
  filters: ProductFilters;
  onCategoryChange: (slug?: string) => void;
  onToggleFacet: (key: FacetKey, value: string) => void;
  onClearGroup: (key: FacetKey) => void;
  onReset: () => void;
}

export function FiltersContent({
  categories,
  facets,
  filters,
  onCategoryChange,
  onToggleFacet,
  onClearGroup,
  onReset,
}: FiltersContentProps) {
  const hasActive =
    Boolean(filters.categorySlug) ||
    Boolean(filters.q) ||
    (filters.finish?.length ?? 0) > 0 ||
    (filters.color?.length ?? 0) > 0 ||
    (filters.format?.length ?? 0) > 0;

  const groups = (
    [
      { key: "finish", title: "Acabado", items: facets.finishes },
      { key: "color", title: "Color", items: facets.colors },
      { key: "format", title: "Formato", items: facets.formats },
    ] as const
  ).filter((g) => g.items.length > 0);

  return (
    <div className="filter-accordion space-y-4">
      {hasActive && (
        <div className="flex items-center justify-end">
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={onReset}
            className="min-h-11 px-1 text-brand-ink"
          >
            Limpiar todos los filtros
          </Button>
        </div>
      )}

      {/* Categorías (abierto por defecto) */}
      <details open className="group border border-stone-300 bg-white">
        <summary className="flex min-h-11 items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-brand cursor-pointer select-none hover:bg-paper-50">
          <ChevronDown
            className="h-4 w-4 shrink-0 text-carbon-950 transition-transform duration-150 -rotate-90 group-open:rotate-0"
            aria-hidden="true"
          />
          <span>Categoría</span>
        </summary>
        <div className="border-t border-stone-200 p-2 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onCategoryChange(undefined)}
            className={cn(
              "flex min-h-11 items-center px-3 text-left text-sm transition-colors cursor-pointer",
              !filters.categorySlug
                ? "bg-carbon-950 font-semibold text-paper-50"
                : "text-carbon-950 hover:bg-paper-50",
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
                  "flex min-h-11 items-center px-3 text-left text-sm transition-colors cursor-pointer",
                  active
                    ? "bg-carbon-950 font-semibold text-paper-50"
                    : "text-carbon-950 hover:bg-paper-50",
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </details>

      {/* Facetas colapsables (colapsadas por defecto salvo si tienen selección activa) */}
      {groups.map((group) => {
        const selected = filters[group.key] ?? [];
        const defaultOpen = selected.length > 0;
        return (
          <details
            key={group.key}
            open={defaultOpen || undefined}
            className="group border border-stone-300 bg-white"
          >
            <summary className="flex min-h-11 items-center justify-between gap-2 px-3.5 py-2 cursor-pointer select-none hover:bg-paper-50">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-brand">
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-carbon-950 transition-transform duration-150 -rotate-90 group-open:rotate-0"
                  aria-hidden="true"
                />
                <span>{group.title}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                {selected.length > 0 ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center bg-brand-500 px-1.5 font-mono text-[11px] font-bold text-carbon-950 tabular-nums">
                    {selected.length}
                  </span>
                ) : (
                  <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                    {group.items.length}
                  </span>
                )}
              </span>
            </summary>
            <div className="border-t border-stone-200 p-3">
              <FacetListBody
                facetKey={group.key}
                title={group.title}
                items={group.items}
                selected={selected}
                onToggle={(value) => onToggleFacet(group.key, value)}
                onClearGroup={() => onClearGroup(group.key)}
                maxHeightClass="max-h-56"
              />
            </div>
          </details>
        );
      })}
    </div>
  );
}
