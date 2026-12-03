import type { Metadata } from "next";

import { FaqJsonLd, OrganizationJsonLd } from "@/components/seo/json-ld";
import { FAQ_GROUPS } from "@/data/trust-content";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Pricing, customisation, delivery and payment questions — ${SITE.name}.`,
  openGraph: {
    title: `FAQ | ${SITE.name}`,
    description: `Pricing, customisation, delivery and payment questions — ${SITE.name}.`,
  },
};

export default function FaqPage() {
  const flat: Array<{ q: string; a: string }> = FAQ_GROUPS.flatMap((g) =>
    g.items.map((item) => ({ q: item.q, a: item.a })),
  );

  return (
    <main className="bg-bg text-text">
      <OrganizationJsonLd />
      <FaqJsonLd items={flat} />
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Help</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-4 text-sm text-muted">
          Quick answers on pricing, GST, customisation and delivery. Placeholder
          answers are marked until client-confirmed.
        </p>

        <div className="mt-12 space-y-10">
          {FAQ_GROUPS.map((group) => (
            <section key={group.id}>
              <h2 className="font-display text-2xl text-text">{group.title}</h2>
              <div className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <summary className="cursor-pointer list-none text-sm font-medium text-text marker:content-none">
                      {item.q}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
