import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";
import { formatCOP, STOCK_STATUS_LABELS, UNIT_LABELS, UNIT_OPTIONS } from "@/lib/format";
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
  colorHex: "#E86A17",
  format: "",
  saleUnit: "unit" as SaleUnit,
  coverageM2PerUnit: "",
  priceRetail: "",
  priceWholesale: "",
  wholesaleMinQty: "",
  stockStatus: "available" as StockStatus,
};

export function VariantTable({
  productId,
  variants,
  onRefresh,
}: VariantTableProps) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>();
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditingId(undefined);
    setDraft(EMPTY_DRAFT);
    setOpen(true);
  };

  const openEdit = (v: Variant) => {
    setEditingId(v.id);
    setDraft({
      sku: v.sku,
      finish: v.finish ?? "",
      color: v.color ?? "",
      colorHex: v.colorHex ?? "",
      format: v.format ?? "",
      saleUnit: v.saleUnit,
      coverageM2PerUnit: v.coverageM2PerUnit != null ? String(v.coverageM2PerUnit) : "",
      priceRetail: v.priceRetail != null ? String(v.priceRetail) : "",
      priceWholesale: v.priceWholesale != null ? String(v.priceWholesale) : "",
      wholesaleMinQty: v.wholesaleMinQty != null ? String(v.wholesaleMinQty) : "",
      stockStatus: v.stockStatus,
    });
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
        colorHex: /^#[0-9A-Fa-f]{6}$/.test(draft.colorHex) ? draft.colorHex : null,
        format: draft.format.trim() || null,
        saleUnit: draft.saleUnit,
        coverageM2PerUnit: draft.coverageM2PerUnit
          ? Number(draft.coverageM2PerUnit)
          : null,
        priceRetail: draft.priceRetail !== "" ? Math.round(Number(draft.priceRetail)) : null,
        priceWholesale:
          draft.priceWholesale !== "" ? Math.round(Number(draft.priceWholesale)) : null,
        wholesaleMinQty: draft.wholesaleMinQty ? Math.round(Number(draft.wholesaleMinQty)) : null,
        stockStatus: draft.stockStatus,
        isActive: true,
      });
      toast.success("Variante guardada");
      setOpen(false);
      onRefresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar variante");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.adminDeleteVariant(id);
      toast.success("Variante eliminada");
      onRefresh();
    } catch {
      toast.error("No se pudo eliminar la variante");
    }
  };

  return (
    <div className="rounded-lg border border-stone-300 bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-stone-200 px-5 py-4">
        <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
          Variantes y precios ({variants.length})
        </h2>
        <Button type="button" size="sm" onClick={openNew}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Nueva variante</span>
        </Button>
      </div>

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
              <TableCell colSpan={7} className="text-center text-stone-500 py-8">
                Aún no hay variantes. Agrega al menos una con SKU y precios referenciales.
              </TableCell>
            </TableRow>
          ) : (
            variants.map((v) => (
              <TableRow key={v.id}>
                <TableCell className="font-mono text-xs">{v.sku}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {v.colorHex && (
                      <span
                        className="h-4 w-4 rounded-full border border-stone-400"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    )}
                    <span>{[v.finish, v.color, v.format].filter(Boolean).join(" · ")}</span>
                  </div>
                </TableCell>
                <TableCell>{UNIT_LABELS[v.saleUnit]}</TableCell>
                <TableCell className="tabular-nums">{formatCOP(v.priceRetail)}</TableCell>
                <TableCell className="tabular-nums">
                  {formatCOP(v.priceWholesale)}
                  {v.wholesaleMinQty ? ` (mín ${v.wholesaleMinQty})` : ""}
                </TableCell>
                <TableCell>{STOCK_STATUS_LABELS[v.stockStatus]}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(v)} aria-label="Editar">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => void handleDelete(v.id)}
                    aria-label="Eliminar"
                  >
                    <Trash2 className="h-4 w-4 text-danger" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar variante" : "Nueva variante"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>SKU *</Label>
                <Input
                  required
                  value={draft.sku}
                  onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Unidad de venta</Label>
                <Select
                  value={draft.saleUnit}
                  onValueChange={(v) => setDraft({ ...draft, saleUnit: v as SaleUnit })}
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

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <Label>Acabado</Label>
                <Input
                  value={draft.finish}
                  onChange={(e) => setDraft({ ...draft, finish: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Color</Label>
                <Input
                  value={draft.color}
                  onChange={(e) => setDraft({ ...draft, color: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Hex (#RRGGBB)</Label>
                <Input
                  value={draft.colorHex}
                  onChange={(e) => setDraft({ ...draft, colorHex: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Formato</Label>
                <Input
                  placeholder="Panel 25 cm × 6 m"
                  value={draft.format}
                  onChange={(e) => setDraft({ ...draft, format: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Cobertura m² / unidad</Label>
                <Input
                  type="number"
                  step="0.001"
                  value={draft.coverageM2PerUnit}
                  onChange={(e) =>
                    setDraft({ ...draft, coverageM2PerUnit: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <Label>Precio detal COP</Label>
                <Input
                  type="number"
                  min={0}
                  placeholder="Vacío = consultar"
                  value={draft.priceRetail}
                  onChange={(e) => setDraft({ ...draft, priceRetail: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Precio mayor COP</Label>
                <Input
                  type="number"
                  min={0}
                  value={draft.priceWholesale}
                  onChange={(e) =>
                    setDraft({ ...draft, priceWholesale: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label>Mínimo mayor</Label>
                <Input
                  type="number"
                  min={1}
                  value={draft.wholesaleMinQty}
                  onChange={(e) =>
                    setDraft({ ...draft, wholesaleMinQty: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Estado de stock</Label>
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

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Guardando..." : "Guardar variante"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
