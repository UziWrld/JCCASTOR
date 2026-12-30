import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Copy, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/features/admin/ConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";
import {
  formatCOP,
  STOCK_STATUS_LABELS,
  UNIT_LABELS,
  UNIT_OPTIONS,
} from "@/lib/format";
import type { SaleUnit, StockStatus, Variant } from "@/types/domain";

interface VariantTableProps {
  productId: string;
  variants: Variant[];
  onRefresh: () => void;
}

const EMPTY_DRAFT = {
  sku: "",
  finish: "",
  color: "",
  colorHex: "",
  format: "",
  lengthMm: "",
  widthMm: "",
  thicknessMm: "",
  saleUnit: "unit" as SaleUnit,
  coverageM2PerUnit: "",
  unitsPerBox: "",
  priceRetail: "",
  priceWholesale: "",
  wholesaleMinQty: "",
  stockStatus: "available" as StockStatus,
  stockQty: "",
  isActive: true,
};

function mergeUniqueStrings(lists: Array<Array<string | null | undefined>>): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of lists) {
    for (const item of list) {
      const clean = item?.trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    }
  }
  return out;
}

function variantToDraft(v: Variant, clearIdentity = false) {
  return {
    sku: clearIdentity ? "" : v.sku,
    finish: v.finish ?? "",
    color: clearIdentity ? "" : (v.color ?? ""),
    colorHex: v.colorHex ?? "",
    format: v.format ?? "",
    lengthMm: v.lengthMm != null ? String(v.lengthMm) : "",
    widthMm: v.widthMm != null ? String(v.widthMm) : "",
    thicknessMm: v.thicknessMm != null ? String(v.thicknessMm) : "",
    saleUnit: v.saleUnit,
    coverageM2PerUnit:
      v.coverageM2PerUnit != null ? String(v.coverageM2PerUnit) : "",
    unitsPerBox: v.unitsPerBox != null ? String(v.unitsPerBox) : "",
    priceRetail: v.priceRetail != null ? String(v.priceRetail) : "",
    priceWholesale: v.priceWholesale != null ? String(v.priceWholesale) : "",
    wholesaleMinQty:
      v.wholesaleMinQty != null ? String(v.wholesaleMinQty) : "",
    stockStatus: v.stockStatus,
    stockQty: clearIdentity ? "" : v.stockQty != null ? String(v.stockQty) : "",
    isActive: v.isActive,
  };
}

