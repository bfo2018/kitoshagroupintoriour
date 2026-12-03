"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";

import { HeroSkeleton } from "@/components/home/hero-skeleton";
import { usePersonalization } from "@/components/providers/personalization-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types";

const HeroScene = dynamic(() => import("@/components/home/hero-scene"), {
  ssr: false,
  loading: () => <HeroSkeleton />,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

type HeroProps = {
  categories?: Category[];
};

export function Hero({ categories = [] }: HeroProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const { preferredCategory, trackInterest } = usePersonalization();
  const focus =
    preferredCategory ||
    categories[0] ||
    null;

  const headline = focus
    ? `${focus.shortTitle} packages, priced instantly.`
    : "Design Your Space. See Your Price. Instantly.";

  const support = focus
    ? focus.tagline
    : "Complete furniture packages for hotels, cabins, hospitals, schools, and offices — explored in 3D, priced transparently in INR.";

  const exploreHref = focus
    ? `/category/${focus.slug}`
    : "/#categories";

  return (
    <section className="relative -mt-16 flex min-h-dvh items-end overflow-hidden md:-mt-20">
      <div className="absolute inset-0 z-0">
        {reduceMotion ? (
          <HeroSkeleton />
        ) : (
          <HeroScene reduceMotion={false} />
        )}
      </div>

      {focus && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] opacity-50 mix-blend-screen transition-opacity duration-700"
          style={{ background: focus.atmosphere }}
        />
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-background via-background/55 to-background/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-background/80 via-background/25 to-transparent md:w-3/5"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
        {focus && (
          <Reveal>
            <p className="mb-3 inline-flex items-center rounded-full border border-accent/30 bg-background/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur-md">
              Personalised for {focus.shortTitle}
            </p>
          </Reveal>
        )}

        <Reveal delay={focus ? 0.06 : 0}>
          <p className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.92] tracking-tight text-accent">
            Kitosha
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(1.65rem,4.2vw,3.25rem)] leading-[1.08] tracking-tight text-foreground">
            {headline}
          </h1>
        </Reveal>

        <Reveal delay={0.22}>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
            {support}
          </p>
        </Reveal>

        <Reveal delay={0.34} className="mt-9 flex flex-wrap items-center gap-3">
          <MagneticButton
            href={exploreHref}
            onClick={() => {
              if (focus) trackInterest(focus.slug, 2);
            }}
          >
            {focus ? `Explore ${focus.shortTitle}` : "Explore Designs"}
          </MagneticButton>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-white/20 bg-background/30 backdrop-blur-sm"
          >
            <Link href="#start-project" data-cursor="magnetic">
              Talk to Our Team
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
