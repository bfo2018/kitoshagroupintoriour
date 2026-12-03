import Image from "next/image";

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
  return (
    <section className="py-24 md:py-32" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 max-w-xl scroll-reveal md:mb-16">
          <p className="text-xs uppercase tracking-[0.24em] text-text">
            Featured
          </p>
          <h2
            id="featured-heading"
            className="mt-3 font-display text-3xl tracking-tight text-text md:text-5xl"
          >
            Spaces, before & after
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Real packages installed for hotels, cabins, hospitals, and
            workplaces.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-12 md:gap-5">
          {projects.map((project) => {
            const hasBefore = Boolean(project.beforeImage);
            const hasAfter = Boolean(project.afterImage);
            const showSlider = hasBefore && hasAfter;

            return (
              <li
                key={project.id}
                className={cn(
                  "scroll-reveal overflow-hidden rounded-2xl border border-border bg-card",
                  spanClass[project.span],
                )}
              >
                <div className="flex h-full flex-col">
                  <div className="relative flex-1">
                    {showSlider ? (
                      <BeforeAfterSlider
                        beforeTone={project.beforeTone}
                        afterTone={project.afterTone}
                        beforeLabel={project.beforeLabel}
                        afterLabel={project.afterLabel}
                        beforeImage={project.beforeImage}
                        afterImage={project.afterImage}
                        title={project.title}
                        className="rounded-none"
                      />
                    ) : (
                      <div className="img-frame relative h-full min-h-[16rem] rounded-none border-0">
                        {hasAfter ? (
                          <Image
                            src={project.afterImage!}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                          />
                        ) : (
                          <div
                            className="absolute inset-0"
                            style={{ background: project.afterTone }}
                            aria-hidden
                          />
                        )}
                        <div className="scrim absolute inset-x-0 bottom-0 h-1/3" />
                        <span className="absolute bottom-4 right-4 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-text backdrop-blur-sm">
                          {project.afterLabel}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="border-t border-border p-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      {project.location}
                    </p>
                    <h3 className="mt-1 font-display text-xl text-text">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{project.summary}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
