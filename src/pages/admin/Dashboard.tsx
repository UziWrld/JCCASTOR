import { useMemo } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowRight,
  FileText,
  FolderTree,
  Image as ImageIcon,
  Package,
  Plus,
  Settings,
} from "lucide-react";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import { formatCOP } from "@/lib/format";
import type { QuoteStatus } from "@/types/domain";

const QUOTE_STATUS_META: Record<
  QuoteStatus,
  { label: string; variant: "default" | "secondary" | "success" | "outline" }
> = {
  sent: { label: "Nueva", variant: "default" },
  contacted: { label: "Contactada", variant: "secondary" },
  closed: { label: "Cerrada", variant: "success" },
  discarded: { label: "Descartada", variant: "outline" },
};

export default function AdminDashboard() {
  const productsQuery = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => api.adminListProducts(),
  });
  const categoriesQuery = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => api.adminListCategories(),
  });
  const quotesQuery = useQuery({
    queryKey: ["admin", "quotes", "recent"],
    queryFn: () => api.adminListQuotes(),
  });

  const loading =
    productsQuery.isLoading ||
    categoriesQuery.isLoading ||
    quotesQuery.isLoading;

  const products = useMemo(
    () => productsQuery.data ?? [],
    [productsQuery.data],
  );
  const categories = useMemo(
    () => categoriesQuery.data ?? [],
    [categoriesQuery.data],
  );
  const quotes = useMemo(() => quotesQuery.data ?? [], [quotesQuery.data]);

  const stats = useMemo(() => {
    const activeProducts = products.filter((p) => p.isActive).length;
    const hiddenProducts = products.length - activeProducts;
    const featuredProducts = products.filter((p) => p.isFeatured).length;
    const withInstalledImage = products.filter((p) => p.hasInstalledImage).length;
    const noPriceCount = products.filter(
      (p) => p.priceFromRetail == null && p.priceFromWholesale == null,
    ).length;
    const stockAlertCount = products.filter(
      (p) => (p.lowStockCount ?? 0) > 0 || (p.outOfStockCount ?? 0) > 0,
    ).length;
    const pendingQuotes = quotes.filter((q) => q.status === "sent").length;

    const countByCategory = new Map<string, number>();
    for (const p of products) {
      countByCategory.set(p.categoryId, (countByCategory.get(p.categoryId) ?? 0) + 1);
    }

    return {
      activeProducts,
      hiddenProducts,
      featuredProducts,
      withInstalledImage,
      noPriceCount,
      stockAlertCount,
      pendingQuotes,
      countByCategory,
    };
  }, [products, quotes]);

  const installedPercent =
    products.length > 0
      ? Math.round((stats.withInstalledImage / products.length) * 100)
      : 0;

  return (
    <AuthGuard>
      <Seo title="Resumen Admin" noindex />
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Panel de control
            </h1>
            <p className="text-sm text-stone-600">
              Estado general del catálogo, fotos instaladas, cotizaciones y ajustes del negocio.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link to="/admin/cotizaciones">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Ver cotizaciones</span>
              </Link>
            </Button>
            <Button asChild>
              <Link to="/admin/productos/nuevo">
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Nuevo producto</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* KPIs principales */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/admin/productos"
              className="rounded-lg border border-stone-300 bg-white p-5 hover:border-brand-500 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <Package className="h-5 w-5 text-brand-ink" aria-hidden="true" />
                <Badge variant="success">{stats.activeProducts} activos</Badge>
              </div>
              <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
                {products.length}
              </div>
              <div className="text-sm font-medium text-stone-600">
                Productos en catálogo
              </div>
              <div className="text-xs text-stone-600">
                {stats.featuredProducts} destacados · {stats.hiddenProducts} ocultos
              </div>
            </Link>

            <Link
              to="/admin/cotizaciones"
              className="rounded-lg border border-stone-300 bg-white p-5 hover:border-brand-500 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <FileText className="h-5 w-5 text-slate-brand" aria-hidden="true" />
                {stats.pendingQuotes > 0 ? (
                  <Badge variant="default">{stats.pendingQuotes} nuevas</Badge>
                ) : (
                  <Badge variant="outline">Al día</Badge>
                )}
              </div>
              <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
                {quotes.length}
              </div>
              <div className="text-sm font-medium text-stone-600">
                Cotizaciones registradas
              </div>
              <div className="text-xs text-stone-600">
                Seguimiento de envíos por WhatsApp
              </div>
            </Link>

            <Link
              to="/admin/productos?status=missing_installed"
              className="rounded-lg border border-stone-300 bg-white p-5 hover:border-brand-500 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <ImageIcon className="h-5 w-5 text-brand-ink" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-brand-ink tabular-nums">
                  {installedPercent}%
                </span>
              </div>
              <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
                {stats.withInstalledImage}
                <span className="text-lg font-normal text-stone-600">
                  /{products.length}
                </span>
              </div>
              <div className="text-sm font-medium text-stone-600">
                Con foto «Así se ve instalado»
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full bg-brand-500 transition-all"
                  style={{ width: `${installedPercent}%` }}
                />
              </div>
            </Link>

            <Link
              to={
                stats.stockAlertCount > 0
                  ? "/admin/productos?status=stock_alert"
                  : "/admin/productos?status=no_price"
              }
              className="rounded-lg border border-stone-300 bg-white p-5 hover:border-brand-500 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <AlertTriangle className="h-5 w-5 text-warning-ink" aria-hidden="true" />
                <Badge
                  variant={
                    stats.stockAlertCount > 0 || stats.noPriceCount > 0
                      ? "warning"
                      : "success"
                  }
                >
                  {stats.stockAlertCount > 0 || stats.noPriceCount > 0
                    ? "Revisar"
                    : "Completo"}
                </Badge>
              </div>
              <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
                {stats.noPriceCount + stats.stockAlertCount}
              </div>
              <div className="text-sm font-medium text-stone-600">
                Alertas de catálogo
              </div>
              <div className="text-xs text-stone-600">
                {stats.noPriceCount} sin precio · {stats.stockAlertCount} alerta stock
              </div>
            </Link>
          </div>
        )}

        {/* Bloques secundarios */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Últimas cotizaciones */}
          <section className="rounded-lg border border-stone-300 bg-white overflow-hidden">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <h2 className="font-display text-xl font-bold uppercase text-carbon-950">
                Últimas cotizaciones
              </h2>
              <Link
                to="/admin/cotizaciones"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
              >
                <span>Ver todas</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {quotes.length === 0 ? (
              <div className="p-6 text-center text-sm text-stone-600">
                Aún no hay cotizaciones registradas en D1. Cuando un cliente envíe su lista por WhatsApp aparecerá aquí automáticamente.
              </div>
            ) : (
              <ul className="divide-y divide-stone-200">
                {quotes.slice(0, 5).map((q) => {
                  const statusMeta = QUOTE_STATUS_META[q.status];
                  return (
                    <li
                      key={q.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-carbon-950">
                            {q.folio}
                          </span>
                          <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                          <Badge variant="outline">
                            {q.modality === "mayor" ? "Mayor" : "Detal"}
                          </Badge>
                        </div>
                        <div className="text-sm text-stone-600 truncate">
                          {q.customerName} · {q.customerCity} ({q.items.length}{" "}
                          {q.items.length === 1 ? "ítem" : "ítems"})
                        </div>
                      </div>
                      <div className="text-right font-mono text-sm font-semibold text-carbon-950 tabular-nums">
                        {formatCOP(q.estTotal)}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Distribución por categoría y acceso rápido a ajustes */}
          <section className="rounded-lg border border-stone-300 bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                <h2 className="font-display text-xl font-bold uppercase text-carbon-950">
                  Catálogo por categoría
                </h2>
                <Link
                  to="/admin/categorias"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
                >
                  <span>Gestionar</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="divide-y divide-stone-200">
                {categories.map((cat) => {
                  const count = stats.countByCategory.get(cat.id) ?? 0;
                  return (
                    <li key={cat.id}>
                      <Link
                        to={`/admin/productos?cat=${encodeURIComponent(cat.id)}`}
                        className="flex min-h-11 items-center justify-between gap-3 px-5 py-3 hover:bg-stone-100 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FolderTree
                            className="h-4 w-4 text-slate-brand shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-medium text-carbon-950 truncate">
                            {cat.name}
                          </span>
                          {!cat.isActive && <Badge variant="outline">Inactiva</Badge>}
                        </div>
                        <span className="font-mono text-sm font-semibold text-stone-600 tabular-nums">
                          {count} prod.
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-stone-200 px-5 py-4 bg-stone-100/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm text-stone-600">
                <Settings className="h-4 w-4 text-carbon-950 shrink-0" aria-hidden="true" />
                <span>WhatsApp, horarios de atención y aviso legal</span>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/ajustes">Configurar</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </AuthGuard>
  );
}
