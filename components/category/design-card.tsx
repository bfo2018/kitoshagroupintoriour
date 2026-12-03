"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getDesignAtmosphere } from "@/lib/design-atmosphere";
import { formatINR } from "@/lib/format";
import { getStartingPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design } from "@/types";

type DesignCardProps = {
  design: Design;
  compareMode?: boolean;
  selected?: boolean;
  onToggleCompare?: (design: Design) => void;
  compareDisabled?: boolean;
};

export function DesignCard({
  design,
  compareMode,
  selected,
  onToggleCompare,
  compareDisabled,
}: DesignCardProps) {
  const href = `/category/${design.categorySlug}/${design.slug}`;
  const starting = getStartingPrice(design);

  return (
    <article
      className={cn(
        "group relative flex h-full w-[min(82vw,22rem)] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-[transform,border-color,box-shadow] duration-500",
        "hover:-translate-y-1 hover:border-accent/40",
        selected && "border-accent/70 ring-1 ring-accent/40",
      )}
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: getDesignAtmosphere(design) }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-accent backdrop-blur-md">
            {design.styleTag}
          </span>
        </div>

        {compareMode && (
          <button
            type="button"
            aria-pressed={selected}
            disabled={!selected && compareDisabled}
            onClick={() => onToggleCompare?.(design)}
            className={cn(
              "absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors",
              selected
                ? "border-accent bg-accent text-background"
                : "border-white/15 bg-background/50 text-foreground hover:border-accent/50",
              !selected && compareDisabled && "cursor-not-allowed opacity-40",
            )}
          >
            <Check size={16} />
          </button>
        )}

        {/* Stylised furniture silhouette */}
        <div aria-hidden className="absolute inset-x-8 bottom-8 top-14 opacity-70">
          <div className="absolute bottom-0 left-[8%] h-[42%] w-[48%] rounded-sm bg-foreground/10" />
          <div className="absolute bottom-0 right-[12%] h-[28%] w-[22%] rounded-sm bg-accent/20" />
          <div className="absolute right-[18%] top-[10%] h-[36%] w-[20%] border border-white/15 bg-white/5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl text-foreground">{design.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{design.summary}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-accent">
          From {formatINR(starting)}{" "}
          <span className="text-muted normal-case tracking-normal">ex-GST</span>
        </p>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <Button asChild className="flex-1" size="sm">
            <Link href={href} data-cursor="magnetic">
              View Details
            </Link>
          </Button>
          {!compareMode && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onToggleCompare?.(design)}
              aria-label={`Add ${design.title} to compare`}
            >
              Compare
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
