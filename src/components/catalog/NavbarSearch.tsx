import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Loader2, Search, Sparkles, X } from "lucide-react";
import { useCategories, useProducts } from "@/features/catalog/queries";
import { formatCOP } from "@/lib/format";
import { cn } from "@/lib/utils";

const QUICK_TERMS = [
  "Mármol",
  "Roble",
  "Nogal",
  "Blanco",
  "Piso SPC",
  "Lama WPC",
  "Panel LED",
  "Pegante SJ",
];

interface NavbarSearchProps {
  className?: string;
  autoFocus?: boolean;
  onSelectResult?: () => void;
}

export function NavbarSearch({
  className,
  autoFocus = false,
  onSelectResult,
}: NavbarSearchProps) {
  const navigate = useNavigate();
  const inputId = useId();
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(autoFocus);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!autoFocus) return;
    inputRef.current?.focus();
  }, [autoFocus]);

  // Atajo global Ctrl+K / Cmd+K enfoca directamente el buscador inline
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
        inputRef.current?.select();
      } else if (e.key === "Escape" && open) {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Cierra el desplegable al hacer clic fuera
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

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
    setOpen(false);
    setQuery("");
    setDebouncedQuery("");
    inputRef.current?.blur();
    onSelectResult?.();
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
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex h-11 items-center gap-2 border bg-graphite-900 px-3 transition-colors",
          open
            ? "border-brand-500 ring-1 ring-brand-500"
            : "border-graphite-700 hover:border-stone-500",
        )}
      >
        <Search
          className="h-4 w-4 shrink-0 text-ochre-300"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id={inputId}
          name="q"
          type="text"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={panelId}
          aria-label="Buscar diseño, material o tono"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Buscar diseño o material…"
          className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-paper-50 placeholder:text-stone-400 focus:outline-none"
        />
        {searchQuery.isFetching && shouldSearch ? (
          <Loader2
            className="h-4 w-4 shrink-0 animate-spin text-brand-500"
            aria-hidden="true"
          />
        ) : query.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDebouncedQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Limpiar búsqueda"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-stone-400 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="hidden xl:inline-flex shrink-0 items-center border border-graphite-700 bg-carbon-950 px-1.5 py-0.5 font-mono text-[10px] text-stone-400">
            Ctrl K
          </kbd>
        )}
      </div>

      {/* Desplegable inline anclado debajo del buscador */}
      {open && (
        <div
          id={panelId}
          data-lenis-prevent
          className="absolute right-0 top-full z-50 mt-2 w-full md:w-[min(94vw,30rem)] border border-stone-300 bg-white text-carbon-950 shadow-xl overflow-hidden overscroll-contain"
        >
          <div className="filter-scroll max-h-[65vh] overflow-y-auto overscroll-contain p-3.5 space-y-4">
            {shouldSearch ? (
              results.length > 0 ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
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
                      <span>Ver todos</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <ul
                    role="listbox"
                    aria-label="Resultados de búsqueda"
                    className="divide-y divide-stone-200 border border-stone-300"
                  >
                    {results.map((item, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <li key={item.id} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIdx(idx)}
                            onClick={() => goTo(`/producto/${item.slug}`)}
                            className={cn(
                              "flex w-full min-h-16 items-center gap-3 px-3 py-2 text-left transition-colors cursor-pointer",
                              active
                                ? "bg-paper-50"
                                : "bg-white hover:bg-paper-50",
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
                                Ver producto →
                              </span>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : !searchQuery.isFetching ? (
                <div className="py-6 text-center space-y-1.5">
                  <p className="font-display text-base font-bold text-carbon-950">
                    Sin coincidencias para “{debouncedQuery}”
                  </p>
                  <p className="text-xs text-stone-600">
                    Prueba con un acabado (mármol, roble, nogal), categoría (piso SPC, techo, LED) o código.
                  </p>
                </div>
              ) : null
            ) : (
              <>
                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-brand">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Búsquedas rápidas
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          inputRef.current?.focus();
                        }}
                        className="min-h-10 border border-stone-300 bg-paper-50 px-3 font-mono text-xs font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-white cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {categories.length > 0 && (
                  <div className="space-y-2 border-t border-stone-200 pt-3">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                      Categorías
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => goTo(`/categoria/${cat.slug}`)}
                          className="flex min-h-11 items-center justify-between gap-2 border border-stone-300 bg-white px-3 py-1.5 text-left text-xs font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-paper-50 cursor-pointer"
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

          <div className="hidden sm:flex items-center justify-between border-t border-stone-300 bg-paper-50 px-3.5 py-2 font-mono text-[10px] text-stone-600">
            <span>↑↓ navegar · Enter abrir · Esc cerrar</span>
            <span>Catálogo JC Castor</span>
          </div>
        </div>
      )}
    </div>
  );
}
