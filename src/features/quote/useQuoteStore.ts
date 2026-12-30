import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { pickUnitPrice } from "@/lib/quote/calc";
import type { CustomerInfo, Modality, QuoteLine } from "@/types/domain";

type QuoteState = {
  modality: Modality;
  lines: QuoteLine[];
  customer: Partial<CustomerInfo>;
  isOpen: boolean;
  openedAt: number | null;
  setModality: (m: Modality) => void;
  addLine: (l: Omit<QuoteLine, "lineId">) => void;
  updateQty: (lineId: string, qty: number) => void;
  updateLineWaste: (
    lineId: string,
    opts: { areaM2?: number; wastePercent?: number; qty: number },
  ) => void;
  removeLine: (lineId: string) => void;
  setCustomer: (c: Partial<CustomerInfo>) => void;
  forgetCustomer: () => void;
  setOpen: (v: boolean) => void;
  clear: () => void;
};

function recomputeLinePrice(line: QuoteLine, modality: Modality): QuoteLine {
  if (
    line.priceRetail === undefined &&
    line.priceWholesale === undefined
  ) {
    return line;
  }
  return {
    ...line,
    unitPrice: pickUnitPrice(
      {
        priceRetail: line.priceRetail ?? null,
        priceWholesale: line.priceWholesale ?? null,
        wholesaleMinQty: line.wholesaleMinQty ?? null,
      },
      modality,
      line.qty,
    ),
  };
}

export const useQuoteStore = create<QuoteState>()(
  persist(
    (set) => ({
      modality: "detal",
      lines: [],
      customer: { type: "hogar" },
      isOpen: false,
      openedAt: null,

      setModality: () =>
        set((state) => ({
          modality: "detal",
          lines: state.lines.map((l) => recomputeLinePrice(l, "detal")),
        })),

      addLine: (incoming) =>
        set((state) => {
          const existingIndex = state.lines.findIndex(
            (l) =>
              l.variantId === incoming.variantId &&
              l.variantLabel === incoming.variantLabel &&
              l.saleUnit === incoming.saleUnit &&
              !incoming.areaM2 &&
              !l.areaM2,
          );
          if (existingIndex >= 0) {
            const nextLines = state.lines.map((l, idx) => {
              if (idx !== existingIndex) return l;
              const nextQty = Math.round((l.qty + incoming.qty) * 100) / 100;
              return recomputeLinePrice({ ...l, qty: nextQty }, state.modality);
            });
            return { lines: nextLines };
          }
          const lineId = `${incoming.variantId}-${crypto.randomUUID().slice(0, 8)}`;
          const newLine: QuoteLine = recomputeLinePrice(
            { ...incoming, lineId },
            state.modality,
          );
          return { lines: [...state.lines, newLine] };
        }),

      updateQty: (lineId, qty) =>
        set((state) => {
          const safeQty = Math.max(1, Math.round(qty * 100) / 100);
          return {
            lines: state.lines.map((l) =>
              l.lineId === lineId
                ? recomputeLinePrice({ ...l, qty: safeQty }, state.modality)
                : l,
            ),
          };
        }),

      updateLineWaste: (lineId, opts) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.lineId === lineId
              ? recomputeLinePrice(
                  {
                    ...l,
                    areaM2: opts.areaM2,
                    wastePercent: opts.wastePercent,
                    qty: Math.max(1, opts.qty),
                  },
                  state.modality,
                )
              : l,
          ),
        })),

      removeLine: (lineId) =>
        set((state) => ({
          lines: state.lines.filter((l) => l.lineId !== lineId),
        })),

      setCustomer: (c) =>
        set((state) => ({
          customer: { ...state.customer, ...c },
        })),

      forgetCustomer: () =>
        set({
          customer: { type: "hogar" },
        }),

      setOpen: (v) =>
        set({
          isOpen: v,
          openedAt: v ? Date.now() : null,
        }),

      clear: () =>
        set({
          lines: [],
        }),
    }),
    {
      name: "jc-quote-v1",
      version: 2,
      migrate: (persisted) => {
        const state = (persisted as Partial<QuoteState>) ?? {};
        return {
          ...state,
          modality: "detal",
          lines: (state.lines ?? []).map((l) => recomputeLinePrice(l, "detal")),
        };
      },
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        modality: "detal" as const,
        lines: state.lines,
        customer: {
          name: state.customer.name,
          city: state.customer.city,
          type: state.customer.type ?? "hogar",
          needsInstallation: state.customer.needsInstallation ?? false,
          notes: state.customer.notes,
        },
      }),
    },
  ),
);
