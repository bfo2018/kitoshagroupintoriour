"use client";

import { CATEGORY_JOURNEY, type CityTier } from "@/data/journey";
import {
  estimateDelivery,
  furnitureToDeliveryItems,
} from "@/lib/delivery";
import type { FurnitureSelection } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design } from "@/types";

type DeliveryEstimateCardProps = {
  design: Design;
  selection: FurnitureSelection[];
  cityTier: CityTier;
  onCityTierChange: (tier: CityTier) => void;
  className?: string;
};

const TIERS: { id: CityTier; label: string }[] = [
  { id: "metro", label: "Metro" },
  { id: "tier2", label: "Tier 2" },
  { id: "other", label: "Other" },
];

export function DeliveryEstimateCard({
  design,
  selection,
  cityTier,
  onCityTierChange,
  className,
}: DeliveryEstimateCardProps) {
  const items = furnitureToDeliveryItems(design.furniture, selection);
  const estimate = estimateDelivery(
    items,
    design.categorySlug,
    cityTier,
  );
  const payment = CATEGORY_JOURNEY[design.categorySlug].paymentTerms;
  const stepDays = (id: string) =>
    estimate.steps.find((s) => s.id === id)?.days ?? { min: 0, max: 0 };

  const afterAdvance = {
    min:
      estimate.productionDays.min +
      stepDays("qc").min +
      stepDays("dispatch").min +
      stepDays("delivery").min +
      stepDays("install").min,
    max:
      estimate.productionDays.max +
      stepDays("qc").max +
      stepDays("dispatch").max +
      stepDays("delivery").max +
      stepDays("install").max,
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4",
        className,
      )}
    >
      <p className="text-xs uppercase tracking-[0.16em] text-muted">
        Delivery estimate
      </p>
      <p className="mt-2 font-display text-xl text-text md:text-2xl">
        Delivery in {afterAdvance.min}–{afterAdvance.max} working days after
        advance
      </p>
      <p className="mt-1 text-sm text-muted">
        Around {estimate.earliestLabel} – {estimate.latestLabel}
      </p>

      <div className="mt-4">
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
          City tier
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => onCityTierChange(tier.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition-colors duration-150",
                cityTier === tier.id
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-bg text-text hover:border-accent",
              )}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-4 space-y-1.5 text-sm">
        {[
          ["Production", estimate.productionDays],
          ["Quality check", estimate.steps.find((s) => s.id === "qc")!.days],
          ["Transit", estimate.steps.find((s) => s.id === "dispatch")!.days],
          [
            "Installation",
            estimate.steps.find((s) => s.id === "install")!.days,
          ],
        ].map(([label, days]) => (
          <div key={String(label)} className="flex justify-between gap-3">
            <dt className="text-muted">{label as string}</dt>
            <dd className="text-text">
              {(days as { min: number; max: number }).min}–
              {(days as { min: number; max: number }).max} days
            </dd>
          </div>
        ))}
      </dl>

      {estimate.slowestItem && (
        <p className="mt-3 rounded-lg bg-raised px-3 py-2 text-xs text-text">
          <span className="font-medium">{estimate.slowestItem.name}</span> sets
          the timeline ({estimate.slowestItem.days.min}–
          {estimate.slowestItem.days.max} days production).
        </p>
      )}

      <div className="mt-4 border-t border-border pt-4">
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
          Payment terms
        </p>
        <p className="mt-1 text-[10px] text-muted">
          PLACEHOLDER: replace with client-confirmed values
        </p>
        <table className="mt-2 w-full text-left text-xs">
          <tbody>
            {payment.map((row) => (
              <tr key={row.label} className="border-b border-border/60">
                <td className="py-1.5 text-text">{row.label}</td>
                <td className="py-1.5 text-muted">{row.percent}%</td>
                <td className="py-1.5 text-muted">{row.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted">{estimate.note}</p>
    </div>
  );
}
