import { useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FiltersContent } from "@/components/catalog/Filters";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Seo } from "@/components/seo/Seo";
import {
  useCategories,
  useFilterFacets,
  useProducts,
} from "@/features/catalog/queries";
import { useCatalogFilters } from "@/features/catalog/useCatalogFilters";
import type { ProductSort } from "@/types/domain";
import { useNavigate } from "react-router";
import { cn } from "@/lib/utils";

const CATEGORY_SUBLINES: Record<
  string,
  Array<{ label: string; q?: string }>
> = {
  "techos-pvc": [
    { label: "Todo Techos" },
    { label: "Láminas PVC (10)", q: "Ref. TE-" },
    { label: "Perfilería 5,95 m", q: "Perfilería" },
    { label: "Estructura 2,44 m", q: "Estructura" },
  ],
  pisos: [
    { label: "Todo Pisos" },
    { label: "Piso SPC Clic (11)", q: "Piso SPC" },
    { label: "Zócalos PVC (9)", q: "Zócalo" },
    { label: "Perfiles Transición (6)", q: "Transición" },
  ],
  paredes: [
    { label: "Todo Paredes" },
    { label: "Láminas UV (20)", q: "Lámina UV" },
    { label: "Murales UV (7)", q: "Mural UV" },
    { label: "Lamas WPC (23)", q: "Lama WPC" },
    { label: "Rollos 60×3 m (21)", q: "Rollo" },
    { label: "Panel PS y Listones (4)", q: "Panel PS" },
    { label: "WPC Exterior", q: "WPC Exterior" },
  ],
};

