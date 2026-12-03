import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { decodeQuoteConfig } from "@/lib/quote-codec";
import { getDesignBySlug } from "@/lib/data";
import { SITE } from "@/lib/constants";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Shared quote",
  description: `Reopen a shared furniture configuration — ${SITE.name}.`,
};

export default async function QuotePage({ params }: PageProps) {
  const { id } = await params;
  const config = decodeQuoteConfig(id);
  if (!config) notFound();

  const design = await getDesignBySlug(config.designSlug, config.categorySlug);
  if (!design) notFound();

  const href = `/category/${config.categorySlug}/${config.designSlug}?finish=${encodeURIComponent(config.finishId)}&tier=${config.cityTier}`;

  return (
    <main className="bg-bg px-5 py-16 text-text md:px-8 md:py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          Shared quote
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-tight">
          {design.title}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Finish id: {config.finishId} · City tier: {config.cityTier} ·{" "}
          {config.selection.filter((s) => s.included).length} items included
        </p>
        <p className="mt-4 text-xs text-muted">
          Timelines and payment terms are confirmed in your formal quotation.
        </p>
        <Link
          href={href}
          className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink"
        >
          Open configuration
        </Link>
      </div>
    </main>
  );
}
