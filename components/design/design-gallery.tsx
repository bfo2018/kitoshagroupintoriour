"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { formatINR } from "@/lib/format";
import { formatDimensions } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design, FurnitureItem } from "@/types";

type DesignGalleryProps = {
  design: Design;
  activeFurnitureId?: string | null;
  onPinSelect?: (id: string) => void;
  className?: string;
};

export function DesignGallery({
  design,
  activeFurnitureId,
  onPinSelect,
  className,
}: DesignGalleryProps) {
  const slides = [
    design.heroImage,
    ...design.gallery.filter((g) => g.url !== design.heroImage.url),
  ].filter((slide) => Boolean(slide?.url));

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const active = slides[index] ?? design.heroImage;

  function swap(next: number) {
    if (next === index) return;
    setFade(false);
    window.setTimeout(() => {
      setIndex(next);
      setFade(true);
    }, 150);
  }

  useEffect(() => {
    if (!activeFurnitureId) return;
    const item = design.furniture.find((f) => f.id === activeFurnitureId);
    if (item?.pin && item.pin.imageIndex !== index) {
      swap(item.pin.imageIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFurnitureId]);

  const pinsOnSlide = design.furniture.filter(
    (f) => f.pin && f.pin.imageIndex === index,
  );

  return (
    <div className={cn("flex w-full flex-col", className)}>
      {/* Landscape stage — natural photo ratio, no forced tall crop */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] border border-border bg-raised sm:aspect-[16/10] lg:aspect-[16/9] lg:rounded-[1.5rem]">
        {active?.url && (
          <Image
            src={active.url}
            alt={active.alt || design.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 65vw, 1100px"
            className={cn(
              "object-cover object-center transition-opacity duration-200",
              fade ? "opacity-100" : "opacity-0",
            )}
          />
        )}

        {pinsOnSlide.map((item) => (
          <PinMarker
            key={item.id}
            item={item}
            number={design.furniture.findIndex((f) => f.id === item.id) + 1}
            active={activeFurnitureId === item.id}
            onSelect={() => onPinSelect?.(item.id)}
          />
        ))}

        {slides.length > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-1.5 rounded-full bg-bg/75 px-2 py-1.5 backdrop-blur-sm md:bottom-4 md:right-4">
            {slides.map((_, i) => (
              <button
                key={`dot-${i}`}
                type="button"
                onClick={() => swap(i)}
                aria-label={`Go to image ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-200",
                  index === i ? "w-5 bg-accent" : "w-1.5 bg-muted/70 hover:bg-text/50",
                )}
              />
            ))}
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div
          className="mt-3 grid gap-2 sm:mt-4 sm:gap-3"
          style={{
            gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))`,
          }}
        >
          {slides.map((image, i) => (
            <button
              key={`${image.url}-${i}`}
              type="button"
              onClick={() => swap(i)}
              className={cn(
                "relative aspect-[16/10] w-full overflow-hidden rounded-xl border transition-[border-color,transform] duration-200",
                index === i
                  ? "border-accent ring-2 ring-accent/25"
                  : "border-border hover:border-accent/70",
              )}
              aria-label={`Gallery image ${i + 1}`}
              aria-current={index === i}
            >
              {image.url ? (
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              ) : (
                <span className="absolute inset-0 bg-raised" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PinMarker({
  item,
  number,
  active,
  onSelect,
}: {
  item: FurnitureItem;
  number: number;
  active: boolean;
  onSelect: () => void;
}) {
  const pin = item.pin!;
  const dims = formatDimensions(item);

  return (
    <div
      className="group/pin absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${item.name}, ${formatINR(item.unitPriceExGst)}`}
        aria-pressed={active}
        className={cn(
          "pin-pulse flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-ink shadow transition-transform duration-150",
          active && "scale-110 ring-2 ring-accent ring-offset-2 ring-offset-bg",
        )}
      >
        {number}
      </button>
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-9 z-20 w-44 -translate-x-1/2 rounded-xl border border-border bg-card p-2.5 text-left opacity-0 shadow-lg transition-opacity duration-150",
          "group-hover/pin:opacity-100 group-focus-within/pin:opacity-100",
          active && "opacity-100",
        )}
      >
        <p className="text-xs font-medium text-text">{item.name}</p>
        {dims && <p className="mt-0.5 text-[10px] text-muted">{dims}</p>}
        <p className="mt-1 text-xs text-price">{formatINR(item.unitPriceExGst)}</p>
      </div>
    </div>
  );
}
