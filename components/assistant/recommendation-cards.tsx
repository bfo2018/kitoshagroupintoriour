"use client";

import Link from "next/link";

import type { CatalogueEntry } from "@/lib/ai/catalogue-context";
import { Button } from "@/components/ui/button";

type RecommendationCardsProps = {
  designs: CatalogueEntry[];
};

export function RecommendationCards({ designs }: RecommendationCardsProps) {
  if (!designs.length) return null;

  return (
    <ul className="mt-3 space-y-2">
      {designs.map((design) => (
        <li
          key={design.id}
          className="overflow-hidden rounded-xl border border-white/10 bg-background/60"
        >
          <div className="p-3">
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
              {design.styleTag} · {design.categorySlug}
            </p>
            <p className="mt-1 font-display text-lg text-foreground">
              {design.title}
            </p>
            <p className="mt-1 line-clamp-2 text-xs text-muted">
              {design.summary}
            </p>
            <p className="mt-2 text-xs text-accent">
              From {design.basePriceFormatted}{" "}
              <span className="text-muted">ex-GST</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm" className="h-8 px-3 text-xs">
                <Link href={design.path}>View details</Link>
              </Button>
              <Button asChild size="sm" variant="secondary" className="h-8 px-3 text-xs">
                <Link href={`${design.path}?quote=1`}>Get quote</Link>
              </Button>
            </div>
          </div>
        </li>
      ))}
      <li className="pt-1">
        <Button asChild variant="outline" size="sm" className="w-full text-xs">
          <Link href="/#start-project">Talk to sales team</Link>
        </Button>
      </li>
    </ul>
  );
}
