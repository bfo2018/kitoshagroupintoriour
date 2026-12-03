"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { HeroErrorBoundary } from "@/components/home/hero-error-boundary";
import { Button } from "@/components/ui/button";
import { useCanRun3D } from "@/hooks/use-can-run-3d";
import { useIdleReady } from "@/hooks/use-idle-ready";

const Hero3D = dynamic(() => import("@/components/home/Hero3D"), {
  ssr: false,
  loading: () => null,
});

/**
 * Poster-first LCP hero (hotel photo). Optional home-only 3D fades in after idle.
 */
export function Hero() {
  const canRun3D = useCanRun3D();
  const idleReady = useIdleReady(1800);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [threeReady, setThreeReady] = useState(false);
  const [allowCanvas, setAllowCanvas] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setAllowCanvas(false);
      setThreeReady(false);
      return;
    }
    if (canRun3D && idleReady) setAllowCanvas(true);
  }, [canRun3D, idleReady, inView]);

  const showCanvas = allowCanvas && inView && canRun3D === true;

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 flex min-h-dvh items-end overflow-hidden bg-bg text-text md:-mt-20"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-poster.webp"
          alt="Furnished hotel room package"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{
            opacity: threeReady ? 0 : 1,
            transition: "opacity 400ms ease",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-accent/10"
          style={{ opacity: threeReady ? 0 : 1 }}
        />
      </div>

      {showCanvas && (
        <HeroErrorBoundary fallback={null}>
          <div className="absolute inset-0 z-[1]">
            <Hero3D
              visible={threeReady}
              onFirstFrame={() => setThreeReady(true)}
            />
          </div>
        </HeroErrorBoundary>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] scrim"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
        <div className="relative max-w-3xl">
          <p className="relative font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.92] tracking-tight text-on-scrim">
            Kitosha
          </p>
          <h1 className="relative mt-4 font-display text-[clamp(1.65rem,4.2vw,3.15rem)] leading-[1.08] tracking-tight text-on-scrim">
            Complete furniture design, with transparent pricing
          </h1>
          <p className="relative mt-5 max-w-md text-sm leading-relaxed text-on-scrim-muted md:text-base">
            Packages for hotels, cabins, hospitals, schools, and offices —
            priced clearly in INR, ex-GST.
          </p>
          <div className="relative mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/#categories">Explore Designs</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-on-scrim/30 text-on-scrim hover:bg-on-scrim/10"
            >
              <Link href="/#start-project">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
