import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/features/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api, getAdminToken } from "@/lib/api";
import type { ProductImage } from "@/types/domain";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_SIZE = 5 * 1024 * 1024;

interface ImageUploaderProps {
  productId: string;
  productName: string;
  images: ProductImage[];
  onRefresh: () => void;
}

export function ImageUploader({
  productId,
  productName,
  images,
  onRefresh,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [manualUrl, setManualUrl] = useState("");
  const [manualAlt, setManualAlt] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingImage, setEditingImage] = useState<ProductImage | null>(null);
  const [editAlt, setEditAlt] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ProductImage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_MIME.has(file.type)) {
      toast.error("Formato no permitido. Usa JPEG, PNG, WebP o AVIF.");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("La imagen supera el límite máximo de 5 MB.");
      return;
    }

    setUploading(true);
    try {
      const { uploadUrl, publicUrl } = await api.adminCreateUploadUrl({
        filename: file.name,
        contentType: file.type as
          | "image/jpeg"
          | "image/png"
          | "image/webp"
          | "image/avif",
        sizeBytes: file.size,
      });

      const headers: Record<string, string> = { "Content-Type": file.type };
      const token = getAdminToken();
      if (token && uploadUrl.startsWith("/api/")) {
        headers.Authorization = `Bearer ${token}`;
      }
      const uploadRes = await fetch(uploadUrl, {
        method: "PUT",
        headers,
        body: file,
      });
      if (!uploadRes.ok) throw new Error("Falló la carga del archivo");

      await api.adminAddProductImage({
        productId,
        url: publicUrl,
        alt: productName,
        sortOrder: images.length,
        isCover: images.length === 0,
      });
      toast.success("Imagen subida correctamente");
      onRefresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al subir imagen");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddUrl = async () => {
    if (!manualUrl.trim()) return;
    try {
      await api.adminAddProductImage({
        productId,
        url: manualUrl.trim(),
        alt: manualAlt.trim() || productName,
        sortOrder: images.length,
        isCover: images.length === 0,
      });
      setManualUrl("");
      setManualAlt("");
      toast.success("Imagen agregada");
      onRefresh();
    } catch {
      toast.error("URL o texto alternativo inválido");
    }
  };

  const handleSetCover = async (img: ProductImage) => {
    setBusyId(img.id);
    try {
      await api.adminUpdateProductImage(img.id, { isCover: true, sortOrder: 0 });
      toast.success("Portada actualizada");
      onRefresh();
    } catch {
      toast.error("No se pudo cambiar la portada");
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    const current = images[index];
    const swap = images[targetIndex];
    if (!current || !swap) return;
    setBusyId(current.id);
    try {
      await Promise.all([
        api.adminUpdateProductImage(current.id, { sortOrder: targetIndex }),
        api.adminUpdateProductImage(swap.id, { sortOrder: index }),
      ]);
      onRefresh();
    } catch {
      toast.error("No se pudo reordenar la galería");
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveAlt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingImage) return;
    setBusyId(editingImage.id);
    try {
      await api.adminUpdateProductImage(editingImage.id, {
        alt: editAlt.trim(),
      });
      toast.success("Descripción de imagen actualizada");
      setEditingImage(null);
      onRefresh();
    } catch {
      toast.error("Error al actualizar el texto alternativo");
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.adminDeleteProductImage(deleteTarget.id);
      toast.success("Imagen eliminada");
      setDeleteTarget(null);
      onRefresh();
    } catch {
      toast.error("Error al eliminar imagen");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="rounded-lg border border-stone-300 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
            Galería ({images.length})
          </h2>
          <p className="text-xs text-stone-600">
            Define la portada, el orden y el texto alternativo (incluye «Así se ve instalado» para la pestaña visual).
          </p>
        </div>
        <label className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-500 px-4 text-sm font-semibold text-carbon-950 hover:bg-brand-600 cursor-pointer">
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? "Subiendo..." : "Subir imagen"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={uploading}
            onChange={(e) => void handleFile(e)}
          />
        </label>
      </div>

      <div className="grid gap-2 sm:grid-cols-[1fr_240px_auto]">
        <div>
          <Label htmlFor="manual-img-url" className="sr-only">
            URL o ruta de imagen
          </Label>
          <Input
            id="manual-img-url"
            placeholder="URL o ruta (ej. /images/referencias/paredes/uv-15-instalado.jpg)"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="manual-img-alt" className="sr-only">
            Texto alternativo
          </Label>
          <Input
            id="manual-img-alt"
            placeholder="Etiqueta / alt (opcional)"
            value={manualAlt}
            onChange={(e) => setManualAlt(e.target.value)}
          />
        </div>
        <Button type="button" variant="outline" onClick={() => void handleAddUrl()}>
          Agregar URL
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {images.map((img, idx) => {
          const isBusy = busyId === img.id;
          return (
            <div
              key={img.id}
              className="flex flex-col overflow-hidden rounded-md border border-stone-300 bg-stone-100"
            >
              <div className="relative">
                <img
                  src={img.url}
                  alt={img.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
                {img.isCover && (
                  <span className="absolute bottom-2 left-2 rounded bg-brand-500 px-2 py-0.5 text-[11px] font-bold text-carbon-950">
                    Portada
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2 bg-white p-2.5">
                <p
                  className="text-xs text-stone-600 line-clamp-2"
                  title={img.alt}
                >
                  {img.alt}
                </p>

                <div className="flex items-center justify-between gap-1 border-t border-stone-200 pt-2">
                  <div className="flex items-center gap-0.5">
                    {!img.isCover && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        disabled={isBusy}
                        aria-label="Usar como portada"
                        title="Usar como portada"
                        onClick={() => void handleSetCover(img)}
                      >
                        <Star className="h-4 w-4 text-brand-ink" />
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isBusy || idx === 0}
                      aria-label="Mover imagen a la izquierda"
                      title="Mover antes"
                      onClick={() => void handleMove(idx, -1)}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isBusy || idx === images.length - 1}
                      aria-label="Mover imagen a la derecha"
                      title="Mover después"
                      onClick={() => void handleMove(idx, 1)}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-0.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isBusy}
                      aria-label="Editar texto alternativo"
                      title="Editar etiqueta / alt"
                      onClick={() => {
                        setEditingImage(img);
                        setEditAlt(img.alt);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isBusy}
                      aria-label="Eliminar imagen"
                      title="Eliminar imagen"
                      onClick={() => setDeleteTarget(img)}
                    >
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal edición de texto alternativo */}
      <Dialog
        open={Boolean(editingImage)}
        onOpenChange={(open) => {
          if (!open) setEditingImage(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar descripción de imagen</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveAlt} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-img-alt">Texto alternativo (alt) *</Label>
              <Input
                id="edit-img-alt"
                required
                minLength={2}
                maxLength={200}
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditAlt(`${productName} — Foto catálogo`)}
              >
                Usar «Foto catálogo»
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditAlt(`${productName} — Así se ve instalado`)}
              >
                Usar «Así se ve instalado»
              </Button>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingImage(null)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={Boolean(busyId)}>
                Guardar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Eliminar imagen"
        description="¿Seguro que deseas eliminar esta imagen de la galería del producto?"
        confirmLabel="Eliminar"
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
