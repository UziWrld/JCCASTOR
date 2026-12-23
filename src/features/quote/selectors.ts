import { needsMoreForWholesale } from "@/lib/quote/calc";
import type { Modality, QuoteLine } from "@/types/domain";

export function selectTotalItems(lines: QuoteLine[]): number {
  return lines.length;
}

export function selectTotalUnits(lines: QuoteLine[]): number {
  return Math.round(lines.reduce((sum, l) => sum + l.qty, 0) * 100) / 100;
}

export function selectEstimatedTotal(lines: QuoteLine[]): number | null {
  if (lines.length === 0) return null;
  if (lines.some((l) => l.unitPrice == null)) return null;
  return lines.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.qty, 0);
}

/**
 * Subtotal acumulado de las líneas que sí tienen precio referencial.
 * Permite mostrar "$X + N ítems por confirmar" en vez de ocultar todo el presupuesto.
 */
export function selectPricedSubtotal(lines: QuoteLine[]): number | null {
  const priced = lines.filter((l) => l.unitPrice != null);
  if (priced.length === 0) return null;
  return priced.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.qty, 0);
}

export function selectUnpricedCount(lines: QuoteLine[]): number {
  return lines.filter((l) => l.unitPrice == null).length;
}

export function selectHasUnpricedLines(lines: QuoteLine[]): boolean {
  return lines.some((l) => l.unitPrice == null);
}

export function selectWholesaleWarning(
  line: QuoteLine,
  modality: Modality,
): number | null {
  return needsMoreForWholesale(
    {
      priceWholesale: line.priceWholesale ?? null,
      wholesaleMinQty: line.wholesaleMinQty ?? null,
    },
    modality,
    line.qty,
  );
}
