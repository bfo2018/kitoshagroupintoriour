"use client";

import { ChevronLeft, ChevronRight, Columns2, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { DesignCard } from "@/components/category/design-card";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { getStartingPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design } from "@/types";

const MAX_COMPARE = 3;

type DesignCarouselProps = {
  designs: Design[];
  categoryTitle: string;
};

export function DesignCarousel({ designs, categoryTitle }: DesignCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<Design[]>([]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  }, []);

  const toggleCompare = (design: Design) => {
    setSelected((prev) => {
      const exists = prev.some((d) => d._id === design._id);
      if (exists) return prev.filter((d) => d._id !== design._id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, design];
    });
    if (!compareMode) setCompareMode(true);
  };

  return (
    <section className="relative py-10 md:py-16" aria-label={`${categoryTitle} designs`}>
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-5 md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-text">
            {designs.length} designs
          </p>
          <h2 className="mt-2 font-display text-3xl text-text md:text-4xl">
            Choose a package
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={compareMode ? "default" : "secondary"}
            size="sm"
            onClick={() => {
              setCompareMode((v) => !v);
              if (compareMode) setSelected([]);
            }}
          >
            <Columns2 size={16} />
            {compareMode ? "Exit compare" : "Compare"}
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Scroll left" onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={18} />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Scroll right" onClick={() => scrollByCard(1)}>
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className={cn(
          "mt-8 flex gap-5 overflow-x-auto px-5 pb-6 md:px-8",
          "snap-x snap-mandatory scroll-px-5 md:scroll-px-8",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {designs.map((design) => (
          <div key={design._id} className="snap-start">
            <DesignCard
              design={design}
              compareMode={compareMode}
              selected={selected.some((d) => d._id === design._id)}
              compareDisabled={selected.length >= MAX_COMPARE}
              onToggleCompare={toggleCompare}
            />
          </div>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 max-h-[50dvh] overflow-auto border-t border-border bg-bg/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-5 py-4 md:px-8">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                Compare ({selected.length}/{MAX_COMPARE})
              </p>
              <button
                type="button"
                className="text-xs text-muted hover:text-text"
                onClick={() => {
                  setSelected([]);
                  setCompareMode(false);
                }}
              >
                Clear
              </button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-[0.12em] text-muted">
                    <th className="p-3 font-medium">Spec</th>
                    {selected.map((d) => (
                      <th key={d._id} className="p-3 font-medium text-text">
                        <div className="flex items-start justify-between gap-2">
                          <span>{d.title}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${d.title}`}
                            onClick={() => toggleCompare(d)}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted">Price (ex-GST)</td>
                    {selected.map((d) => (
                      <td key={d._id} className="p-3 text-price">
                        {formatINR(getStartingPrice(d))}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted">Items</td>
                    {selected.map((d) => (
                      <td key={d._id} className="p-3 text-text">
                        {d.furniture.length}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted">Delivery</td>
                    {selected.map((d) => (
                      <td key={d._id} className="p-3 text-text">
                        {d.deliveryTimeline}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted">Key specs</td>
                    {selected.map((d) => (
                      <td key={d._id} className="p-3 text-xs text-muted">
                        {d.specs.slice(0, 2).join(" · ") || "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 text-muted">Open</td>
                    {selected.map((d) => (
                      <td key={d._id} className="p-3">
                        <Link
                          href={`/category/${d.categorySlug}/${d.slug}`}
                          className="text-text underline-offset-2 hover:underline"
                        >
                          View →
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
