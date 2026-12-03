import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { PROJECT_CASE_STUDIES } from "@/data/trust-content";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description: `Case studies across hotels, cabins, hospitals and offices — ${SITE.name}.`,
  openGraph: {
    title: `Projects | ${SITE.name}`,
    description: `Case studies across hotels, cabins, hospitals and offices — ${SITE.name}.`,
  },
};

export default function ProjectsPage() {
  return (
    <main className="bg-bg text-text">
      <OrganizationJsonLd />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">
          Case studies
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-tight md:text-6xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted md:text-base">
          Selected packages installed across India. Days-taken and quotes are
          marked as placeholders until client-confirmed.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROJECT_CASE_STUDIES.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-[border-color] duration-200 hover:border-accent"
              >
                <div className="img-frame relative aspect-[16/10] rounded-none border-0 border-b border-border">
                  <Image
                    src={project.afterImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {project.location} · {project.scale}
                  </p>
                  <h2 className="mt-1 font-display text-2xl text-text">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{project.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
