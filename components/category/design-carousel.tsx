"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Columns2, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { DesignCard } from "@/components/category/design-card";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { getStartingPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Design } from "@/types";
import Link from "next/link";

const MAX_COMPARE = 3;

type DesignCarouselProps = {
  designs: Design[];
  categoryTitle: string;
};

export function DesignCarousel({ designs, categoryTitle }: DesignCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<Design[]>([]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * 360, behavior: "smooth" });
  }, []);

  const toggleCompare = (design: Design) => {
    setSelected((prev) => {
      const exists = prev.some((d) => d._id === design._id);
      if (exists) return prev.filter((d) => d._id !== design._id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, design];
    });
    if (!compareMode) setCompareMode(true);
  };

  return (
    <section className="relative py-10 md:py-16" aria-label={`${categoryTitle} designs`}>
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-5 md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            {designs.length} designs
          </p>
          <h2 className="mt-2 font-display text-3xl text-foreground md:text-4xl">
            Choose a package
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={compareMode ? "default" : "secondary"}
            size="sm"
            onClick={() => {
              setCompareMode((v) => !v);
              if (compareMode) setSelected([]);
            }}
          >
            <Columns2 size={16} />
            {compareMode ? "Exit compare" : "Compare"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Scroll left"
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={18} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Scroll right"
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className={cn(
          "mt-8 flex gap-5 overflow-x-auto px-5 pb-6 md:px-8",
          "snap-x snap-mandatory scroll-px-5 md:scroll-px-8",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
        style={{
          perspective: reduce ? undefined : "1200px",
        }}
      >
        {designs.map((design, index) => (
          <motion.div
            key={design._id}
            className="snap-start"
            style={
              reduce
                ? undefined
                : {
                    transform: `rotateY(${index % 2 === 0 ? -2 : 2}deg)`,
                    transformStyle: "preserve-3d",
                  }
            }
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
          >
            <DesignCard
              design={design}
              compareMode={compareMode}
              selected={selected.some((d) => d._id === design._id)}
              compareDisabled={selected.length >= MAX_COMPARE}
              onToggleCompare={toggleCompare}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/90 backdrop-blur-xl"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:flex-row md:items-start md:px-8">
              <div className="flex flex-1 flex-wrap gap-3">
                {selected.map((design) => (
                  <div
                    key={design._id}
                    className="min-w-[10rem] flex-1 rounded-xl border border-white/10 bg-surface p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-accent">
                          {design.styleTag}
                        </p>
                        <p className="font-display text-lg text-foreground">
                          {design.title}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          From {formatINR(getStartingPrice(design))} ex-GST
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${design.title}`}
                        className="text-muted hover:text-foreground"
                        onClick={() => toggleCompare(design)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <Link
                      href={`/category/${design.categorySlug}/${design.slug}`}
                      className="mt-3 inline-block text-xs text-accent underline-offset-2 hover:underline"
                    >
                      Open →
                    </Link>
                  </div>
                ))}
                {Array.from({ length: MAX_COMPARE - selected.length }).map(
                  (_, i) => (
                    <div
                      key={`empty-${i}`}
                      className="flex min-w-[10rem] flex-1 items-center justify-center rounded-xl border border-dashed border-white/10 p-3 text-xs text-muted"
                    >
                      Select a design
                    </div>
                  ),
                )}
              </div>
              <p className="text-xs text-muted md:max-w-[12rem] md:pt-2">
                Compare up to {MAX_COMPARE} side by side. Starting prices shown
                ex-GST.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
