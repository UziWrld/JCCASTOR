import { useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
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
import { DesktopFacetBar, FiltersContent } from "@/components/catalog/Filters";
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

const SPACE_SHORTCUTS: Array<{
  label: string;
  hint: string;
  cat: string;
  q?: string;
}> = [
  { label: "Baño o cocina", hint: "Láminas UV impermeables", cat: "paredes", q: "Lámina UV" },
  { label: "Sala o muro TV", hint: "Lamas WPC y mármol", cat: "paredes", q: "Lama WPC" },
  { label: "Techo / Cielorraso", hint: "Láminas PVC + LED", cat: "techos-pvc" },
  { label: "Piso nuevo", hint: "Piso SPC clic 2,0 m²", cat: "pisos", q: "Piso SPC" },
  { label: "Fachada o exterior", hint: "WPC Exterior", cat: "paredes", q: "WPC Exterior" },
];

const CATEGORY_SUBLINES: Record<
  string,
  Array<{ label: string; q?: string }>
> = {
  "techos-pvc": [
    { label: "Todo Techos" },
    { label: "Láminas PVC (10)", q: "TE-" },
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
      updateParams({
        cat: slug,
        q: undefined,
        finish: undefined,
        color: undefined,
        format: undefined,
        page: undefined,
      });
    }
    setMobileFiltersOpen(false);
  };

  const handleClearGroup = (key: "finish" | "color" | "format") => {
    updateParams({ [key]: undefined, page: undefined });
  };

  const handleClearFacetFilters = () => {
    updateParams({
      q: undefined,
      finish: undefined,
      color: undefined,
      format: undefined,
      page: undefined,
    });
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

  const activeFacetCount =
    (filters.finish?.length ?? 0) +
    (filters.color?.length ?? 0) +
    (filters.format?.length ?? 0);

  return (
    <>
      <Seo
        title={
          activeCategory ? activeCategory.name : "Catálogo de materiales en PVC"
        }
        description={
          activeCategory?.description ??
          "Explora techos en PVC, pisos SPC, paredes WPC, láminas tipo mármol UV, iluminación LED y perfiles con precios referenciales."
        }
        path={
          routeCategorySlug ? `/categoria/${routeCategorySlug}` : "/catalogo"
        }
      />

      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-5">
        {/* Encabezado compacto */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-5">
          <div className="space-y-1">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-ink">
              Catálogo JC Castor
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              {activeCategory ? activeCategory.name : "Todos los productos"}
            </h1>
            <p className="text-sm text-stone-600 max-w-2xl">
              {activeCategory?.description ??
                "Precios referenciales COP; se confirman al cotizar por WhatsApp."}
            </p>
          </div>

          <div
            className="flex items-center gap-3 font-mono text-xs text-stone-600 shrink-0"
            aria-live="polite"
          >
            <span>
              <strong className="text-carbon-950">
                <NumberOdometer value={String(total)} />
              </strong>{" "}
              {total === 1 ? "producto" : "productos"}
            </span>
          </div>
        </div>

        {/* Guía rápida por espacio para compradores no técnicos */}
        {!filters.categorySlug && !filters.q && (
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-stone-200 bg-white px-3.5 py-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-brand mr-1">
              ¿Qué espacio remodelas?
            </span>
            {SPACE_SHORTCUTS.map((sp) => (
              <button
                key={sp.label}
                type="button"
                onClick={() =>
                  updateParams({
                    cat: sp.cat,
                    q: sp.q,
                    finish: undefined,
                    color: undefined,
                    format: undefined,
                    page: undefined,
                  })
                }
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-stone-300 bg-paper-50 px-3 text-xs font-semibold text-carbon-950 transition-colors hover:border-brand-500 hover:text-brand-ink cursor-pointer"
              >
                <span>{sp.label}</span>
                <span className="hidden sm:inline font-normal text-stone-600">
                  · {sp.hint}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Pestañas de categoría horizontales */}
        {categories.length > 0 && (
          <nav
            aria-label="Categorías del catálogo"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              aria-current={!filters.categorySlug ? "page" : undefined}
              onClick={() => handleCategoryChange(undefined)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center border px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                !filters.categorySlug
                  ? "border-carbon-950 bg-carbon-950 text-paper-50"
                  : "border-stone-300 bg-white text-carbon-950 hover:border-carbon-950 hover:bg-paper-50",
              )}
            >
              Todos
            </button>
            {categories.map((cat) => {
              const active = filters.categorySlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center border px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-carbon-950 bg-carbon-950 text-paper-50"
                      : "border-stone-300 bg-white text-carbon-950 hover:border-carbon-950 hover:bg-paper-50",
                  )}
                >
                  {cat.name}
                </button>
              );
            })}
          </nav>
        )}

        {/* Sub-líneas contextuales (cuando hay categoría seleccionada) */}
        {filters.categorySlug && CATEGORY_SUBLINES[filters.categorySlug] && (
          <div
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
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
                    "inline-flex min-h-11 shrink-0 items-center border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-brand-500 bg-brand-500 text-carbon-950"
                      : "border-stone-300 bg-paper-50 text-carbon-950 hover:border-carbon-950 hover:bg-white",
                  )}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Barra compacta única de filtros, búsqueda y orden */}
        <div className="flex flex-col gap-2.5 border-y border-stone-300 bg-white/80 py-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Desktop: Popovers de facetas */}
          <DesktopFacetBar
            facets={facets}
            filters={filters}
            onToggleFacet={toggleFacet}
            onClearGroup={handleClearGroup}
          />

          {/* Móvil: Filtros + Ordenar lado a lado en 1 sola fila compacta */}
          <div className="grid grid-cols-2 gap-2 lg:hidden">
            <Sheet
              open={mobileFiltersOpen}
              onOpenChange={setMobileFiltersOpen}
            >
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full rounded-none bg-white">
                  <Filter className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Filtros
                    {activeFacetCount > 0 ? ` (${activeFacetCount})` : ""}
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
                    onClearGroup={handleClearGroup}
                    onReset={() => {
                      resetFilters();
                      setMobileFiltersOpen(false);
                    }}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <Select
              value={filters.sort ?? "relevance"}
              onValueChange={(v) =>
                updateParams({ sort: v as ProductSort, page: undefined })
              }
            >
              <SelectTrigger
                aria-label="Ordenar productos"
                className="w-full rounded-none bg-white"
              >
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

          {/* Derecha: Filtro rápido de esta vista + Orden (desktop) */}
          <div className="flex items-center gap-2">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex-1 lg:w-64"
              role="search"
            >
              <label htmlFor="catalog-search" className="sr-only">
                Filtrar esta vista por producto, SKU o acabado
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500"
                aria-hidden="true"
              />
              <Input
                id="catalog-search"
                key={filters.q ?? ""}
                name="q"
                type="text"
                enterKeyHint="search"
                placeholder="Buscar diseño o tono…"
                defaultValue={filters.q ?? ""}
                className="pl-9 pr-9 rounded-none bg-white"
              />
              {filters.q && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: undefined, page: undefined })}
                  aria-label="Limpiar búsqueda de esta vista"
                  className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center text-stone-500 hover:text-carbon-950 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </form>

            <div className="hidden lg:block w-48">
              <Select
                value={filters.sort ?? "relevance"}
                onValueChange={(v) =>
                  updateParams({ sort: v as ProductSort, page: undefined })
                }
              >
                <SelectTrigger
                  aria-label="Ordenar productos"
                  className="rounded-none bg-white"
                >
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

        {/* Chips activos compactos */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex min-h-11 items-center gap-1.5 border border-stone-300 bg-white px-3 text-xs font-semibold text-carbon-950 hover:border-carbon-950 hover:bg-paper-50 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleClearFacetFilters}
              className="inline-flex min-h-11 items-center px-2 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
            >
              Limpiar todo
            </button>
          </div>
        )}

        {/* Rejilla de catálogo a ancho completo (hasta 4 columnas en escritorio) */}
        <div className="space-y-6">
          <ProductGrid
            products={productsQuery.data?.items ?? []}
            isLoading={productsQuery.isLoading}
            isError={productsQuery.isError}
            prioritizeFirst
            onRetry={() => void productsQuery.refetch()}
            onClearFilters={handleClearFacetFilters}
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
    </>
  );
}
