import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductUpsertInput, type Category, type ProductWithVariants } from "@/types/domain";
import { BUSINESS_DEFAULTS } from "@/config/business";
import { slugify } from "@/lib/utils";

interface ProductFormProps {
  categories: Category[];
  initial?: ProductWithVariants | null;
  isSaving: boolean;
  onSave: (data: ProductUpsertInput) => Promise<void>;
}

const COMMON_SPEC_KEYS = [
  "Material",
  "Espesor",
  "Medidas",
  "Rendimiento",
  "Instalación",
  "Acabado",
  "Uso",
  "Garantía",
] as const;

export function ProductForm({
  categories,
  initial,
  isSaving,
  onSave,
}: ProductFormProps) {
  const [specsList, setSpecsList] = useState<Array<{ key: string; value: string }>>(
    () =>
      initial?.specs
        ? Object.entries(initial.specs).map(([key, value]) => ({ key, value }))
        : [{ key: "Material", value: "PVC" }],
  );
  const [featuresText, setFeaturesText] = useState(
    () => initial?.features.join("\n") ?? "",
  );

  const form = useForm<ProductUpsertInput>({
    resolver: zodResolver(ProductUpsertInput),
    defaultValues: {
      id: initial?.id,
      categoryId: initial?.categoryId ?? categories[0]?.id ?? "",
      name: initial?.name ?? "",
      slug: initial?.slug ?? "",
      shortDesc: initial?.shortDesc ?? "",
      longDesc: initial?.longDesc ?? "",
      isFeatured: initial?.isFeatured ?? false,
      isActive: initial?.isActive ?? true,
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    const specs: Record<string, string> = {};
    for (const row of specsList) {
      if (row.key.trim() && row.value.trim()) {
        specs[row.key.trim()] = row.value.trim();
      }
    }
    const features = featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const categoryName = categories.find((c) => c.id === values.categoryId)?.name;
    const cleanName = values.name.trim();
    const autoSeoTitle = (
      categoryName
        ? `${cleanName} | ${categoryName} — ${BUSINESS_DEFAULTS.businessName}`
        : `${cleanName} — ${BUSINESS_DEFAULTS.businessName}`
    ).slice(0, 160);
    const rawDesc =
      values.shortDesc?.trim() ||
      values.longDesc?.trim() ||
      `${cleanName} disponible al detal y al por mayor en ${BUSINESS_DEFAULTS.businessName}, Bucaramanga.`;
    const autoSeoDescription = rawDesc.slice(0, 320);

    await onSave({
      ...values,
      slug: values.slug?.trim() || slugify(values.name),
      seoTitle: autoSeoTitle,
      seoDescription: autoSeoDescription,
      specs,
      features,
    });
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-lg border border-stone-300 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="prod-name">Nombre del producto *</Label>
          <Input id="prod-name" {...form.register("name")} />
          {form.formState.errors.name && (
            <p className="text-xs text-danger">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>Categoría *</Label>
          <Select
            value={form.watch("categoryId")}
            onValueChange={(v) =>
              form.setValue("categoryId", v, { shouldValidate: true, shouldDirty: true })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona categoría" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
          <Checkbox
            checked={Boolean(form.watch("isActive"))}
            onCheckedChange={(v) =>
              form.setValue("isActive", Boolean(v), { shouldDirty: true })
            }
          />
          <span>Activo en catálogo</span>
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
          <Checkbox
            checked={Boolean(form.watch("isFeatured"))}
            onCheckedChange={(v) =>
              form.setValue("isFeatured", Boolean(v), { shouldDirty: true })
            }
          />
          <span>Destacado en inicio</span>
        </label>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="prod-short">Descripción corta</Label>
        <Input id="prod-short" {...form.register("shortDesc")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="prod-long">Descripción detallada</Label>
        <Textarea id="prod-long" rows={4} {...form.register("longDesc")} />
      </div>

      {/* Ficha técnica */}
      <div className="space-y-3 border-t border-stone-200 pt-4">
        <div className="flex items-center justify-between">
          <Label>Ficha técnica (clave / valor)</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSpecsList((prev) => [...prev, { key: "", value: "" }])}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Agregar fila</span>
          </Button>
        </div>
        <datalist id="common-spec-keys">
          {COMMON_SPEC_KEYS.map((k) => (
            <option key={k} value={k} />
          ))}
        </datalist>
        <div className="space-y-2">
          {specsList.map((row, idx) => (
            <div key={idx} className="grid grid-cols-[1fr_1fr_auto] gap-2">
              <Input
                list="common-spec-keys"
                placeholder="Ej. Espesor"
                value={row.key}
                onChange={(e) =>
                  setSpecsList((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, key: e.target.value } : item,
                    ),
                  )
                }
              />
              <Input
                placeholder="Ej. 8 mm"
                value={row.value}
                onChange={(e) =>
                  setSpecsList((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, value: e.target.value } : item,
                    ),
                  )
                }
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Eliminar fila"
                onClick={() =>
                  setSpecsList((prev) => prev.filter((_, i) => i !== idx))
                }
              >
                <Trash2 className="h-4 w-4 text-danger" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="prod-features">Características (una por línea)</Label>
        <Textarea
          id="prod-features"
          rows={3}
          placeholder="100% impermeable&#10;Fácil limpieza"
          value={featuresText}
          onChange={(e) => setFeaturesText(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
        <span className="text-xs text-stone-600">
          {form.formState.isDirty
            ? "Tienes cambios sin guardar."
            : "Todos los campos sincronizados."}
        </span>
        <Button type="submit" size="lg" disabled={isSaving}>
          {isSaving ? "Guardando..." : initial ? "Guardar cambios" : "Crear producto"}
        </Button>
      </div>
    </form>
  );
}
