"use client";

import { motion, useReducedMotion } from "framer-motion";

import { BeforeAfterSlider } from "@/components/home/before-after-slider";
import type { FeaturedProject } from "@/types/home";
import { cn } from "@/lib/utils";

type FeaturedProjectsProps = {
  projects: FeaturedProject[];
};

const spanClass: Record<FeaturedProject["span"], string> = {
  large: "md:col-span-7 md:row-span-2 min-h-[22rem] md:min-h-[28rem]",
  medium: "md:col-span-5 min-h-[16rem]",
  tall: "md:col-span-5 md:row-span-2 min-h-[20rem]",
};

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const reduce = useReducedMotion();

  return (
    <section className="py-24 md:py-32" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 max-w-xl md:mb-16">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Featured
          </p>
          <h2
            id="featured-heading"
            className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-5xl"
          >
            Spaces, before & after
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Drag the slider on each project to compare the shell with the
            finished Kitosha package.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-12 md:gap-5">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              className={cn(
                "overflow-hidden rounded-2xl border border-white/5 bg-surface",
                spanClass[project.span],
              )}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.6,
                delay: reduce ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="flex h-full flex-col">
                <div className="relative flex-1">
                  <BeforeAfterSlider
                    beforeTone={project.beforeTone}
                    afterTone={project.afterTone}
                    beforeLabel={project.beforeLabel}
                    afterLabel={project.afterLabel}
                    title={project.title}
                    className="rounded-none"
                  />
                </div>
                <div className="border-t border-white/5 p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                    {project.location}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.summary}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
