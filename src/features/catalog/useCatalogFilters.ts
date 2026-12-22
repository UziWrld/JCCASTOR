import { useCallback, useMemo } from "react";
import { useParams, useSearchParams } from "react-router";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import type { Modality, ProductFilters, ProductSort } from "@/types/domain";

function parseList(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

const VALID_SORTS = new Set<ProductSort>([
  "relevance",
  "name",
  "price_asc",
  "price_desc",
  "newest",
]);

export function useCatalogFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug: routeCategorySlug } = useParams<{ slug?: string }>();
  const storeModality = useQuoteStore((s) => s.modality);
  const setStoreModality = useQuoteStore((s) => s.setModality);

  const urlMod = searchParams.get("mod");
  const modality: Modality =
    urlMod === "mayor" || urlMod === "detal" ? urlMod : storeModality;

  const filters: ProductFilters = useMemo(() => {
    const sortParam = searchParams.get("sort") as ProductSort | null;
    const pageNum = Number(searchParams.get("page") ?? "1");
    return {
      categorySlug: routeCategorySlug || searchParams.get("cat") || undefined,
      q: searchParams.get("q") || undefined,
      finish: parseList(searchParams.get("finish")),
      color: parseList(searchParams.get("color")),
      format: parseList(searchParams.get("format")),
      modality,
      sort: sortParam && VALID_SORTS.has(sortParam) ? sortParam : "relevance",
      page: Number.isFinite(pageNum) && pageNum >= 1 ? Math.floor(pageNum) : 1,
      pageSize: 24,
    };
  }, [routeCategorySlug, searchParams, modality]);

  const updateParams = useCallback(
    (patch: Record<string, string | string[] | number | undefined>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            if (
              value === undefined ||
              value === "" ||
              (Array.isArray(value) && value.length === 0)
            ) {
              next.delete(key);
            } else if (Array.isArray(value)) {
              next.set(key, value.join(","));
            } else {
              next.set(key, String(value));
            }
          }
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const toggleFacet = useCallback(
    (key: "finish" | "color" | "format", value: string) => {
      const current = filters[key] ?? [];
      const exists = current.includes(value);
      const next = exists
        ? current.filter((x) => x !== value)
        : [...current, value];
      updateParams({ [key]: next, page: undefined });
    },
    [filters, updateParams],
  );

  const setModality = useCallback(
    (mod: Modality) => {
      setStoreModality(mod);
      updateParams({ mod });
    },
    [setStoreModality, updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams();
        const mod = prev.get("mod");
        if (mod) next.set("mod", mod);
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  return {
    filters,
    routeCategorySlug,
    updateParams,
    toggleFacet,
    setModality,
    resetFilters,
  };
}
