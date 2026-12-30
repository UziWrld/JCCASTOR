import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { ProductForm } from "@/features/admin/ProductForm";
import { VariantTable } from "@/features/admin/VariantTable";
import { ImageUploader } from "@/features/admin/ImageUploader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import type { ProductUpsertInput } from "@/types/domain";

export default function AdminProductEdit() {
  const { id } = useParams<{ id?: string }>();
  const isNew = !id || id === "nuevo";
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);

  const categoriesQuery = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => api.adminListCategories(),
  });

  const productQuery = useQuery({
    queryKey: ["admin", "product", id],
    queryFn: () => api.adminGetProduct(id!),
    enabled: !isNew && Boolean(id),
  });

  const loading = categoriesQuery.isLoading || (!isNew && productQuery.isLoading);
  const categories = categoriesQuery.data ?? [];
  const product = isNew ? null : (productQuery.data ?? null);

  const handleRefresh = () => {
    void queryClient.invalidateQueries({ queryKey: ["admin", "product", id] });
    void queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
  };

  const handleSave = async (data: ProductUpsertInput) => {
    setSaving(true);
    try {
      const saved = await api.adminSaveProduct(data);
      toast.success(isNew ? "Producto creado" : "Cambios guardados");
      void queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      if (isNew) {
        navigate(`/admin/productos/${saved.id}`, { replace: true });
      } else {
        handleRefresh();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthGuard>
      <Seo title={isNew ? "Nuevo producto" : "Editar producto"} noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <Link
              to="/admin/productos"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-ink hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver a productos</span>
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              {isNew ? "Nuevo producto" : (product?.name ?? "Editar producto")}
            </h1>
          </div>

          {!isNew && product && (
            <Button asChild variant="outline">
              <a
                href={`/producto/${product.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>Ver en tienda</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>

        {loading ? (
          <Skeleton className="h-80 w-full rounded-lg" />
        ) : (
          <>
            <ProductForm
              categories={categories}
              initial={product}
              isSaving={saving}
              onSave={handleSave}
            />

            {!isNew && product && (
              <>
                <ImageUploader
                  productId={product.id}
                  productName={product.name}
                  images={product.images}
                  onRefresh={handleRefresh}
                />
                <VariantTable
                  productId={product.id}
                  variants={product.variants}
                  onRefresh={handleRefresh}
                />
              </>
            )}
          </>
        )}
      </div>
    </AuthGuard>
  );
}
