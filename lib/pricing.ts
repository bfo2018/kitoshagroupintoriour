import { getPriceBreakdown } from "@/lib/format";
import type { Design, FinishOption, FurnitureItem } from "@/types";

/** Sum furniture line items (ex-GST). */
export function getFurnitureSubtotal(furniture: FurnitureItem[]): number {
  return furniture.reduce(
    (sum, item) => sum + item.unitPriceExGst * item.quantity,
    0,
  );
}

/** Live package price for a selected finish. */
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
