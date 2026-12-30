import type {
  Category,
  CategoryUpsertInput,
  FilterFacets,
  Paginated,
  Product,
  ProductFilters,
  ProductImage,
  ProductImageInput,
  ProductImageUpdateInput,
  ProductQuickPatchInput,
  ProductUpsertInput,
  ProductWithVariants,
  QuoteLogInput,
  QuoteRecord,
  QuoteStatus,
  SiteSettings,
  Variant,
  VariantUpsertInput,
} from "@/types/domain";

const ADMIN_TOKEN_KEY = "jc-admin-token";

export function getAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

async function request<T>(
  path: string,
  options?: RequestInit & { auth?: boolean },
): Promise<T> {
  const headers = new Headers(options?.headers);
  if (options?.body && !(options.body instanceof Blob) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (options?.auth) {
    const token = getAdminToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(path, { ...options, headers });
  if (!res.ok) {
    let message = `Error ${res.status}`;
    try {
      const data = (await res.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      // ignore
    }
    throw new ApiError(message, res.status);
  }
  return (await res.json()) as T;
}

export const api = {
  getCategories: () => request<Category[]>("/api/categories"),

  getProducts: (filters: ProductFilters) => {
    const params = new URLSearchParams();
    if (filters.categorySlug) params.set("cat", filters.categorySlug);
    if (filters.q) params.set("q", filters.q);
    if (filters.finish?.length) params.set("finish", filters.finish.join(","));
    if (filters.color?.length) params.set("color", filters.color.join(","));
    if (filters.format?.length) params.set("format", filters.format.join(","));
    if (filters.modality) params.set("mod", filters.modality);
    if (filters.sort) params.set("sort", filters.sort);
    if (filters.page) params.set("page", String(filters.page));
    if (filters.pageSize) params.set("pageSize", String(filters.pageSize));
    const qs = params.toString();
    return request<Paginated<Product>>(`/api/products${qs ? `?${qs}` : ""}`);
  },

  getProductBySlug: (slug: string) =>
    request<ProductWithVariants>(`/api/products/${encodeURIComponent(slug)}`),

  getFacets: (categorySlug?: string) => {
    const qs = categorySlug ? `?cat=${encodeURIComponent(categorySlug)}` : "";
    return request<FilterFacets>(`/api/facets${qs}`);
  },

  getSettings: () => request<SiteSettings>("/api/settings"),

  logQuote: (payload: QuoteLogInput) =>
    request<{ ok: boolean; id: string | null }>("/api/quotes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Admin
  adminLogin: (input: { email?: string; password: string }) =>
    request<{ token: string; user: { id: string; email: string; role: string } }>(
      "/api/admin/auth/login",
      { method: "POST", body: JSON.stringify(input) },
    ),

  adminMe: () =>
    request<{ user: { id: string; email: string; role: string } }>(
      "/api/admin/me",
      { auth: true },
    ),

  adminListCategories: () =>
    request<Category[]>("/api/admin/categories", { auth: true }),

  adminSaveCategory: (input: CategoryUpsertInput) =>
    request<Category>(
      input.id ? `/api/admin/categories/${input.id}` : "/api/admin/categories",
      {
        method: input.id ? "PUT" : "POST",
        body: JSON.stringify(input),
        auth: true,
      },
    ),

  adminDeleteCategory: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/categories/${id}`, {
      method: "DELETE",
      auth: true,
    }),

  adminListProducts: () =>
    request<Product[]>("/api/admin/products", { auth: true }),

  adminGetProduct: (id: string) =>
    request<ProductWithVariants>(`/api/admin/products/${id}`, { auth: true }),

  adminSaveProduct: (input: ProductUpsertInput) =>
    request<Product>(
      input.id ? `/api/admin/products/${input.id}` : "/api/admin/products",
      {
        method: input.id ? "PUT" : "POST",
        body: JSON.stringify(input),
        auth: true,
      },
    ),

  adminPatchProduct: (id: string, input: ProductQuickPatchInput) =>
    request<Product>(`/api/admin/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
      auth: true,
    }),

  adminDeleteProduct: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/products/${id}`, {
      method: "DELETE",
      auth: true,
    }),

  adminSaveVariant: (input: VariantUpsertInput) =>
    request<Variant>(
      input.id ? `/api/admin/variants/${input.id}` : "/api/admin/variants",
      {
        method: input.id ? "PUT" : "POST",
        body: JSON.stringify(input),
        auth: true,
      },
    ),

  adminDeleteVariant: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/variants/${id}`, {
      method: "DELETE",
      auth: true,
    }),

  adminCreateUploadUrl: (input: {
    filename: string;
    contentType: "image/jpeg" | "image/png" | "image/webp" | "image/avif";
    sizeBytes?: number;
  }) =>
    request<{ uploadUrl: string; publicUrl: string }>("/api/admin/upload-url", {
      method: "POST",
      body: JSON.stringify(input),
      auth: true,
    }),

  adminAddProductImage: (input: ProductImageInput) =>
    request<ProductImage>("/api/admin/images", {
      method: "POST",
      body: JSON.stringify(input),
      auth: true,
    }),

  adminUpdateProductImage: (id: string, input: ProductImageUpdateInput) =>
    request<ProductImage>(`/api/admin/images/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
      auth: true,
    }),

  adminDeleteProductImage: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/images/${id}`, {
      method: "DELETE",
      auth: true,
    }),

  adminListQuotes: (filters?: { status?: QuoteStatus; q?: string }) => {
    const params = new URLSearchParams();
    if (filters?.status) params.set("status", filters.status);
    if (filters?.q) params.set("q", filters.q);
    const qs = params.toString();
    return request<QuoteRecord[]>(`/api/admin/quotes${qs ? `?${qs}` : ""}`, {
      auth: true,
    });
  },

  adminUpdateQuoteStatus: (id: string, status: QuoteStatus) =>
    request<QuoteRecord>(`/api/admin/quotes/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
      auth: true,
    }),

  adminGetSettings: () =>
    request<SiteSettings>("/api/admin/settings", { auth: true }),

  adminUpdateSettings: (input: Partial<SiteSettings>) =>
    request<SiteSettings>("/api/admin/settings", {
      method: "PUT",
      body: JSON.stringify(input),
      auth: true,
    }),
};
