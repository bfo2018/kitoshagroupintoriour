import { getPriceBreakdown, type PriceBreakdown } from "@/lib/format";
import type { Design, FinishOption, FurnitureItem } from "@/types";

export type FurnitureSelection = {
  id: string;
  included: boolean;
  quantity: number;
};

/** Sum furniture line items (ex-GST). */
export function getFurnitureSubtotal(furniture: FurnitureItem[]): number {
  return furniture.reduce(
    (sum, item) => sum + item.unitPriceExGst * item.quantity,
    0,
  );
}

/** Live package price for a selected finish (full package, no exclusions). */
export function getLivePackagePrice(
  design: Design,
  finish?: FinishOption | null,
): number {
  const base =
    design.basePrice ||
    design.prices[0]?.amountExGst ||
    getFurnitureSubtotal(design.furniture);
  const multiplier = finish?.priceMultiplier ?? 1;
  return Math.round(base * multiplier);
}

export function getLivePriceBreakdown(
  design: Design,
  finish?: FinishOption | null,
) {
  return getPriceBreakdown(getLivePackagePrice(design, finish));
}

export function getStartingPrice(design: Design): number {
  return (
    design.basePrice ||
    design.prices[0]?.amountExGst ||
    getFurnitureSubtotal(design.furniture)
  );
}

/** Default selection: every item included at its catalog quantity. */
export function createDefaultSelection(
  furniture: FurnitureItem[],
): FurnitureSelection[] {
  return furniture.map((item) => ({
    id: item.id,
    included: true,
    quantity: item.quantity,
  }));
}

/** Ex-GST subtotal for the current include/qty selection × finish multiplier. */
export function getSelectionSubtotalExGst(
  furniture: FurnitureItem[],
  selection: FurnitureSelection[],
  finish?: FinishOption | null,
): number {
  const multiplier = finish?.priceMultiplier ?? 1;
  const byId = new Map(selection.map((s) => [s.id, s]));
  let sum = 0;
  for (const item of furniture) {
    const sel = byId.get(item.id);
    if (!sel?.included) continue;
    const qty = Math.max(0, sel.quantity);
    sum += item.unitPriceExGst * qty;
  }
  return Math.round(sum * multiplier);
}

export function getSelectionBreakdown(
  furniture: FurnitureItem[],
  selection: FurnitureSelection[],
  finish?: FinishOption | null,
): PriceBreakdown {
  return getPriceBreakdown(
    getSelectionSubtotalExGst(furniture, selection, finish),
  );
}

export function updateSelectionQuantity(
  selection: FurnitureSelection[],
  id: string,
  quantity: number,
): FurnitureSelection[] {
  return selection.map((s) =>
    s.id === id ? { ...s, quantity: Math.max(0, Math.round(quantity)) } : s,
  );
}

export function toggleSelectionIncluded(
  selection: FurnitureSelection[],
  id: string,
): FurnitureSelection[] {
  return selection.map((s) =>
    s.id === id ? { ...s, included: !s.included } : s,
  );
}

/** Format W×D×H for display. */
export function formatDimensions(item: FurnitureItem): string | null {
  if (item.dimensions) {
    const { w, d, h } = item.dimensions;
    return `${w}×${d}×${h} cm`;
  }
  if (item.specs && /\d/.test(item.specs)) return item.specs;
  return null;
}
