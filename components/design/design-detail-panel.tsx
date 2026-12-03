"use client";

import Link from "next/link";
import { useMemo } from "react";

import { FinishSelector } from "@/components/design/finish-selector";
import { FurnitureList } from "@/components/design/furniture-list";
import { QuotePdfButtonLazy as QuotePdfButton } from "@/components/design/quote-pdf-button";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/constants";
import { getLivePriceBreakdown } from "@/lib/pricing";
import type { Design } from "@/types";

type DesignDetailPanelProps = {
  design: Design;
  finishId: string;
  onFinishChange: (finishId: string) => void;
  activeFurnitureId?: string | null;
  onFurnitureSelect?: (id: string) => void;
  onRequestAr?: () => void;
  hasModel?: boolean;
};

export function DesignDetailPanel({
  design,
  finishId,
  onFinishChange,
  activeFurnitureId,
  onFurnitureSelect,
  onRequestAr,
  hasModel,
}: DesignDetailPanelProps) {
  const finish =
    design.finishes.find((f) => f.id === finishId) ?? design.finishes[0];
  const breakdown = useMemo(
    () => getLivePriceBreakdown(design, finish),
    [design, finish],
  );

  const wa = whatsappLink(
    `Hi Kitosha, I'm interested in ${design.title} (${design.categorySlug}) with ${finish.name} finish. Starting package ${breakdown.formatted.exGst} ex-GST.`,
  );

  return (
    <aside className="glass rounded-2xl p-5 md:sticky md:top-24 md:p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-accent">
        {design.styleTag}
      </p>
      <h1 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-4xl">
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

      <div className="mt-6 rounded-xl border border-white/8 bg-background/40 p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">
          Live price · {finish.name}
        </p>
        <p className="mt-2 font-display text-3xl text-accent">
          {breakdown.formatted.exGst}
        </p>
        <p className="mt-1 text-xs text-muted">
          ex-GST · GST @ 18% = {breakdown.formatted.gst} · Total{" "}
          {breakdown.formatted.total}
        </p>
        <p className="mt-2 text-xs text-muted">
          Delivery timeline:{" "}
          <span className="text-foreground">{design.deliveryTimeline}</span>
        </p>
      </div>

      <div className="mt-6">
        <FurnitureList
          items={design.furniture}
          activeId={activeFurnitureId}
          onSelect={onFurnitureSelect}
        />
      </div>

      {design.specs.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xs uppercase tracking-[0.16em] text-muted">
            Specs
          </h3>
          <ul className="mt-2 space-y-1">
            {design.specs.map((spec) => (
              <li key={spec} className="text-sm text-foreground/80">
                · {spec}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-2">
        <QuotePdfButton design={design} finish={finish} />
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onRequestAr}
          title={
            hasModel
              ? "Open AR / WebXR viewer"
              : "Opens AR with a demo GLB until Sanity model is uploaded"
          }
        >
          View in AR
        </Button>
        <Button asChild variant="secondary" className="w-full">
          <Link href="/#start-project" data-cursor="magnetic">
            Talk to Team
          </Link>
        </Button>
        <Button asChild variant="ghost" className="w-full">
          <a href={wa} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
        </Button>
      </div>
    </aside>
  );
}
