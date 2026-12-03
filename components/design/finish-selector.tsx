"use client";

import { cn } from "@/lib/utils";
import type { FinishOption } from "@/types";

type FinishSelectorProps = {
  finishes: FinishOption[];
  value: FinishOption;
  onChange: (finish: FinishOption) => void;
};

export function FinishSelector({
  finishes,
  value,
  onChange,
}: FinishSelectorProps) {
  return (
    <fieldset>
      <legend className="text-xs uppercase tracking-[0.16em] text-muted">
        Finish
      </legend>
      <div className="mt-3 flex flex-wrap gap-3">
        {finishes.map((finish) => {
          const selected = finish.id === value.id;
          return (
            <button
              key={finish.id}
              type="button"
              onClick={() => onChange(finish)}
              className={cn(
                "group flex items-center gap-2 rounded-full border px-2 py-1.5 pr-3 transition-colors",
                selected
                  ? "border-accent bg-accent/10"
                  : "border-white/10 hover:border-white/25",
              )}
              aria-pressed={selected}
            >
              <span
                className="h-7 w-7 rounded-full border border-white/20 shadow-inner"
                style={{ backgroundColor: finish.hex }}
                aria-hidden
              />
              <span className="text-left">
                <span className="block text-xs text-foreground">
                  {finish.name}
                </span>
                <span className="block text-[10px] capitalize text-muted">
                  {finish.type}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
