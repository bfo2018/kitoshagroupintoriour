import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DesignDetailView } from "@/components/design/design-detail-view";
import { RelatedDesigns } from "@/components/design/related-designs";
import {
  getAllDesignPaths,
  getCategoryBySlug,
  getDesignBySlug,
  getRelatedDesigns,
} from "@/lib/data";
import type { CategorySlug } from "@/types";

type PageProps = {
  params: Promise<{ slug: string; design: string }>;
};

export async function generateStaticParams() {
  const paths = await getAllDesignPaths();
  return paths.map((path) => ({
    slug: path.categorySlug,
    design: path.designSlug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug, design: designSlug } = await params;
  const design = await getDesignBySlug(designSlug, slug);
  if (!design) return { title: "Design" };
  return {
    title: design.title,
    description: design.summary,
  };
}

export default async function DesignDetailPage({ params }: PageProps) {
  const { slug, design: designSlug } = await params;
  const category = await getCategoryBySlug(slug as CategorySlug);
  const design = await getDesignBySlug(designSlug, slug);

  if (!category || !design || design.categorySlug !== category.slug) {
    notFound();
  }

  const related = await getRelatedDesigns(category.slug, design.slug);

  return (
    <div className="relative pb-20">
      <div className="mx-auto max-w-7xl px-5 pt-6 md:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/#categories" className="hover:text-accent">
                Categories
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/category/${category.slug}`}
                className="hover:text-accent"
              >
                {category.title}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-foreground">{design.title}</li>
          </ol>
        </nav>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-muted md:px-8">
            Loading design…
          </div>
        }
      >
        <DesignDetailView design={design} />
      </Suspense>
      <RelatedDesigns designs={related} />
    </div>
  );
}
