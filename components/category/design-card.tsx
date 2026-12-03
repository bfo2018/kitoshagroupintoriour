"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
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
  const imageUrl = design.heroImage?.url;

  return (
    <article
      className={cn(
        "group relative flex h-full w-[min(82vw,22rem)] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[transform,border-color,box-shadow] duration-250",
        "hover:-translate-y-1 hover:border-accent",
        selected && "border-accent ring-1 ring-accent/40",
      )}
    >
      <div
        className="img-frame relative aspect-[4/3] rounded-none border-0 border-b border-border"
        style={{ viewTransitionName: `space-${design.slug}` }}
      >
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={design.heroImage.alt || design.title}
            fill
            sizes="(max-width: 768px) 82vw, 22rem"
            className="object-cover"
          />
        )}
        <div className="scrim absolute inset-x-0 bottom-0 h-1/2" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-text backdrop-blur-md">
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
                ? "border-accent bg-accent text-accent-ink"
                : "border-border bg-card/80 text-text hover:border-accent/50",
              !selected && compareDisabled && "cursor-not-allowed opacity-40",
            )}
          >
            <Check size={16} />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl text-text">{design.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{design.summary}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-price">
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
