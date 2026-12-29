import { useQuery } from "@tanstack/react-query";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { api } from "@/lib/api";
import type { ProductFilters } from "@/types/domain";

export const queryKeys = {
  categories: ["categories"] as const,
  products: (filters: ProductFilters) => ["products", filters] as const,
  product: (slug: string) => ["product", slug] as const,
  facets: (categorySlug?: string) => ["facets", categorySlug ?? "all"] as const,
  settings: ["settings"] as const,
};

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: () => api.getCategories(),
    staleTime: 5 * 60_000,
  });
}

export function useProducts(
  filters: ProductFilters,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.products(filters),
    queryFn: () => api.getProducts(filters),
    enabled: options?.enabled ?? true,
    staleTime: 60_000,
    placeholderData: (prev) => prev,
  });
}

export function useProductBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: queryKeys.product(slug ?? ""),
    queryFn: () => api.getProductBySlug(slug ?? ""),
    enabled: Boolean(slug),
    staleTime: 60_000,
  });
}

export function useFilterFacets(categorySlug?: string) {
  return useQuery({
    queryKey: queryKeys.facets(categorySlug),
    queryFn: () => api.getFacets(categorySlug),
    staleTime: 5 * 60_000,
  });
}

export function useSiteSettings() {
  return useQuery({
    queryKey: queryKeys.settings,
    queryFn: () => api.getSettings(),
    staleTime: 10 * 60_000,
    placeholderData: DEFAULT_SITE_SETTINGS,
  });
}
