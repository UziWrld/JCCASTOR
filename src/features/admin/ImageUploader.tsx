import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
        alt: productName,
        isCover: images.length === 0,
      });
      setManualUrl("");
      toast.success("Imagen agregada");
      onRefresh();
    } catch {
      toast.error("URL inválida");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.adminDeleteProductImage(id);
      toast.success("Imagen eliminada");
      onRefresh();
    } catch {
      toast.error("Error al eliminar imagen");
    }
  };

  return (
    <div className="rounded-lg border border-stone-300 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
          Galería ({images.length})
        </h2>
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

      <div className="flex gap-2">
        <div className="flex-1">
          <Label htmlFor="manual-img-url" className="sr-only">
            URL de imagen
          </Label>
          <Input
            id="manual-img-url"
            placeholder="O pega una URL / ruta (ej. /images/prod-techo-blanco.svg)"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
          />
        </div>
        <Button type="button" variant="outline" onClick={() => void handleAddUrl()}>
          Agregar URL
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((img) => (
          <div
            key={img.id}
            className="relative overflow-hidden rounded-md border border-stone-300 bg-stone-100"
          >
            <img
              src={img.url}
              alt={img.alt}
              className="aspect-[4/3] w-full object-cover"
            />
            <button
              type="button"
              onClick={() => void handleDelete(img.id)}
              aria-label="Eliminar imagen"
              className="absolute right-1.5 top-1.5 inline-flex h-8 w-8 items-center justify-center rounded bg-carbon-950/80 text-white hover:bg-danger cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            {img.isCover && (
              <span className="absolute bottom-1.5 left-1.5 rounded bg-brand-500 px-1.5 py-0.5 text-[10px] font-bold text-carbon-950">
                Portada
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
