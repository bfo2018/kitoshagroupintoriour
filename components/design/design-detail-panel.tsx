"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { FinishSelector } from "@/components/design/finish-selector";
import { FurnitureList } from "@/components/design/furniture-list";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/constants";
import {
  type FurnitureSelection,
  getSelectionBreakdown,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design } from "@/types";

type DesignDetailPanelProps = {
  design: Design;
  finishId: string;
  onFinishChange: (finishId: string) => void;
  selection: FurnitureSelection[];
  onToggleItem: (id: string) => void;
  onQuantityChange: (id: string, quantity: number) => void;
  activeFurnitureId?: string | null;
  onFurnitureSelect?: (id: string) => void;
  className?: string;
};

export function DesignDetailPanel({
  design,
  finishId,
  onFinishChange,
  selection,
  onToggleItem,
  onQuantityChange,
  activeFurnitureId,
  onFurnitureSelect,
  className,
}: DesignDetailPanelProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const finish =
    design.finishes.find((f) => f.id === finishId) ?? design.finishes[0];
  const breakdown = useMemo(
    () => getSelectionBreakdown(design.furniture, selection, finish),
    [design.furniture, selection, finish],
  );

  const wa = whatsappLink(
    `Hi Kitosha, I'm interested in ${design.title} (${design.categorySlug}) with ${finish.name} finish. Package ${breakdown.formatted.exGst} ex-GST. Please share a delivery estimate and payment terms with the quotation.`,
  );

  return (
    <>
      <aside
        className={cn(
          "flex flex-col overflow-hidden rounded-2xl border border-border bg-card md:max-h-[calc(100dvh-6.5rem)]",
          className,
        )}
      >
        {/* Scrollable details */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            {design.styleTag}
          </p>
          <h1 className="mt-2 font-display text-3xl tracking-tight text-text md:text-4xl">
            {design.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {design.description}
          </p>

          <div className="mt-6">
            <FinishSelector
              finishes={design.finishes}
              value={finish}
              onChange={(next) => onFinishChange(next.id)}
            />
          </div>

          <CostSummary
            finishName={finish.name}
            breakdown={breakdown}
            className="mt-6 hidden md:block"
          />

          <div className="mt-6">
            <FurnitureList
              items={design.furniture}
              selection={selection}
              activeId={activeFurnitureId}
              onSelect={onFurnitureSelect}
              onToggle={onToggleItem}
              onQuantityChange={onQuantityChange}
            />
          </div>

          {design.specs.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs uppercase tracking-[0.16em] text-muted">
                Specs
              </h3>
              <ul className="mt-2 space-y-1">
                {design.specs.map((spec) => (
                  <li key={spec} className="text-sm text-text/80">
                    · {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Actions pinned outside the scroller */}
        <div className="hidden shrink-0 border-t border-border bg-card p-4 md:block md:p-5">
          <ActionButtons
            wa={wa}
            designSlug={design.slug}
            categorySlug={design.categorySlug}
            finishId={finish.id}
            className="grid"
          />
        </div>
      </aside>

      {/* Mobile collapsed bar → bottom sheet */}
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        {!sheetOpen && (
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="flex w-full items-center justify-between border-t border-border bg-accent px-4 py-3 text-left text-accent-ink"
          >
            <span className="font-display text-lg">
              Total {breakdown.formatted.exGst}
              <span className="ml-1 text-xs font-sans opacity-80">ex-GST</span>
            </span>
            <span className="text-xs uppercase tracking-[0.14em]">
              View breakdown
            </span>
          </button>
        )}

        {sheetOpen && (
          <div
            className="fixed inset-0 z-40 bg-bg/50 backdrop-blur-sm"
            role="presentation"
            onClick={() => setSheetOpen(false)}
          >
            <div
              role="dialog"
              aria-label="Cost breakdown"
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-2xl border border-border bg-card p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
              <CostSummary finishName={finish.name} breakdown={breakdown} />
              <ActionButtons
                wa={wa}
                designSlug={design.slug}
                categorySlug={design.categorySlug}
                finishId={finish.id}
                className="mt-6 grid"
              />
              <Button
                type="button"
                variant="ghost"
                className="mt-3 w-full"
                onClick={() => setSheetOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function CostSummary({
  finishName,
  breakdown,
  className,
}: {
  finishName: string;
  breakdown: ReturnType<typeof getSelectionBreakdown>;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-border bg-raised/50 p-4 ${className ?? ""}`}
    >
      <p className="text-xs uppercase tracking-[0.16em] text-muted">
        Live price · {finishName}
      </p>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Subtotal (ex-GST)</dt>
          <dd className="text-text">{breakdown.formatted.exGst}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">GST @ 18%</dt>
          <dd className="text-text">{breakdown.formatted.gst}</dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-border pt-2">
          <dt className="font-medium text-text">Total</dt>
          <dd className="font-display text-2xl text-price">
            {breakdown.formatted.total}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function ActionButtons({
  wa,
  designSlug,
  categorySlug,
  finishId,
  className,
}: {
  wa: string;
  designSlug: string;
  categorySlug: string;
  finishId: string;
  className?: string;
}) {
  const boqHref = `/api/boq?category=${encodeURIComponent(categorySlug)}&design=${encodeURIComponent(designSlug)}&finish=${encodeURIComponent(finishId)}&tier=metro`;

  return (
    <div className={`gap-2 ${className ?? ""}`}>
      <Button asChild className="w-full">
        <Link href="/#start-project">Get Quote PDF</Link>
      </Button>
      <Button asChild variant="secondary" className="w-full">
        <a href={boqHref} download>
          Download BOQ (CSV)
        </a>
      </Button>
      <Button asChild variant="secondary" className="w-full">
        <Link href="/#start-project">Talk to Team</Link>
      </Button>
      <Button asChild variant="ghost" className="w-full">
        <a href={wa} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>
      </Button>
    </div>
  );
}
