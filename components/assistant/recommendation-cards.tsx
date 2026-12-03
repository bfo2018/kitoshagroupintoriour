"use client";

import Image from "next/image";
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
      {designs.map((design) => {
        const imageUrl = `/images/designs/${design.slug}.jpg`;
        return (
          <li
            key={design.id}
            className="overflow-hidden rounded-xl border border-border bg-bg/60"
          >
            <div className="flex gap-3 p-3">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-card/60">
                <Image
                  src={imageUrl}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.16em] text-text">
                  {design.styleTag} · {design.categorySlug}
                </p>
                <p className="mt-1 font-display text-lg text-text">
                  {design.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {design.summary}
                </p>
                <p className="mt-2 text-xs text-text">
                  From {design.basePriceFormatted}{" "}
                  <span className="text-muted">ex-GST</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-border px-3 py-2">
              <Button asChild size="sm" className="h-8 px-3 text-xs">
                <Link href={design.path}>View details</Link>
              </Button>
              <Button
                asChild
                size="sm"
                variant="secondary"
                className="h-8 px-3 text-xs"
              >
                <Link href={`${design.path}?quote=1`}>Get quote</Link>
              </Button>
            </div>
          </li>
        );
      })}
      <li className="pt-1">
        <Button asChild variant="outline" size="sm" className="w-full text-xs">
          <Link href="/#start-project">Talk to sales team</Link>
        </Button>
      </li>
    </ul>
  );
}
