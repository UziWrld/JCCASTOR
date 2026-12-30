import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { ConfirmDialog } from "@/features/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import { formatCOP } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/domain";

const PAGE_SIZE = 25;

type StatusFilter =
  | "all"
  | "active"
  | "hidden"
  | "featured"
  | "no_price"
  | "has_installed"
  | "missing_installed"
  | "stock_alert";

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get("q") ?? "");
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const categoryFilter = searchParams.get("cat") ?? "all";
  const statusFilter = (searchParams.get("status") ?? "all") as StatusFilter;

  const productsQuery = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => api.adminListProducts(),
  });
  const categoriesQuery = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => api.adminListCategories(),
  });

  const products = useMemo(
    () => productsQuery.data ?? [],
    [productsQuery.data],
  );
  const categories = useMemo(
    () => categoriesQuery.data ?? [],
    [categoriesQuery.data],
  );
  const loading = productsQuery.isLoading;

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of categories) map.set(c.id, c.name);
    return map;
  }, [categories]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.categoryId !== categoryFilter) {
        return false;
      }
      if (statusFilter === "active" && !p.isActive) return false;
      if (statusFilter === "hidden" && p.isActive) return false;
      if (statusFilter === "featured" && !p.isFeatured) return false;
      if (
        statusFilter === "no_price" &&
        (p.priceFromRetail != null || p.priceFromWholesale != null)
      ) {
        return false;
      }
      if (statusFilter === "has_installed" && !p.hasInstalledImage) return false;
      if (statusFilter === "missing_installed" && p.hasInstalledImage) return false;
      if (
        statusFilter === "stock_alert" &&
        (p.lowStockCount ?? 0) === 0 &&
        (p.outOfStockCount ?? 0) === 0
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.slug} ${p.primarySku ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, categoryFilter, statusFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleToggleFlag = async (
    product: Product,
    field: "isActive" | "isFeatured",
  ) => {
    setBusyId(product.id);
    try {
      const nextValue = !product[field];
      await api.adminPatchProduct(product.id, { [field]: nextValue });
      await queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success(
        field === "isActive"
          ? nextValue
            ? "Producto activado"
            : "Producto ocultado"
          : nextValue
            ? "Marcado como destacado"
            : "Quitado de destacados",
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo actualizar");
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.adminDeleteProduct(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" eliminado`);
      setDeleteTarget(null);
      await queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
    } catch {
      toast.error("Error al eliminar el producto");
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters =
    search.trim().length > 0 ||
    categoryFilter !== "all" ||
    statusFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setSearchParams({}, { replace: true });
    setPage(1);
  };

  return (
    <AuthGuard>
      <Seo title="Productos Admin" noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Productos
            </h1>
            <p className="text-sm text-stone-600 tabular-nums">
              {filtered.length} de {products.length} productos
            </p>
          </div>
          <Button asChild>
            <Link to="/admin/productos/nuevo">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nuevo producto</span>
            </Link>
          </Button>
        </div>

        {/* Barra de búsqueda y filtros */}
        <div className="rounded-lg border border-stone-300 bg-white p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_220px_220px_auto] items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Buscar productos por nombre, SKU o slug"
              placeholder="Buscar por nombre, SKU o slug..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 pr-9"
            />
            {search && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center text-stone-500 hover:text-carbon-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <Select
            value={categoryFilter}
            onValueChange={(v) => updateParam("cat", v)}
          >
            <SelectTrigger aria-label="Filtrar por categoría">
              <SelectValue placeholder="Todas las categorías" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las categorías</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            onValueChange={(v) => updateParam("status", v)}
          >
            <SelectTrigger aria-label="Filtrar por estado">
              <SelectValue placeholder="Todos los estados" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="active">Activos</SelectItem>
              <SelectItem value="hidden">Ocultos</SelectItem>
              <SelectItem value="featured">Destacados</SelectItem>
              <SelectItem value="has_installed">Con foto instalada</SelectItem>
              <SelectItem value="missing_installed">Sin foto instalada</SelectItem>
              <SelectItem value="no_price">Sin precio referencial</SelectItem>
              <SelectItem value="stock_alert">Con alerta de stock</SelectItem>
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button type="button" variant="outline" onClick={clearFilters}>
              Limpiar filtros
            </Button>
          )}
        </div>

        <div className="rounded-lg border border-stone-300 bg-white overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Detal / Mayor</TableHead>
                <TableHead>Media y var.</TableHead>
                <TableHead>Estado rápido</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-stone-600">
                    Cargando catálogo...
                  </TableCell>
                </TableRow>
              ) : pageItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-stone-600">
                    No se encontraron productos con los filtros actuales.
                  </TableCell>
                </TableRow>
              ) : (
                pageItems.map((p) => {
                  const isBusy = busyId === p.id;
                  return (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <img
                            src={p.coverImageUrl ?? "/images/prod-techo-blanco.jpg"}
                            alt={p.name}
                            loading="lazy"
                            className="h-11 w-14 shrink-0 rounded object-cover border border-stone-200"
                          />
                          <div className="min-w-0">
                            <Link
                              to={`/admin/productos/${p.id}`}
                              className="font-semibold text-carbon-950 hover:text-brand-ink transition-colors line-clamp-1"
                            >
                              {p.name}
                            </Link>
                            <div className="flex items-center gap-1.5 text-xs font-mono text-stone-600">
                              {p.primarySku && (
                                <span className="rounded bg-stone-100 px-1.5 py-0.5 font-semibold text-carbon-950">
                                  {p.primarySku}
                                </span>
                              )}
                              <span className="truncate">{p.slug}</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-stone-600 whitespace-nowrap">
                        {categoryMap.get(p.categoryId) ?? "—"}
                      </TableCell>
                      <TableCell className="tabular-nums whitespace-nowrap">
                        <div className="text-sm font-semibold text-carbon-950">
                          {formatCOP(p.priceFromRetail)}
                        </div>
                        <div className="text-xs text-stone-600">
                          Mayor: {formatCOP(p.priceFromWholesale)}
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-mono text-stone-600">
                            {p.variantCount ?? 0} var · {p.imageCount ?? 0} img
                          </span>
                          {p.hasInstalledImage && (
                            <Badge variant="success">
                              <ImageIcon className="h-3 w-3" aria-hidden="true" />
                              Instalada
                            </Badge>
                          )}
                          {(p.outOfStockCount ?? 0) > 0 && (
                            <Badge variant="danger">Agotado</Badge>
                          )}
                          {(p.lowStockCount ?? 0) > 0 && (
                            <Badge variant="warning">Stock bajo</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isBusy}
                            aria-pressed={p.isActive}
                            aria-label={
                              p.isActive
                                ? `Ocultar ${p.name}`
                                : `Activar ${p.name}`
                            }
                            onClick={() => void handleToggleFlag(p, "isActive")}
                            className={cn(
                              "min-h-11 gap-1.5 px-2.5 text-xs",
                              p.isActive
                                ? "border-success/40 text-success-ink"
                                : "text-stone-600",
                            )}
                          >
                            {p.isActive ? (
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{p.isActive ? "Activo" : "Oculto"}</span>
                          </Button>
                          <Button
                            type="button"
                            variant={p.isFeatured ? "default" : "ghost"}
                            size="icon"
                            disabled={isBusy}
                            aria-pressed={p.isFeatured}
                            aria-label={
                              p.isFeatured
                                ? `Quitar destacado a ${p.name}`
                                : `Destacar ${p.name}`
                            }
                            title={p.isFeatured ? "Destacado en inicio" : "Marcar como destacado"}
                            onClick={() => void handleToggleFlag(p, "isFeatured")}
                          >
                            <Star
                              className={cn("h-4 w-4", p.isFeatured && "fill-current")}
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label={`Ver ${p.name} en tienda`}
                          title="Ver en tienda"
                        >
                          <a
                            href={`/producto/${p.slug}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label={`Editar ${p.name}`}
                          title="Editar producto"
                        >
                          <Link to={`/admin/productos/${p.id}`}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Eliminar ${p.name}`}
                          title="Eliminar producto"
                          onClick={() => setDeleteTarget(p)}
                        >
                          <Trash2 className="h-4 w-4 text-danger" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-stone-600 tabular-nums">
              Página {safePage} de {totalPages} · mostrando{" "}
              {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filtered.length)} de{" "}
              {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Anterior</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <span>Siguiente</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Eliminar producto"
        description={`¿Seguro que deseas eliminar "${deleteTarget?.name ?? ""}" junto con todas sus variantes e imágenes? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </AuthGuard>
  );
}
