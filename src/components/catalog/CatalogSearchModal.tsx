import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Loader2, Search, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCategories, useProducts } from "@/features/catalog/queries";
import { formatCOP } from "@/lib/format";
import { cn } from "@/lib/utils";

interface CatalogSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QUICK_TERMS = [
  "Mármol",
  "Nogal",
  "Blanco",
  "UV-01",
  "SP-01",
  "TE-04",
  "LED",
  "Pegante SJ",
];

export function CatalogSearchModal({
  open,
  onOpenChange,
}: CatalogSearchModalProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  // Atajo global Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setActiveIdx(0);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [query]);

  const { data: categories = [] } = useCategories();
  const shouldSearch = open && debouncedQuery.length >= 2;
  const searchQuery = useProducts(
    { q: debouncedQuery, page: 1, pageSize: 8, sort: "relevance" },
    { enabled: shouldSearch },
  );

  const results = shouldSearch ? (searchQuery.data?.items ?? []) : [];

  const goTo = (to: string) => {
    onOpenChange(false);
    setQuery("");
    setDebouncedQuery("");
    navigate(to);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!shouldSearch || results.length === 0) {
      if (e.key === "Enter" && query.trim().length > 0) {
        e.preventDefault();
        goTo(`/catalogo?q=${encodeURIComponent(query.trim())}`);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const picked = results[activeIdx] ?? results[0];
      if (picked) {
        goTo(`/producto/${picked.slug}`);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 gap-0 overflow-hidden border border-stone-300 bg-white">
        <DialogHeader className="sr-only">
          <DialogTitle>Buscar en el catálogo PVC JC CASTOR</DialogTitle>
          <DialogDescription>
            Busca productos por nombre, referencia de catálogo o código SKU.
          </DialogDescription>
        </DialogHeader>

        {/* Barra de entrada */}
        <div className="flex items-center gap-3 border-b border-stone-300 px-4 pr-14">
          <Search
            className="h-5 w-5 shrink-0 text-stone-500"
            aria-hidden="true"
          />
          <input
            type="text"
            enterKeyHint="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Buscar producto, referencia o SKU (ej. UV-01, SP01, mármol, LED)…"
            aria-label="Buscar producto, referencia o SKU"
            className="h-14 w-full bg-transparent text-sm sm:text-base text-carbon-950 placeholder:text-stone-500 focus:outline-none"
          />
          {searchQuery.isFetching && shouldSearch && (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-brand-ink"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Cuerpo de resultados o accesos rápidos */}
        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {shouldSearch ? (
            results.length > 0 ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Resultados ({searchQuery.data?.total ?? results.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      goTo(`/catalogo?q=${encodeURIComponent(debouncedQuery)}`)
                    }
                    className="inline-flex min-h-11 items-center gap-1 px-1 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                  >
                    <span>Ver todos en catálogo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <ul role="listbox" aria-label="Resultados de búsqueda" className="divide-y divide-stone-200 border border-stone-300">
                  {results.map((item, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <li key={item.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => goTo(`/producto/${item.slug}`)}
                          className={cn(
                            "flex w-full min-h-16 items-center gap-3.5 px-3 py-2.5 text-left transition-colors cursor-pointer",
                            active ? "bg-paper-50" : "bg-white hover:bg-paper-50",
                          )}
                        >
                          <img
                            src={
                              item.coverImageUrl ??
                              "/images/prod-techo-blanco.jpg"
                            }
                            alt=""
                            aria-hidden="true"
                            width={96}
                            height={72}
                            className="h-12 w-16 shrink-0 border border-stone-300 bg-stone-100 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="block truncate font-display text-sm font-bold text-carbon-950">
                              {item.name}
                            </span>
                            {item.shortDesc && (
                              <span className="block truncate text-xs text-stone-600">
                                {item.shortDesc}
                              </span>
                            )}
                          </div>
                          <div className="shrink-0 text-right">
                            <span className="block font-mono text-xs sm:text-sm font-bold text-carbon-950 tabular-nums">
                              {item.priceFromRetail != null
                                ? formatCOP(item.priceFromRetail)
                                : "Consultar"}
                            </span>
                            <span className="block font-mono text-[10px] text-brand-ink">
                              Ver ficha →
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : !searchQuery.isFetching ? (
              <div className="py-8 text-center space-y-2">
                <p className="font-display text-lg font-bold text-carbon-950">
                  Sin coincidencias para “{debouncedQuery}”
                </p>
                <p className="text-xs text-stone-600">
                  Prueba con un código SKU (`LA`, `SP01`, `P02`, `WP`) o un acabado (`mármol`, `nogal`, `blanco`).
                </p>
              </div>
            ) : null
          ) : (
            <>
              <div className="space-y-2.5">
                <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-brand">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Búsquedas rápidas
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="min-h-11 border border-stone-300 bg-paper-50 px-3.5 font-mono text-xs font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-white cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {categories.length > 0 && (
                <div className="space-y-2.5 border-t border-stone-200 pt-4">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Explorar por categoría
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => goTo(`/categoria/${cat.slug}`)}
                        className="flex min-h-11 items-center justify-between gap-2 border border-stone-300 bg-white px-3 py-2 text-left text-xs sm:text-sm font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-paper-50 cursor-pointer"
                      >
                        <span className="truncate">{cat.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-brand-ink"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="hidden sm:flex items-center justify-between border-t border-stone-300 bg-paper-50 px-4 py-2.5 font-mono text-[11px] text-stone-600">
          <span>↑↓ navegar · Enter abrir ficha · Esc cerrar</span>
          <span>120 referencias disponibles</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
