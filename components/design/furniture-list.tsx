"use client";

import { Minus, Plus } from "lucide-react";

import { formatINR } from "@/lib/format";
import {
  formatDimensions,
  type FurnitureSelection,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { FurnitureItem } from "@/types";

type FurnitureListProps = {
  items: FurnitureItem[];
  selection: FurnitureSelection[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  onToggle?: (id: string) => void;
  onQuantityChange?: (id: string, quantity: number) => void;
};

export function FurnitureList({
  items,
  selection,
  activeId,
  onSelect,
  onToggle,
  onQuantityChange,
}: FurnitureListProps) {
  const byId = new Map(selection.map((s) => [s.id, s]));

  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.16em] text-muted">
        Itemised list
      </h3>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {items.map((item, index) => {
          const sel = byId.get(item.id);
          const included = sel?.included ?? true;
          const qty = sel?.quantity ?? item.quantity;
          const line = item.unitPriceExGst * qty;
          const active = activeId === item.id;
          const dims = formatDimensions(item);

          return (
            <li key={item.id}>
              <div
                className={cn(
                  "flex w-full flex-col gap-2 py-3 transition-colors duration-150",
                  active ? "bg-raised/60" : "hover:bg-raised/40",
                  !included && "opacity-55",
                )}
              >
                <div className="flex items-start gap-3">
                  <label className="mt-0.5 flex shrink-0 items-center gap-2">
                    <input
                      type="checkbox"
                      checked={included}
                      onChange={() => onToggle?.(item.id)}
                      className="h-4 w-4 rounded border-border accent-[var(--accent)]"
                      aria-label={`Include ${item.name}`}
                    />
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-ink">
                      {index + 1}
                    </span>
                  </label>

                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left"
                    onClick={() => onSelect?.(item.id)}
                  >
                    <span className="block text-sm text-text">{item.name}</span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {item.material}
                      {dims ? ` · ${dims}` : ""}
                      {item.leadTimeDays
                        ? ` · ${item.leadTimeDays.min}–${item.leadTimeDays.max} days`
                        : ""}
                    </span>
                  </button>

                  <span className="shrink-0 text-sm text-price">
                    {formatINR(line)}
                  </span>
                </div>

                <div className="flex items-center justify-between pl-11">
                  <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-0.5">
                    <button
                      type="button"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-text transition-colors duration-150 hover:bg-raised disabled:opacity-40"
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={!included || qty <= 0}
                      onClick={() => onQuantityChange?.(item.id, qty - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-8 text-center text-xs tabular-nums text-text">
                      {qty}
                    </span>
                    <button
                      type="button"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-text transition-colors duration-150 hover:bg-raised disabled:opacity-40"
                      aria-label={`Increase ${item.name} quantity`}
                      disabled={!included}
                      onClick={() => onQuantityChange?.(item.id, qty + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                    Qty
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
