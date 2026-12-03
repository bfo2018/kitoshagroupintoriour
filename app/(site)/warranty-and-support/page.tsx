import type { Metadata } from "next";

import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { WARRANTY_SUPPORT } from "@/data/trust-content";
import { CATEGORY_JOURNEY } from "@/data/journey";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Warranty & support",
  description: `Warranty, installation and after-sales support from ${SITE.name}.`,
  openGraph: {
    title: `Warranty & support | ${SITE.name}`,
    description: `Warranty, installation and after-sales support from ${SITE.name}.`,
  },
};

export default function WarrantySupportPage() {
  const sample = CATEGORY_JOURNEY.offices;

  return (
    <main className="bg-bg text-text">
      <OrganizationJsonLd />
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">
          Trust
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
          Warranty & support
        </h1>
        <p className="mt-4 text-sm text-muted">{WARRANTY_SUPPORT.claimsNote}</p>

        <section className="mt-12 space-y-8">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl text-text">Warranty</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {WARRANTY_SUPPORT.warrantyIntro}
            </p>
            <p className="mt-3 text-sm text-muted">{sample.warrantyText}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl text-text">Installation</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {WARRANTY_SUPPORT.installation}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl text-text">After-sales</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {WARRANTY_SUPPORT.afterSales}
            </p>
            <p className="mt-3 text-sm text-muted">{sample.supportText}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
