import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { PROJECT_CASE_STUDIES } from "@/data/trust-content";
import { SITE } from "@/lib/constants";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECT_CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.summary,
      images: [project.afterImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECT_CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="bg-bg text-text">
      <OrganizationJsonLd />
      <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-20">
        <Link
          href="/projects"
          className="text-xs uppercase tracking-[0.16em] text-muted hover:text-text"
        >
          ← Projects
        </Link>
        <h1 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {project.location} · {project.scale} · {project.daysTaken}
        </p>

        <div className="img-frame relative mt-8 aspect-[16/9]">
          <Image
            src={project.afterImage}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-text">
          {project.summary}
        </p>

        <blockquote className="mt-8 border-l-2 border-accent pl-4 text-sm italic text-muted">
          “{project.quote}”
        </blockquote>

        <h2 className="mt-10 font-display text-2xl text-text">Items supplied</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.items.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-text"
            >
              {item}
            </li>
          ))}
        </ul>

        <Link
          href={`/category/${project.categorySlug}`}
          className="mt-10 inline-flex text-sm text-text underline-offset-4 hover:underline"
        >
          Browse {project.categorySlug} packages →
        </Link>
      </article>
    </main>
  );
}
