"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { ClientLogo, Testimonial } from "@/types/home";

type TestimonialsProps = {
  testimonials: Testimonial[];
  logos: ClientLogo[];
};

export function Testimonials({ testimonials, logos }: TestimonialsProps) {
  const reduce = useReducedMotion();
  const marquee = [...logos, ...logos];

  return (
    <section className="border-y border-white/5 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 max-w-xl">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Voices
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl">
            Trusted by operators who ship on time
          </h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.li
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/5 bg-background/40 p-6"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <blockquote className="text-sm leading-relaxed text-foreground/85 md:text-base">
                “{item.quote}”
              </blockquote>
              <footer className="mt-8 border-t border-white/5 pt-4">
                <p className="text-sm text-foreground">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.role}, {item.company}
                </p>
              </footer>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="relative mt-16 overflow-hidden" aria-label="Client logos">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent md:w-28" />

        <div
          className={
            reduce
              ? "flex flex-wrap justify-center gap-8 px-5"
              : "flex w-max animate-marquee gap-12 px-5"
          }
        >
          {marquee.map((logo, index) => (
            <span
              key={`${logo.id}-${index}`}
              className="whitespace-nowrap font-display text-xl tracking-wide text-foreground/25 md:text-2xl"
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