export function VariantTable({
  productId,
  variants,
  onRefresh,
}: VariantTableProps) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>();
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Variant | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Reutiliza acabados, colores y formatos ya creados en el catálogo
  const facetsQuery = useQuery({
    queryKey: ["catalog", "facets", "all"],
    queryFn: () => api.getFacets(),
    staleTime: 5 * 60_000,
  });

  const existingOptions = useMemo(() => {
    const f = facetsQuery.data;
    return {
      finishes: mergeUniqueStrings([
        variants.map((v) => v.finish),
        f?.finishes ?? [],
      ]),
      colors: mergeUniqueStrings([
        variants.map((v) => v.color),
        f?.colors ?? [],
      ]),
      formats: mergeUniqueStrings([
        variants.map((v) => v.format),
        f?.formats ?? [],
      ]),
    };
  }, [variants, facetsQuery.data]);

  const openNew = () => {
    setEditingId(undefined);
    const template = variants[0];
    setDraft(template ? variantToDraft(template, true) : EMPTY_DRAFT);
    setOpen(true);
  };

  const openDuplicate = (v: Variant) => {
    setEditingId(undefined);
    setDraft({
      ...variantToDraft(v, false),
      sku: `${v.sku}-2`,
    });
    setOpen(true);
  };

  const openEdit = (v: Variant) => {
    setEditingId(v.id);
    setDraft(variantToDraft(v, false));
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.adminSaveVariant({
        id: editingId,
        productId,
        sku: draft.sku.trim(),
        finish: draft.finish.trim() || null,
        color: draft.color.trim() || null,
        colorHex: /^#[0-9A-Fa-f]{6}$/.test(draft.colorHex)
          ? draft.colorHex
          : null,
        format: draft.format.trim() || null,
        lengthMm: draft.lengthMm ? Math.round(Number(draft.lengthMm)) : null,
        widthMm: draft.widthMm ? Math.round(Number(draft.widthMm)) : null,
        thicknessMm: draft.thicknessMm ? Number(draft.thicknessMm) : null,
        saleUnit: draft.saleUnit,
        coverageM2PerUnit: draft.coverageM2PerUnit
          ? Number(draft.coverageM2PerUnit)
          : null,
        unitsPerBox: draft.unitsPerBox
          ? Math.round(Number(draft.unitsPerBox))
          : null,
        priceRetail:
          draft.priceRetail !== ""
            ? Math.round(Number(draft.priceRetail))
            : null,
        priceWholesale:
          draft.priceWholesale !== ""
            ? Math.round(Number(draft.priceWholesale))
            : null,
        wholesaleMinQty: draft.wholesaleMinQty
          ? Math.round(Number(draft.wholesaleMinQty))
          : null,
        stockStatus: draft.stockStatus,
        stockQty:
          draft.stockQty !== "" ? Math.round(Number(draft.stockQty)) : null,
        isActive: draft.isActive,
      });
      toast.success("Variante guardada");
      setOpen(false);
      onRefresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al guardar variante",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.adminDeleteVariant(deleteTarget.id);
      toast.success("Variante eliminada");
      setDeleteTarget(null);
      onRefresh();
    } catch {
      toast.error("No se pudo eliminar la variante");
    } finally {
      setDeleting(false);
    }
  };

  const validHex = /^#[0-9A-Fa-f]{6}$/.test(draft.colorHex)
    ? draft.colorHex
    : "#E86A17";

  return (
    <div className="rounded-lg border border-stone-300 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-5 py-4">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
            Variantes y precios ({variants.length})
          </h2>
          <p className="text-xs text-stone-600">
            Puedes duplicar una variante existente o reutilizar acabados, colores y formatos ya creados.
          </p>
        </div>
        <Button type="button" size="sm" onClick={openNew}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Nueva variante</span>
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Acabado / Color</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead>Detal</TableHead>
              <TableHead>Mayor</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-stone-600 py-8">
                  Aún no hay variantes. Agrega al menos una con SKU y precios referenciales.
                </TableCell>
              </TableRow>
            ) : (
              variants.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-mono text-xs whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span>{v.sku}</span>
                      {!v.isActive && <Badge variant="outline">Oculta</Badge>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {v.colorHex && (
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-stone-400"
                          style={{ backgroundColor: v.colorHex }}
                        />
                      )}
                      <span>
                        {[v.finish, v.color, v.format].filter(Boolean).join(" · ") ||
                          "—"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {UNIT_LABELS[v.saleUnit]}
                  </TableCell>
                  <TableCell className="tabular-nums whitespace-nowrap">
                    {formatCOP(v.priceRetail)}
                  </TableCell>
                  <TableCell className="tabular-nums whitespace-nowrap">
                    {formatCOP(v.priceWholesale)}
                    {v.wholesaleMinQty ? ` (mín ${v.wholesaleMinQty})` : ""}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <span className="text-sm">
                      {STOCK_STATUS_LABELS[v.stockStatus]}
                    </span>
                    {v.stockQty != null && (
                      <span className="ml-1.5 font-mono text-xs text-stone-600">
                        ({v.stockQty})
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openDuplicate(v)}
                      aria-label={`Duplicar variante ${v.sku}`}
                      title="Duplicar variante"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(v)}
                      aria-label={`Editar variante ${v.sku}`}
                      title="Editar variante"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(v)}
                      aria-label={`Eliminar variante ${v.sku}`}
                      title="Eliminar variante"
                    >
                      <Trash2 className="h-4 w-4 text-danger" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar variante" : "Nueva variante"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Actualiza los precios o características de esta variante."
                : variants.length > 0
                  ? "Pre-llenamos formato y unidad desde este producto. Elige valores existentes o escribe uno nuevo."
                  : "Define el SKU, presentación y precios referenciales."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="var-sku">Referencia / SKU *</Label>
                <Input
                  id="var-sku"
                  required
                  placeholder="Ej. UV-15"
                  value={draft.sku}
                  onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Unidad de venta</Label>
                <Select
                  value={draft.saleUnit}
                  onValueChange={(v) =>
                    setDraft({ ...draft, saleUnit: v as SaleUnit })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIT_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="var-finish">Acabado</Label>
                <Input
                  id="var-finish"
                  list="catalog-finishes-list"
                  placeholder="Elige uno existente o escribe..."
                  value={draft.finish}
                  onChange={(e) =>
                    setDraft({ ...draft, finish: e.target.value })
                  }
                />
                <datalist id="catalog-finishes-list">
                  {existingOptions.finishes.map((opt) => (
                    <option key={opt} value={opt} />
                  ))}
                </datalist>
              </div>

              <div className="space-y-1">
                <Label htmlFor="var-color">Color</Label>
                <Input
                  id="var-color"
                  list="catalog-colors-list"
                  placeholder="Elige uno existente o escribe..."
                  value={draft.color}
                  onChange={(e) =>
                    setDraft({ ...draft, color: e.target.value })
                  }
                />
                <datalist id="catalog-colors-list">
                  {existingOptions.colors.map((opt) => (
                    <option key={opt} value={opt} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="var-format">Formato / Medida</Label>
              <Input
                id="var-format"
                list="catalog-formats-list"
                placeholder="Ej. Lámina 1,22 × 2,44 m"
                value={draft.format}
                onChange={(e) =>
                  setDraft({ ...draft, format: e.target.value })
                }
              />
              <datalist id="catalog-formats-list">
                {existingOptions.formats.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>
              {existingOptions.formats.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {existingOptions.formats.slice(0, 5).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setDraft({ ...draft, format: fmt })}
                      className="rounded border border-stone-300 bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-carbon-950 hover:border-brand-500 cursor-pointer"
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <Label htmlFor="var-retail">Precio detal COP</Label>
                <Input
                  id="var-retail"
                  type="number"
                  min={0}
                  placeholder="Vacío = consultar"
                  value={draft.priceRetail}
                  onChange={(e) =>
                    setDraft({ ...draft, priceRetail: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="var-wholesale">Precio mayor COP</Label>
                <Input
                  id="var-wholesale"
                  type="number"
                  min={0}
                  value={draft.priceWholesale}
                  onChange={(e) =>
                    setDraft({ ...draft, priceWholesale: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="var-min">Mínimo mayor</Label>
                <Input
                  id="var-min"
                  type="number"
                  min={1}
                  placeholder="Ej. 10"
                  value={draft.wholesaleMinQty}
                  onChange={(e) =>
                    setDraft({ ...draft, wholesaleMinQty: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 items-end">
              <div className="space-y-1">
                <Label>Disponibilidad</Label>
                <Select
                  value={draft.stockStatus}
                  onValueChange={(v) =>
                    setDraft({ ...draft, stockStatus: v as StockStatus })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Disponible</SelectItem>
                    <SelectItem value="low">Últimas unidades</SelectItem>
                    <SelectItem value="on_request">Bajo pedido</SelectItem>
                    <SelectItem value="out_of_stock">Agotado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
                <Checkbox
                  checked={draft.isActive}
                  onCheckedChange={(v) =>
                    setDraft({ ...draft, isActive: Boolean(v) })
                  }
                />
                <span>Visible en la tienda</span>
              </label>
            </div>

            {/* Opciones técnicas plegables para no saturar el formulario */}
            <details className="group rounded-md border border-stone-200 bg-stone-100/70">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-3.5 text-sm font-medium text-carbon-950 select-none">
                <span>Opciones técnicas (m², medidas en mm, color visual y stock)</span>
                <ChevronDown
                  className="h-4 w-4 text-stone-600 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="space-y-3 border-t border-stone-200 bg-white p-3.5 rounded-b-md">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1">
                    <Label htmlFor="var-cov">Cobertura m² / und</Label>
                    <Input
                      id="var-cov"
                      type="number"
                      step="0.001"
                      value={draft.coverageM2PerUnit}
                      onChange={(e) =>
                        setDraft({ ...draft, coverageM2PerUnit: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="var-upb">Unds por caja</Label>
                    <Input
                      id="var-upb"
                      type="number"
                      min={1}
                      value={draft.unitsPerBox}
                      onChange={(e) =>
                        setDraft({ ...draft, unitsPerBox: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="var-qty">Stock exacto</Label>
                    <Input
                      id="var-qty"
                      type="number"
                      min={0}
                      value={draft.stockQty}
                      onChange={(e) =>
                        setDraft({ ...draft, stockQty: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1">
                    <Label htmlFor="var-len">Largo (mm)</Label>
                    <Input
                      id="var-len"
                      type="number"
                      min={1}
                      value={draft.lengthMm}
                      onChange={(e) =>
                        setDraft({ ...draft, lengthMm: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="var-wid">Ancho (mm)</Label>
                    <Input
                      id="var-wid"
                      type="number"
                      min={1}
                      value={draft.widthMm}
                      onChange={(e) =>
                        setDraft({ ...draft, widthMm: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="var-thk">Espesor (mm)</Label>
                    <Input
                      id="var-thk"
                      type="number"
                      step="0.1"
                      min={0.1}
                      value={draft.thicknessMm}
                      onChange={(e) =>
                        setDraft({ ...draft, thicknessMm: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1 max-w-xs">
                  <Label htmlFor="var-hex">Muestra de color (Hex)</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Selector visual de color"
                      value={validHex}
                      onChange={(e) =>
                        setDraft({ ...draft, colorHex: e.target.value })
                      }
                      className="h-11 w-11 shrink-0 cursor-pointer rounded border border-stone-300 bg-transparent p-1"
                    />
                    <Input
                      id="var-hex"
                      placeholder="#E86A17"
                      value={draft.colorHex}
                      onChange={(e) =>
                        setDraft({ ...draft, colorHex: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </details>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Guardando..." : "Guardar variante"}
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
        title="Eliminar variante"
        description={`¿Seguro que deseas eliminar la variante "${deleteTarget?.sku ?? ""}"?`}
        confirmLabel="Eliminar"
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
