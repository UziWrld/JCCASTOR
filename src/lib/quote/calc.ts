export function unitsForArea(opts: {
  areaM2: number;
  wastePercent: number;
  coveragePerUnit: number;
}): { m2WithWaste: number; units: number } {
  const safeArea = Math.max(0, opts.areaM2);
  const safeWaste = Math.min(40, Math.max(0, opts.wastePercent));
  if (safeArea === 0 || opts.coveragePerUnit <= 0) {
    return { m2WithWaste: 0, units: 0 };
  }
  const m2WithWaste = safeArea * (1 + safeWaste / 100);
  const units = Math.ceil(m2WithWaste / opts.coveragePerUnit);
  return { m2WithWaste: Math.round(m2WithWaste * 100) / 100, units };
}

export function pickUnitPrice(
  v: {
    priceRetail: number | null;
    priceWholesale: number | null;
    wholesaleMinQty: number | null;
  },
  modality: "detal" | "mayor",
  qty: number,
): number | null {
  if (
    modality === "mayor" &&
    v.priceWholesale != null &&
    (v.wholesaleMinQty == null || qty >= v.wholesaleMinQty)
  ) {
    return v.priceWholesale;
  }
  return v.priceRetail;
}

export function needsMoreForWholesale(
  v: {
    priceWholesale: number | null;
    wholesaleMinQty: number | null;
  },
  modality: "detal" | "mayor",
  qty: number,
): number | null {
  if (
    modality === "mayor" &&
    v.priceWholesale != null &&
    v.wholesaleMinQty != null &&
    qty < v.wholesaleMinQty
  ) {
    return v.wholesaleMinQty;
  }
  return null;
}
