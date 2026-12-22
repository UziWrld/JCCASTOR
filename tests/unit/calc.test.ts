import { describe, expect, it } from "vitest";
import {
  needsMoreForWholesale,
  pickUnitPrice,
  unitsForArea,
} from "@/lib/quote/calc";

describe("unitsForArea", () => {
  it("redondea hacia arriba con 10% de desperdicio por defecto", () => {
    const res = unitsForArea({
      areaM2: 10,
      wastePercent: 10,
      coveragePerUnit: 1.5,
    });
    expect(res.m2WithWaste).toBe(11);
    expect(res.units).toBe(8); // ceil(11 / 1.5) = ceil(7.33) = 8
  });

  it("maneja 0% de desperdicio y exactitud", () => {
    const res = unitsForArea({
      areaM2: 4.4,
      wastePercent: 0,
      coveragePerUnit: 2.2,
    });
    expect(res.m2WithWaste).toBe(4.4);
    expect(res.units).toBe(2);
  });

  it("limita el desperdicio máximo al 40%", () => {
    const res = unitsForArea({
      areaM2: 10,
      wastePercent: 80,
      coveragePerUnit: 1,
    });
    expect(res.m2WithWaste).toBe(14);
    expect(res.units).toBe(14);
  });

  it("retorna 0 si el área es 0", () => {
    expect(
      unitsForArea({ areaM2: 0, wastePercent: 10, coveragePerUnit: 1.5 }),
    ).toEqual({ m2WithWaste: 0, units: 0 });
  });
});

describe("pickUnitPrice", () => {
  const variant = {
    priceRetail: 38000,
    priceWholesale: 34500,
    wholesaleMinQty: 10,
  };

  it("usa precio detal cuando modalidad es detal", () => {
    expect(pickUnitPrice(variant, "detal", 20)).toBe(38000);
  });

  it("usa precio por mayor cuando cumple mínimo", () => {
    expect(pickUnitPrice(variant, "mayor", 10)).toBe(34500);
    expect(needsMoreForWholesale(variant, "mayor", 10)).toBeNull();
  });

  it("hace fallback a detal cuando no alcanza el mínimo por mayor", () => {
    expect(pickUnitPrice(variant, "mayor", 5)).toBe(38000);
    expect(needsMoreForWholesale(variant, "mayor", 5)).toBe(10);
  });

  it("retorna null si la variante no tiene precio (a consultar)", () => {
    expect(
      pickUnitPrice(
        { priceRetail: null, priceWholesale: null, wholesaleMinQty: null },
        "detal",
        1,
      ),
    ).toBeNull();
  });
});
