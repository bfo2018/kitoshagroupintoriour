"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { useLenis } from "@/components/providers/lenis-provider";
import type { HowItWorksStep } from "@/types/home";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type HowItWorksProps = {
  steps: HowItWorksStep[];
};

export function HowItWorks({ steps }: HowItWorksProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const { lenis } = useLenis();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !pinRef.current) return;

    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.max(window.innerHeight * steps.length * 0.65, 1)}`,
        pin: pinRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.35,
        onUpdate: (self) => {
          const index = Math.min(
            steps.length - 1,
            Math.floor(self.progress * steps.length),
          );
          setActive(index);
        },
      });
    }, section);

    return () => {
      ctx.revert();
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
      }
    };
  }, [lenis, reduceMotion, steps.length]);

  if (reduceMotion) {
    return (
      <section className="bg-surface px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Header />
          <ol className="mt-12 grid gap-8 md:grid-cols-2">
            {steps.map((step) => (
              <li key={step.id} className="border-t border-white/10 pt-6">
                <p className="font-display text-4xl text-accent/40">
                  {step.number}
                </p>
                <h3 className="mt-2 font-display text-2xl text-foreground">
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

  const step = steps[active];

  return (
    <section
      ref={sectionRef}
      className="relative bg-surface"
      aria-labelledby="how-it-works-heading"
    >
      <div
        ref={pinRef}
        className="flex min-h-dvh flex-col justify-center px-5 py-16 md:px-8"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <Header />
            <div className="mt-10 flex gap-2" aria-hidden>
              {steps.map((s, index) => (
                <div
                  key={s.id}
                  className={cn(
                    "h-0.5 flex-1 rounded-full transition-colors duration-500",
                    index <= active ? "bg-accent" : "bg-white/10",
                  )}
                />
              ))}
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">
              Step {active + 1} of {steps.length}
            </p>
          </div>

          <div className="relative min-h-[14rem] lg:col-span-7 lg:min-h-[18rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <p className="font-display text-6xl text-accent/35 md:text-8xl">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-3xl text-foreground md:text-5xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted md:text-lg">
                  {step.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.24em] text-accent">Process</p>
      <h2
        id="how-it-works-heading"
        className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl"
      >
        How it works
      </h2>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:text-base">
        Choose → Explore in 3D → Get Instant Quote → Talk to Team.
      </p>
    </>
  );
}
