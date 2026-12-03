import type { HowItWorksStep } from "@/types/home";

type HowItWorksProps = {
  steps: HowItWorksStep[];
};

/** CSS scroll-driven reveals where supported — no GSAP / Framer. */
export function HowItWorks({ steps }: HowItWorksProps) {
  return (
    <section
      className="bg-card px-5 py-24 md:px-8 md:py-32"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="scroll-reveal">
          <p className="text-xs uppercase tracking-[0.24em] text-text">
            Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-display text-3xl tracking-tight text-text md:text-5xl"
          >
            How it works
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:text-base">
            Choose → Explore → Get Instant Quote → Talk to Team.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-2">
          {steps.map((step) => (
            <li
              key={step.id}
              className="scroll-reveal border-t border-border pt-6"
            >
              <p className="font-display text-4xl text-text/40">
                {step.number}
              </p>
              <h3 className="mt-2 font-display text-2xl text-text">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
