"use client";

import { useCallback, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeTone: string;
  afterTone: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  className?: string;
};

export function BeforeAfterSlider({
  beforeTone,
  afterTone,
  beforeLabel,
  afterLabel,
  title,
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
      {/* After (full) */}
      <div className="absolute inset-0" style={{ background: afterTone }}>
        <Atmosphere furnished />
        <span className="absolute bottom-4 right-4 rounded-full bg-background/50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0"
        style={{
          background: beforeTone,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <Atmosphere furnished={false} />
        <span className="absolute bottom-4 left-4 rounded-full bg-background/50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-px bg-accent"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/60 bg-background/80 text-accent shadow-lg backdrop-blur-md">
          <span className="text-xs tracking-widest">↔</span>
        </div>
      </div>
    </div>
  );
}

function Atmosphere({ furnished }: { furnished: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 opacity-80">
      {/* Floor line */}
      <div className="absolute inset-x-[12%] bottom-[22%] h-px bg-white/10" />
      {/* Bed / block */}
      <div
        className={cn(
          "absolute left-[18%] bottom-[24%] h-[28%] w-[42%] rounded-sm",
          furnished ? "bg-foreground/15" : "border border-dashed border-white/15 bg-transparent",
        )}
      />
      {/* Window */}
      <div className="absolute top-[18%] right-[16%] h-[32%] w-[22%] border border-white/15 bg-white/5" />
      {furnished && (
        <>
          <div className="absolute bottom-[24%] right-[18%] h-[18%] w-[16%] rounded-sm bg-accent/25" />
          <div className="absolute top-[22%] left-[20%] h-px w-[30%] bg-accent/50" />
        </>
      )}
    </div>
  );
}
