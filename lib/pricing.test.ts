import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  createDefaultSelection,
  getSelectionBreakdown,
  getSelectionSubtotalExGst,
  toggleSelectionIncluded,
  updateSelectionQuantity,
} from "@/lib/pricing";
import type { FurnitureItem } from "@/types";

const items: FurnitureItem[] = [
  {
    id: "a",
    name: "Bed",
    material: "Oak",
    quantity: 1,
    unitPriceExGst: 100_000,
  },
  {
    id: "b",
    name: "Desk",
    material: "Oak",
    quantity: 2,
    unitPriceExGst: 25_000,
  },
];

describe("pricing selection", () => {
  it("defaults to all included at catalog qty", () => {
    const sel = createDefaultSelection(items);
    assert.equal(sel.length, 2);
    assert.equal(getSelectionSubtotalExGst(items, sel), 150_000);
  });

  it("applies finish multiplier", () => {
    const sel = createDefaultSelection(items);
    const sub = getSelectionSubtotalExGst(items, sel, {
      id: "f",
      name: "Premium",
      type: "wood",
      hex: "#000001",
      priceMultiplier: 1.35,
    });
    assert.equal(sub, Math.round(150_000 * 1.35));
  });

  it("excludes toggled-off items", () => {
    let sel = createDefaultSelection(items);
    sel = toggleSelectionIncluded(sel, "b");
    assert.equal(getSelectionSubtotalExGst(items, sel), 100_000);
  });

  it("respects quantity changes", () => {
    let sel = createDefaultSelection(items);
    sel = updateSelectionQuantity(sel, "b", 4);
    assert.equal(getSelectionSubtotalExGst(items, sel), 200_000);
  });

  it("computes GST 18% breakdown", () => {
    const sel = createDefaultSelection(items);
    const b = getSelectionBreakdown(items, sel);
    assert.equal(b.exGst, 150_000);
    assert.equal(b.gst, 27_000);
    assert.equal(b.total, 177_000);
  });
});
