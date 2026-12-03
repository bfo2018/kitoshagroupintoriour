import Image from "next/image";
import type { Metadata } from "next";

import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { HOW_WE_WORK_STEPS } from "@/data/trust-content";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How we work",
  description: `Design to installation — how ${SITE.name} delivers furniture packages.`,
  openGraph: {
    title: `How we work | ${SITE.name}`,
    description: `Design to installation — how ${SITE.name} delivers furniture packages.`,
  },
};

export default function HowWeWorkPage() {
  return (
    <main className="bg-bg text-text">
      <OrganizationJsonLd />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Process</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight md:text-6xl">
          How we work
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted md:text-base">
          From package selection to installed furniture — a clear path with
          transparent pricing at every step.
        </p>

        <ol className="mt-14 space-y-16">
          {HOW_WE_WORK_STEPS.map((step, index) => (
            <li
              key={step.id}
              className="grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Step {index + 1}
                </p>
                <h2 className="mt-2 font-display text-3xl text-text">
                  {step.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {step.description}
                </p>
              </div>
              <div className="img-frame relative aspect-[16/10] md:col-span-7">
                <Image
                  src={step.imageSlot}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
