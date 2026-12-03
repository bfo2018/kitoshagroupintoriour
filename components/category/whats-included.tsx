import { CATEGORY_INCLUDED } from "@/data/trust-content";
import type { CategorySlug } from "@/types";

export function WhatsIncluded({ slug }: { slug: CategorySlug }) {
  const block = CATEGORY_INCLUDED[slug];
  if (!block) return null;

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
      <h2 className="font-display text-2xl text-text md:text-3xl">
        {block.title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {block.items.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-text"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
