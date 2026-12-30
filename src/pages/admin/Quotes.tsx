import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, Eye, FileText, Search, X } from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { formatCOP, UNIT_LABELS } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CustomerType, QuoteRecord, QuoteStatus } from "@/types/domain";

const STATUS_OPTIONS: Array<{
  value: QuoteStatus;
  label: string;
  variant: "default" | "secondary" | "success" | "outline";
}> = [
  { value: "sent", label: "Nueva", variant: "default" },
  { value: "contacted", label: "Contactada", variant: "secondary" },
  { value: "closed", label: "Cerrada", variant: "success" },
  { value: "discarded", label: "Descartada", variant: "outline" },
];

const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  hogar: "Hogar",
  maestro: "Maestro / Instalador",
  constructora: "Constructora / Proyecto",
};

function formatQuoteDate(raw: string): string {
  const normalized = raw.includes("T") ? raw : `${raw.replace(" ", "T")}Z`;
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return raw;
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}

export default function AdminQuotes() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<QuoteStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<QuoteRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const quotesQuery = useQuery({
    queryKey: ["admin", "quotes"],
    queryFn: () => api.adminListQuotes(),
  });

  const quotes = useMemo(() => quotesQuery.data ?? [], [quotesQuery.data]);

  const counts = useMemo(() => {
    const map: Record<QuoteStatus | "all", number> = {
      all: quotes.length,
      sent: 0,
      contacted: 0,
      closed: 0,
      discarded: 0,
    };
    for (const q of quotes) {
      map[q.status] += 1;
    }
    return map;
  }, [quotes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return quotes.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${item.folio} ${item.customerName} ${item.customerCity} ${item.notes ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [quotes, statusFilter, search]);

  const handleStatusChange = async (id: string, nextStatus: QuoteStatus) => {
    setUpdatingId(id);
    try {
      const updated = await api.adminUpdateQuoteStatus(id, nextStatus);
      await queryClient.invalidateQueries({ queryKey: ["admin", "quotes"] });
      if (selected?.id === id) setSelected(updated);
      toast.success("Estado de cotización actualizado");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "No se pudo actualizar el estado",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCopySummary = async (quote: QuoteRecord) => {
    const lines = [
      `Folio: ${quote.folio}`,
      `Cliente: ${quote.customerName} (${CUSTOMER_TYPE_LABELS[quote.customerType]})`,
      `Ciudad: ${quote.customerCity}`,
      `Modalidad: ${quote.modality === "mayor" ? "Al por mayor" : "Al detal"}`,
      `Total estimado: ${formatCOP(quote.estTotal)}`,
      "",
      "Ítems:",
      ...quote.items.map(
        (it) =>
          `- [${it.sku}] ${it.productName} (${it.variantLabel}) × ${it.qty} ${UNIT_LABELS[it.saleUnit]}`,
      ),
      ...(quote.notes ? ["", `Notas: ${quote.notes}`] : []),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      toast.success("Resumen copiado al portapapeles");
    } catch {
      toast.error("No se pudo copiar al portapapeles");
    }
  };

  return (
    <AuthGuard>
      <Seo title="Cotizaciones Admin" noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Cotizaciones
            </h1>
            <p className="text-sm text-stone-600">
              Historial de listas enviadas a WhatsApp desde el sitio web para seguimiento comercial.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-xs px-3 py-1.5">
            {quotes.length} registradas
          </Badge>
        </div>

        {/* Filtros de estado + búsqueda */}
        <div className="rounded-lg border border-stone-300 bg-white p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "all", label: "Todas" },
                ...STATUS_OPTIONS.map((o) => ({
                  value: o.value,
                  label: o.label,
                })),
              ] as Array<{ value: QuoteStatus | "all"; label: string }>
            ).map((tab) => {
              const active = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "border-brand-500 bg-brand-500 text-carbon-950 font-semibold"
                      : "border-stone-300 bg-white text-carbon-950 hover:bg-stone-100",
                  )}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-xs opacity-80 tabular-nums">
                    ({counts[tab.value]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Buscar cotizaciones por folio, cliente o ciudad"
              placeholder="Buscar por folio, cliente o ciudad..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-9"
            />
            {search && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => setSearch("")}
                className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center text-stone-500 hover:text-carbon-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-stone-300 bg-white overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Folio / Fecha</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Modalidad</TableHead>
                <TableHead>Ítems</TableHead>
                <TableHead>Estimado</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Detalle</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quotesQuery.isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-stone-600">
                    Cargando cotizaciones...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10 text-stone-600">
                    <div className="inline-flex flex-col items-center gap-2">
                      <FileText className="h-6 w-6 text-stone-400" aria-hidden="true" />
                      <span>
                        {quotes.length === 0
                          ? "Aún no se han registrado cotizaciones."
                          : "No hay cotizaciones que coincidan con el filtro."}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((q) => (
                  <TableRow key={q.id}>
                    <TableCell className="whitespace-nowrap">
                      <div className="font-mono text-xs font-bold text-carbon-950">
                        {q.folio}
                      </div>
                      <div className="text-xs text-stone-600">
                        {formatQuoteDate(q.createdAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold text-carbon-950">
                        {q.customerName}
                      </div>
                      <div className="text-xs text-stone-600">
                        {q.customerCity} · {CUSTOMER_TYPE_LABELS[q.customerType]}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={q.modality === "mayor" ? "secondary" : "outline"}>
                        {q.modality === "mayor" ? "Mayor" : "Detal"}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm tabular-nums">
                      {q.items.length}
                    </TableCell>
                    <TableCell className="font-mono text-sm font-semibold tabular-nums whitespace-nowrap">
                      {formatCOP(q.estTotal)}
                    </TableCell>
                    <TableCell className="min-w-[160px]">
                      <Select
                        value={q.status}
                        disabled={updatingId === q.id}
                        onValueChange={(v) =>
                          void handleStatusChange(q.id, v as QuoteStatus)
                        }
                      >
                        <SelectTrigger aria-label={`Estado de cotización ${q.folio}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Ver detalle de ${q.folio}`}
                        onClick={() => setSelected(q)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Modal de detalle de cotización */}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-mono">
                  Cotización {selected.folio}
                </DialogTitle>
                <DialogDescription>
                  {formatQuoteDate(selected.createdAt)} ·{" "}
                  {selected.customerName} ({selected.customerCity}) ·{" "}
                  {CUSTOMER_TYPE_LABELS[selected.customerType]}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-stone-200 bg-stone-100/70 px-4 py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        selected.modality === "mayor" ? "secondary" : "outline"
                      }
                    >
                      {selected.modality === "mayor"
                        ? "Al por mayor"
                        : "Al detal"}
                    </Badge>
                    <span className="font-mono font-bold text-carbon-950 tabular-nums">
                      Estimado: {formatCOP(selected.estTotal)}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void handleCopySummary(selected)}
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar resumen</span>
                  </Button>
                </div>

                {selected.notes && (
                  <div className="rounded-md border border-stone-200 p-3 text-sm">
                    <div className="text-xs font-mono uppercase tracking-wider text-stone-600 mb-1">
                      Notas del cliente
                    </div>
                    <p className="text-carbon-950 whitespace-pre-wrap">
                      {selected.notes}
                    </p>
                  </div>
                )}

                <div className="rounded-md border border-stone-200 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>SKU</TableHead>
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead className="text-right">Unitario</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selected.items.map((item) => (
                        <TableRow key={item.lineId}>
                          <TableCell className="font-mono text-xs">
                            {item.sku}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium text-carbon-950">
                              {item.productName}
                            </div>
                            <div className="text-xs text-stone-600">
                              {item.variantLabel}
                              {item.areaM2
                                ? ` · ${item.areaM2} m² (+${item.wastePercent ?? 0}% desp.)`
                                : ""}
                            </div>
                          </TableCell>
                          <TableCell className="tabular-nums whitespace-nowrap">
                            {item.qty} {UNIT_LABELS[item.saleUnit]}
                          </TableCell>
                          <TableCell className="text-right font-mono tabular-nums whitespace-nowrap">
                            {formatCOP(item.unitPrice)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AuthGuard>
  );
}
