import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FolderTree, Package, Settings, Plus } from "lucide-react";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ products: 0, categories: 0 });

  useEffect(() => {
    Promise.all([api.adminListProducts(), api.adminListCategories()])
      .then(([prods, cats]) => {
        setCounts({ products: prods.length, categories: cats.length });
      })
      .catch(() => {
        // handled by AuthGuard
      });
  }, []);

  return (
    <AuthGuard>
      <Seo title="Resumen Admin" noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Panel de control
            </h1>
            <p className="text-sm text-stone-600">
              Actualiza productos, variantes, precios referenciales y datos del negocio sin tocar código.
            </p>
          </div>
          <Button asChild>
            <Link to="/admin/productos/nuevo">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nuevo producto</span>
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            to="/admin/productos"
            className="rounded-lg border border-stone-300 bg-white p-6 hover:border-brand-500 transition-colors space-y-2"
          >
            <Package className="h-6 w-6 text-brand-ink" aria-hidden="true" />
            <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
              {counts.products}
            </div>
            <div className="text-sm font-medium text-stone-600">
              Productos en catálogo
            </div>
          </Link>

          <Link
            to="/admin/categorias"
            className="rounded-lg border border-stone-300 bg-white p-6 hover:border-brand-500 transition-colors space-y-2"
          >
            <FolderTree className="h-6 w-6 text-slate-brand" aria-hidden="true" />
            <div className="font-display text-4xl font-bold text-carbon-950 tabular-nums">
              {counts.categories}
            </div>
            <div className="text-sm font-medium text-stone-600">
              Categorías registradas
            </div>
          </Link>

          <Link
            to="/admin/ajustes"
            className="rounded-lg border border-stone-300 bg-white p-6 hover:border-brand-500 transition-colors space-y-2"
          >
            <Settings className="h-6 w-6 text-carbon-950" aria-hidden="true" />
            <div className="font-display text-2xl font-bold text-carbon-950 pt-2">
              Configuración
            </div>
            <div className="text-sm font-medium text-stone-600">
              WhatsApp, horario, dirección y aviso de precios
            </div>
          </Link>
        </div>
      </div>
    </AuthGuard>
  );
}
