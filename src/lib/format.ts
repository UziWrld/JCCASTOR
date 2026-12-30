import type { CustomerType, SaleUnit, StockStatus } from "@/types/domain";

const copFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export function formatCOP(value: number | null | undefined): string {
  if (value == null) return "Precio a consultar";
  return copFormatter.format(value);
}

export const UNIT_LABELS: Record<SaleUnit, string> = {
  unit: "und",
  box: "caja(s)",
  m2: "m²",
  ml: "ml",
  pack: "paquete(s)",
};

export const UNIT_OPTIONS: { value: SaleUnit; label: string }[] = [
  { value: "unit", label: "Unidad" },
  { value: "box", label: "Caja" },
  { value: "m2", label: "m²" },
  { value: "ml", label: "Metro lineal" },
  { value: "pack", label: "Paquete" },
];

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  available: "Disponible",
  on_request: "Bajo pedido",
  low: "Últimas unidades",
  out_of_stock: "Agotado",
};

export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  hogar: "Hogar",
  maestro: "Maestro / Instalador",
  constructora: "Constructora / Arq.",
};
