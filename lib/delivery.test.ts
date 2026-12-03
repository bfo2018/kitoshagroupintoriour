import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { addWorkingDays, estimateDelivery, formatDateEnIN } from "@/lib/delivery";

describe("delivery engine", () => {
  it("skips Sundays when adding working days", () => {
    // Friday 5 Dec 2025
    const start = new Date(2025, 11, 5);
    const next = addWorkingDays(start, 2);
    // Sat + Mon (skip Sun) → Monday 8 Dec
    assert.equal(next.getDay(), 1);
    assert.equal(formatDateEnIN(next), "8 Dec 2025");
  });

  it("uses the slowest item for production days", () => {
    const estimate = estimateDelivery(
      [
        { id: "a", name: "Desk", quantity: 2, leadTimeDays: { min: 10, max: 14 } },
        {
          id: "b",
          name: "Wardrobe",
          quantity: 1,
          leadTimeDays: { min: 20, max: 30 },
        },
      ],
      "offices",
      "metro",
      new Date(2025, 11, 1),
    );
    assert.equal(estimate.productionDays.min, 20);
    assert.equal(estimate.productionDays.max, 30);
    assert.equal(estimate.slowestItem?.name, "Wardrobe");
    assert.equal(estimate.steps.length, 8);
    assert.match(estimate.note, /estimates/i);
  });

  it("tier2 transit is longer than metro", () => {
    const items = [
      { id: "a", name: "Bed", quantity: 1, leadTimeDays: { min: 14, max: 21 } },
    ];
    const metro = estimateDelivery(items, "hotel-rooms", "metro");
    const tier2 = estimateDelivery(items, "hotel-rooms", "tier2");
    assert.ok(tier2.totalDays.max >= metro.totalDays.max);
  });
});
