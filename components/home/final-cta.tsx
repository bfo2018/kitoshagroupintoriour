import { LeadForm } from "@/components/home/lead-form";
import type { Category } from "@/types";

type FinalCtaProps = {
  categories: Category[];
};

export function FinalCta({ categories }: FinalCtaProps) {
  return (
    <section
      id="start-project"
      className="relative scroll-mt-24 py-24 md:py-32"
      aria-labelledby="final-cta-heading"
    >
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <div className="scroll-reveal md:col-span-5">
          <p className="text-xs uppercase tracking-[0.24em] text-text">
            Next step
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 font-display text-3xl tracking-tight text-text md:text-5xl"
          >
            Start your project
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Share a few details and our team will come back with package
            options, timelines, and a clear INR quote.
          </p>
        </div>

        <div className="glass rounded-2xl p-6 md:col-span-7 md:p-8">
          <LeadForm categories={categories} />
        </div>
      </div>
    </section>
  );
}
