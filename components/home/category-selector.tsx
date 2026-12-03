"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { usePersonalization } from "@/components/providers/personalization-provider";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";

type CategorySelectorProps = {
  categories: Category[];
};

function SpaceWaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-[-8%] bottom-[-18%] top-[28%] overflow-hidden opacity-70"
    >
      {/* Drifting SVG wave bands */}
      <svg
        className="space-wave-layer space-wave-layer-slow absolute bottom-[18%] h-[42%] text-accent"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          fillOpacity="0.1"
          d="M0,120 C180,60 320,180 520,120 C720,60 880,160 1080,110 C1240,70 1360,140 1440,100 L1440,200 L0,200 Z"
        />
        <path
          fill="currentColor"
          fillOpacity="0.08"
          d="M1440,120 C1620,60 1760,180 1960,120 C2160,60 2320,160 2520,110 C2680,70 2800,140 2880,100 L2880,200 L1440,200 Z"
        />
      </svg>
      <svg
        className="space-wave-layer space-wave-layer-fast absolute bottom-[4%] h-[48%] text-price"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          fillOpacity="0.12"
          d="M0,140 C220,80 360,170 560,130 C760,90 900,170 1100,120 C1260,80 1360,150 1440,120 L1440,200 L0,200 Z"
        />
        <path
          fill="currentColor"
          fillOpacity="0.09"
          d="M1440,140 C1660,80 1800,170 2000,130 C2200,90 2340,170 2540,120 C2700,80 2800,150 2880,120 L2880,200 L1440,200 Z"
        />
      </svg>
      <svg
        className="space-wave-layer absolute bottom-[-6%] h-[36%] text-accent"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          d="M0,80 C160,30 300,130 480,70 C660,20 820,120 1000,75 C1160,40 1300,110 1440,70"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          d="M1440,80 C1600,30 1740,130 1920,70 C2100,20 2260,120 2440,75 C2600,40 2740,110 2880,70"
        />
      </svg>
    </div>
  );
}

export function CategorySelector({ categories }: CategorySelectorProps) {
  const { preferredCategory, trackInterest } = usePersonalization();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  useEffect(() => {
    if (preferredCategory?._id) setActiveId(preferredCategory._id);
  }, [preferredCategory?._id]);

  const activeCategory =
    categories.find((c) => c._id === activeId) ??
    preferredCategory ??
    categories[0];

  useEffect(() => {
    if (paused || categories.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const id =
          current ?? preferredCategory?._id ?? categories[0]?._id ?? null;
        const index = categories.findIndex((c) => c._id === id);
        const next = categories[(index + 1) % categories.length];
        return next?._id ?? id;
      });
      setProgressKey((key) => key + 1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, categories, preferredCategory?._id]);

  useEffect(() => {
    setProgressKey((key) => key + 1);
  }, [activeCategory?._id]);

  if (!activeCategory) return null;

  return (
    <section id="categories" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80 transition-[background] duration-700"
        style={{ background: activeCategory.atmosphere }}
      />

      {/* Soft floating orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span
          className="space-orb left-[8%] top-[18%] h-40 w-40 bg-accent/25 md:h-56 md:w-56"
        />
        <span
          className="space-orb space-orb-alt right-[6%] top-[30%] h-32 w-32 bg-price/20 md:h-48 md:w-48"
        />
        <span
          className="space-orb bottom-[12%] left-[40%] h-28 w-28 bg-accent/15 md:h-40 md:w-40"
          style={{ animationDelay: "1.4s" }}
        />
      </div>

      <SpaceWaves />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="scroll-reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-2xl tracking-tight text-text md:text-3xl">
              Kitosha
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">
              Categories
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-text md:text-5xl">
              Choose your space
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Browse fixed packages with clear INR pricing — hotel rooms,
              cabins, hospitals, schools, and offices.
            </p>
          </div>
          <p className="hidden text-xs uppercase tracking-[0.18em] text-muted md:block">
            {activeCategory.designCount} designs in{" "}
            {activeCategory.shortTitle}
          </p>
        </div>

        {/* Stage */}
        <div
          className="relative mt-10 md:mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setPaused(false);
            }
          }}
        >
          {/* Ripple rings behind the stage */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="space-ripple !inset-[-6%]" />
            <div className="space-ripple space-ripple-delay-1 !inset-[-14%]" />
            <div className="space-ripple space-ripple-delay-2 !inset-[-24%]" />
          </div>

          <Link
            href={`/category/${activeCategory.slug}`}
            style={{ viewTransitionName: `cat-${activeCategory.slug}` }}
            onClick={() => trackInterest(activeCategory.slug, 3)}
            className="group relative block overflow-hidden rounded-[1.5rem] border border-border md:rounded-[2rem]"
            aria-label={`Explore ${activeCategory.title}`}
          >
            <div className="relative aspect-[16/11] w-full sm:aspect-[16/9] md:aspect-[21/9]">
              {categories.map((category) => {
                const imageUrl = category.heroImage?.url;
                const isActive = category._id === activeCategory._id;
                return (
                  <div
                    key={category._id}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-700 ease-out",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                    aria-hidden={!isActive}
                  >
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={category.heroImage.alt || category.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className={cn(
                          "object-cover transition-transform duration-[4.5s] ease-out",
                          isActive
                            ? "scale-105 group-hover:scale-110"
                            : "scale-100",
                        )}
                        priority={isActive}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-raised" />
                    )}
                  </div>
                );
              })}

              <div className="scrim absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
              <div className="space-sheen" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-on-scrim-muted sm:text-xs">
                  {activeCategory.shortTitle} · {activeCategory.designCount}{" "}
                  designs
                </p>
                <h3 className="mt-2 max-w-xl font-display text-3xl leading-[1.05] tracking-tight text-on-scrim sm:text-4xl md:text-5xl">
                  {activeCategory.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-on-scrim-muted md:text-base">
                  {activeCategory.tagline}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-on-scrim">
                  Explore packages
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>

          {/* Thumbnail rail */}
          <div
            role="tablist"
            aria-label="Space categories"
            className="mt-4 flex gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-5 sm:gap-3 md:grid md:grid-cols-5 md:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category, index) => {
              const isActive = category._id === activeCategory._id;
              const imageUrl = category.heroImage?.url;

              return (
                <button
                  key={category._id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={category.title}
                  onMouseEnter={() => setActiveId(category._id)}
                  onFocus={() => setActiveId(category._id)}
                  onClick={() => {
                    setActiveId(category._id);
                    setPaused(true);
                  }}
                  className={cn(
                    "group/thumb relative min-w-[7.5rem] flex-1 overflow-hidden rounded-xl border text-left transition-[border-color,transform,box-shadow] duration-200 sm:min-w-[8.5rem] md:min-w-0",
                    isActive
                      ? "border-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_22%,transparent)]"
                      : "border-border hover:border-accent/70",
                  )}
                >
                  <span className="relative block aspect-[16/11] w-full">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 bg-raised" />
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <span className="absolute bottom-2 left-2.5 right-2.5">
                      <span className="block text-[9px] uppercase tracking-[0.16em] text-on-scrim-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 block font-display text-sm leading-tight text-on-scrim">
                        {category.shortTitle}
                      </span>
                    </span>
                    {isActive && !paused && (
                      <span
                        key={progressKey}
                        className="space-rail-progress absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
