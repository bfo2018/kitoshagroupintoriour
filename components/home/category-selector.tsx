"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

import { usePersonalization } from "@/components/providers/personalization-provider";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";

type CategorySelectorProps = {
  categories: Category[];
};

export function CategorySelector({ categories }: CategorySelectorProps) {
  const reduce = useReducedMotion();
  const { preferredCategory, trackInterest } = usePersonalization();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (preferredCategory?._id) {
      setActive(preferredCategory._id);
    }
  }, [preferredCategory?._id]);

  const activeCategory =
    categories.find((c) => c._id === active) ??
    preferredCategory ??
    categories[0];

  return (
    <section id="categories" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 max-w-xl md:mb-16">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Categories
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl">
            Choose your space
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Five categories. Five to six pre-made designs each. Hover to preview
            the atmosphere — click to explore packages.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/5">
          {/* Shared atmospheric background that shifts with hover */}
          <div className="absolute inset-0 -z-10">
            <AnimatePresence mode="sync">
              <motion.div
                key={activeCategory._id}
                className="absolute inset-0"
                style={{ background: activeCategory.atmosphere }}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
          </div>

          <ul className="relative flex flex-col md:min-h-[28rem] md:flex-row">
            {categories.map((category) => {
              const isActive = active === category._id;

              return (
                <li
                  key={category._id}
                  className={cn(
                    "group relative flex-1 border-white/5 transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-r md:last:border-r-0",
                    "border-b last:border-b-0 md:border-b-0",
                    isActive ? "md:flex-[1.85]" : "md:flex-1",
                  )}
                  onMouseEnter={() => setActive(category._id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(category._id)}
                  onBlur={() => setActive(null)}
                >
                  <Link
                    href={`/category/${category.slug}`}
                    className="relative flex h-full min-h-[9.5rem] flex-col justify-end p-5 md:min-h-[28rem] md:p-7"
                    data-cursor="magnetic"
                    onClick={() => trackInterest(category.slug, 3)}
                  >
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500",
                        "bg-gradient-to-t from-background via-background/50 to-transparent",
                        isActive ? "opacity-100" : "md:group-hover:opacity-100",
                      )}
                    />

                    <div className="relative z-10">
                      <p className="text-xs uppercase tracking-[0.2em] text-accent/80">
                        {category.shortTitle}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                        {category.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 max-w-xs text-sm text-muted transition-all duration-400",
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "md:translate-y-2 md:opacity-0",
                        )}
                      >
                        {category.tagline}
                      </p>
                      <span
                        className={cn(
                          "mt-5 inline-flex items-center text-xs uppercase tracking-[0.18em] text-accent transition-all duration-400",
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "opacity-70 md:translate-y-3 md:opacity-0",
                        )}
                      >
                        {category.designCount} designs →
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