export function Catalog() {
  const navigate = useNavigate();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const {
    filters,
    routeCategorySlug,
    updateParams,
    toggleFacet,
    resetFilters,
  } = useCatalogFilters();

  const { data: categories = [] } = useCategories();
  const { data: facets = { finishes: [], colors: [], formats: [] } } =
    useFilterFacets(filters.categorySlug);
  const productsQuery = useProducts(filters);

  const activeCategory = categories.find(
    (c) => c.slug === filters.categorySlug,
  );
  const total = productsQuery.data?.total ?? 0;

  const handleCategoryChange = (slug?: string) => {
    if (routeCategorySlug) {
      navigate(slug ? `/categoria/${slug}` : "/catalogo");
    } else {
      updateParams({ cat: slug, page: undefined });
    }
    setMobileFiltersOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = new FormData(e.currentTarget).get("q");
    const q = typeof raw === "string" ? raw.trim() : "";
    updateParams({ q: q || undefined, page: undefined });
  };

  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (filters.q) {
    activeChips.push({
      label: `Buscar: "${filters.q}"`,
      onRemove: () => updateParams({ q: undefined, page: undefined }),
    });
  }
  for (const f of filters.finish ?? []) {
    activeChips.push({
      label: `Acabado: ${f}`,
      onRemove: () => toggleFacet("finish", f),
    });
  }
  for (const c of filters.color ?? []) {
    activeChips.push({
      label: `Color: ${c}`,
      onRemove: () => toggleFacet("color", c),
    });
  }
  for (const fm of filters.format ?? []) {
    activeChips.push({
      label: `Formato: ${fm}`,
      onRemove: () => toggleFacet("format", fm),
    });
  }

  return (
    <>
      <Seo
        title={activeCategory ? activeCategory.name : "Catálogo de materiales en PVC"}
        description={
          activeCategory?.description ??
          "Explora techos en PVC, pisos SPC, paredes WPC, láminas tipo mármol UV, iluminación LED y perfiles con precios referenciales."
        }
        path={
          routeCategorySlug
            ? `/categoria/${routeCategorySlug}`
            : "/catalogo"
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
              Catálogo JC Castor
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              {activeCategory ? activeCategory.name : "Todos los productos"}
            </h1>
            <p className="text-sm text-stone-600 max-w-2xl">
              {activeCategory?.description ??
                "Precios referenciales; se confirman al cotizar por WhatsApp."}
            </p>
          </div>
        </div>

        {/* Sub-líneas rápidas por categoría */}
        {filters.categorySlug && CATEGORY_SUBLINES[filters.categorySlug] && (
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar por sublínea"
          >
            {CATEGORY_SUBLINES[filters.categorySlug]!.map((sub) => {
              const active = (filters.q ?? undefined) === sub.q;
              return (
                <button
                  key={sub.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParams({ q: sub.q, page: undefined })}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-carbon-950 bg-carbon-950 text-paper-50"
                      : "border-stone-300 bg-white text-carbon-950 hover:border-brand-500 hover:bg-stone-50",
                  )}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Barra de búsqueda y orden */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 max-w-md gap-2"
            role="search"
          >
            <div className="relative flex-1">
              <label htmlFor="catalog-search" className="sr-only">
                Buscar producto, código SKU o acabado
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500"
                aria-hidden="true"
              />
              <Input
                id="catalog-search"
                key={filters.q ?? ""}
                name="q"
                type="search"
                placeholder="Buscar producto, SKU (ej. LA, P02, SP01)…"
                defaultValue={filters.q ?? ""}
                className="pl-9"
              />
            </div>
            <Button type="submit" variant="secondary">
              Buscar
            </Button>
          </form>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden flex-1 sm:flex-none">
                  <Filter className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Filtros
                    {activeChips.length > 0 ? ` (${activeChips.length})` : ""}
                  </span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filtrar catálogo</SheetTitle>
                </SheetHeader>
                <div className="p-5">
                  <FiltersContent
                    categories={categories}
                    facets={facets}
                    filters={filters}
                    onCategoryChange={handleCategoryChange}
                    onToggleFacet={toggleFacet}
                    onReset={() => {
                      resetFilters();
                      setMobileFiltersOpen(false);
                    }}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex-1 sm:flex-none sm:w-48">
              <Select
                value={filters.sort ?? "relevance"}
                onValueChange={(v) =>
                  updateParams({ sort: v as ProductSort, page: undefined })
                }
              >
                <SelectTrigger aria-label="Ordenar productos">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Destacados</SelectItem>
                  <SelectItem value="name">Nombre (A–Z)</SelectItem>
                  <SelectItem value="price_asc">Menor precio</SelectItem>
                  <SelectItem value="price_desc">Mayor precio</SelectItem>
                  <SelectItem value="newest">Más recientes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Chips activos */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 text-xs font-medium text-carbon-950 hover:bg-stone-100 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {/* Layout lateral + rejilla */}
        <div className="grid gap-8 lg:grid-cols-[240px_1fr] items-start">
          <aside className="hidden lg:block sticky top-20 rounded-lg border border-stone-300 bg-white p-4">
            <FiltersContent
              categories={categories}
              facets={facets}
              filters={filters}
              onCategoryChange={handleCategoryChange}
              onToggleFacet={toggleFacet}
              onReset={resetFilters}
            />
          </aside>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-600" aria-live="polite">
              <span>
                <strong className="text-carbon-950 tabular-nums">{total}</strong>{" "}
                {total === 1 ? "producto encontrado" : "productos encontrados"}
              </span>
              <span>Precios referenciales COP</span>
            </div>

            <ProductGrid
              products={productsQuery.data?.items ?? []}
              isLoading={productsQuery.isLoading}
              isError={productsQuery.isError}
              prioritizeFirst
              onRetry={() => void productsQuery.refetch()}
              onClearFilters={resetFilters}
            />

            {total > (filters.pageSize ?? 24) && (
              <nav
                aria-label="Paginación del catálogo"
                className="flex items-center justify-center gap-3 pt-4"
              >
                <Button
                  type="button"
                  variant="outline"
                  disabled={(filters.page ?? 1) <= 1}
                  onClick={() =>
                    updateParams({ page: Math.max(1, (filters.page ?? 1) - 1) })
                  }
                >
                  Anterior
                </Button>
                <span className="text-xs font-mono text-stone-700 tabular-nums">
                  Página {filters.page ?? 1} de{" "}
                  {Math.ceil(total / (filters.pageSize ?? 24))}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  disabled={
                    (filters.page ?? 1) >=
                    Math.ceil(total / (filters.pageSize ?? 24))
                  }
                  onClick={() =>
                    updateParams({ page: (filters.page ?? 1) + 1 })
                  }
                >
                  Siguiente
                </Button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
