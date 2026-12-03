"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef } from "react";

import { formatIndianNumber } from "@/lib/format";
import type { StatCounter } from "@/types/home";

type WhyUsProps = {
  stats: StatCounter[];
};

function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 60,
    damping: 20,
    mass: 0.8,
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(reduce ? value : value);
    }
  }, [inView, motionValue, reduce, value]);

  useEffect(() => {
    if (reduce) {
      if (ref.current) {
        ref.current.textContent = `${prefix}${formatIndianNumber(value)}${suffix}`;
      }
      return;
    }

    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${formatIndianNumber(latest)}${suffix}`;
      }
    });
    return unsubscribe;
  }, [prefix, reduce, spring, suffix, value]);

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
}

export function WhyUs({ stats }: WhyUsProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 md:py-32" aria-labelledby="why-us-heading">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(200,169,106,0.1), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Why Kitosha
          </p>
          <h2
            id="why-us-heading"
            className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl"
          >
            Built for scale across India
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Fixed packages, clear GST-ready pricing, and delivery that respects
            opening dates.
          </p>
        </div>

        <ul className="mt-16 grid gap-10 sm:grid-cols-3 md:mt-20 md:gap-6">
          {stats.map((stat, index) => (
            <motion.li
              key={stat.id}
              className="text-center"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
            >
              <p className="font-display text-5xl tracking-tight text-accent md:text-6xl">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="mt-3 text-sm text-muted">{stat.label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
