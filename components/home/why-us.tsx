"use client";

import { useEffect, useRef, useState } from "react";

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
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {prefix}
      {formatIndianNumber(display)}
      {suffix}
    </span>
  );
}

export function WhyUs({ stats }: WhyUsProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32" aria-labelledby="why-us-heading">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl scroll-reveal text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-text">
            Why Kitosha
          </p>
          <h2
            id="why-us-heading"
            className="mt-3 font-display text-3xl tracking-tight text-text md:text-5xl"
          >
            Built for scale across India
          </h2>
        </div>

        <ul className="mt-16 grid gap-10 sm:grid-cols-3 md:mt-20">
          {stats.map((stat) => (
            <li key={stat.id} className="scroll-reveal text-center">
              <p className="font-display text-5xl tracking-tight text-text md:text-6xl">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="mt-3 text-sm text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
