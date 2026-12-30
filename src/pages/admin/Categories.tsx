import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { ConfirmDialog } from "@/features/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { slugify } from "@/lib/utils";
import type { Category } from "@/types/domain";

export default function AdminCategories() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);

  const categoriesQuery = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => api.adminListCategories(),
  });
  const productsQuery = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => api.adminListProducts(),
  });

  const categories = useMemo(
    () => categoriesQuery.data ?? [],
    [categoriesQuery.data],
  );
  const products = useMemo(
    () => productsQuery.data ?? [],
    [productsQuery.data],
  );

  const countsByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      map.set(p.categoryId, (map.get(p.categoryId) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const openNew = () => {
    setEditing(null);
    setName("");
    setSlug("");
    setDescription("");
    setImageUrl("/images/cat-techos.jpg");
    setSortOrder(categories.length + 1);
    setIsActive(true);
    setOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description ?? "");
    setImageUrl(cat.imageUrl ?? "");
    setSortOrder(cat.sortOrder);
    setIsActive(cat.isActive);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.adminSaveCategory({
        id: editing?.id,
        name: name.trim(),
        slug: slug.trim() || slugify(name),
        description: description.trim() || null,
        imageUrl: imageUrl.trim() || null,
        sortOrder,
        isActive,
      });
      toast.success("Categoría guardada");
      setOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.adminDeleteCategory(deleteTarget.id);
      toast.success("Categoría eliminada");
      setDeleteTarget(null);
      await queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo eliminar");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AuthGuard>
      <Seo title="Categorías Admin" noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Categorías
            </h1>
            <p className="text-sm text-stone-600">
              Organiza las secciones principales del catálogo y su orden en la tienda.
            </p>
          </div>
          <Button type="button" onClick={openNew}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Nueva categoría</span>
          </Button>
        </div>

        <div className="rounded-lg border border-stone-300 bg-white overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Orden</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Productos</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categoriesQuery.isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-stone-600">
                    Cargando categorías...
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((cat) => {
                  const count = countsByCategory.get(cat.id) ?? 0;
                  return (
                    <TableRow key={cat.id}>
                      <TableCell className="tabular-nums font-mono">
                        {cat.sortOrder}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <img
                            src={cat.imageUrl ?? "/images/cat-techos.jpg"}
                            alt={cat.name}
                            className="h-10 w-14 shrink-0 rounded object-cover border border-stone-200"
                          />
                          <div>
                            <div className="font-semibold text-carbon-950">
                              {cat.name}
                            </div>
                            {cat.description && (
                              <p className="text-xs text-stone-600 line-clamp-1 max-w-md">
                                {cat.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-stone-600">
                        {cat.slug}
                      </TableCell>
                      <TableCell>
                        <Link
                          to={`/admin/productos?cat=${encodeURIComponent(cat.id)}`}
                          className="inline-flex min-h-11 items-center font-mono text-sm font-semibold text-brand-ink hover:underline tabular-nums"
                        >
                          {count} prod.
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant={cat.isActive ? "success" : "outline"}>
                          {cat.isActive ? "Activa" : "Inactiva"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(cat)}
                          aria-label={`Editar ${cat.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTarget(cat)}
                          aria-label={`Eliminar ${cat.name}`}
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

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Editar categoría" : "Nueva categoría"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="cat-name">Nombre *</Label>
                  <Input
                    id="cat-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="cat-slug">Slug URL</Label>
                  <Input
                    id="cat-slug"
                    placeholder="se-genera-automaticamente"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="cat-desc">Descripción</Label>
                <Textarea
                  id="cat-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="cat-img">URL o ruta de imagen de portada</Label>
                <Input
                  id="cat-img"
                  placeholder="/images/cat-techos.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
                {imageUrl.trim() && (
                  <img
                    src={imageUrl.trim()}
                    alt="Vista previa de categoría"
                    className="mt-2 h-24 w-40 rounded border border-stone-200 object-cover"
                  />
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 items-end">
                <div className="space-y-1">
                  <Label htmlFor="cat-order">Orden</Label>
                  <Input
                    id="cat-order"
                    type="number"
                    min={0}
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                  />
                </div>
                <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
                  <Checkbox
                    checked={isActive}
                    onCheckedChange={(v) => setIsActive(Boolean(v))}
                  />
                  <span>Categoría activa en tienda</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Guardando..." : "Guardar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onOpenChange={(isOpen) => {
            if (!isOpen) setDeleteTarget(null);
          }}
          title="Eliminar categoría"
          description={`¿Deseas eliminar "${deleteTarget?.name ?? ""}"? Solo se puede eliminar si no tiene productos asociados.`}
          confirmLabel="Eliminar"
          loading={deleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </AuthGuard>
  );
}
