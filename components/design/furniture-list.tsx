import { formatINR } from "@/lib/format";
import type { FurnitureItem } from "@/types";

type FurnitureListProps = {
  items: FurnitureItem[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
};

export function FurnitureList({ items, activeId, onSelect }: FurnitureListProps) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.16em] text-muted">
        Itemised list
      </h3>
      <ul className="mt-3 divide-y divide-white/5 border-y border-white/5">
        {items.map((item) => {
          const line = item.unitPriceExGst * item.quantity;
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`flex w-full items-start justify-between gap-3 py-3 text-left transition-colors ${
                  active ? "bg-accent/5" : "hover:bg-white/[0.02]"
                }`}
                onClick={() => onSelect?.(item.id)}
              >
                <span>
                  <span className="block text-sm text-foreground">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {item.material}
                    {item.specs ? ` · ${item.specs}` : ""} · Qty {item.quantity}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-accent">
                  {formatINR(line)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
