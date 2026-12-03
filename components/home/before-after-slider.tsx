"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeTone: string;
  afterTone: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  beforeImage?: string;
  afterImage?: string;
  className?: string;
};

/** Only render when both before and after images exist (caller gates). */
export function BeforeAfterSlider({
  beforeTone,
  afterTone,
  beforeLabel,
  afterLabel,
  title,
  beforeImage,
  afterImage,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, next)));
  }, []);

  const onPointerDown = (event: React.PointerEvent) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(event.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full min-h-[16rem] w-full overflow-hidden rounded-2xl select-none",
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label={`${title}: drag to compare ${beforeLabel} and ${afterLabel}`}
    >
      <div className="absolute inset-0" style={{ background: afterTone }}>
        {afterImage && (
          <Image
            src={afterImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        )}
        <span className="absolute bottom-4 right-4 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-text backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>

      <div
        className="absolute inset-0"
        style={{
          background: beforeTone,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        {beforeImage && (
          <Image
            src={beforeImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        )}
        <span className="absolute bottom-4 left-4 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-text backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>

      <div
        className="absolute inset-y-0 z-10 w-px bg-accent"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/60 bg-bg/90 text-text shadow-lg backdrop-blur-md">
          <span className="text-xs tracking-widest">↔</span>
        </div>
      </div>
    </div>
  );
}
