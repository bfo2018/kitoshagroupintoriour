import Link from "next/link";

import { getDesignAtmosphere } from "@/lib/design-atmosphere";
import { formatINR } from "@/lib/format";
import { getStartingPrice } from "@/lib/pricing";
import type { Design } from "@/types";

type RelatedDesignsProps = {
  designs: Design[];
};

export function RelatedDesigns({ designs }: RelatedDesignsProps) {
  if (designs.length === 0) return null;

  return (
    <section className="border-t border-white/5 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.24em] text-accent">
          Related
        </p>
        <h2 className="mt-2 font-display text-3xl text-foreground md:text-4xl">
          More in this category
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((design) => (
            <li key={design._id}>
              <Link
                href={`/category/${design.categorySlug}/${design.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/8 bg-surface transition-colors hover:border-accent/40"
                data-cursor="magnetic"
              >
                <div
                  className="aspect-[16/10]"
                  style={{ background: getDesignAtmosphere(design) }}
                />
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
                    {design.styleTag}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-foreground group-hover:text-accent">
                    {design.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted">
                    From {formatINR(getStartingPrice(design))} ex-GST
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
