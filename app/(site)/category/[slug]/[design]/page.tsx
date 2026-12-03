import Link from "next/link";
import { notFound } from "next/navigation";

import { DesignDetailView } from "@/components/design/design-detail-view";
import { RelatedDesigns } from "@/components/design/related-designs";
import { OrderJourney } from "@/components/journey/order-journey";
import { estimateDelivery } from "@/lib/delivery";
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
  const journeySteps = estimateDelivery(
    design.furniture.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      leadTimeDays: item.leadTimeDays,
    })),
    design.categorySlug,
    "metro",
  ).steps;

  return (
    <div className="relative pb-24 md:pb-8">
      <div className="mx-auto max-w-[1600px] px-4 pt-3 sm:px-6 md:px-8 md:pt-4 xl:px-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/#categories"
                prefetch={false}
                className="hover:text-text"
              >
                Categories
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/category/${category.slug}`}
                className="hover:text-text"
              >
                {category.title}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-text">{design.title}</li>
          </ol>
        </nav>
      </div>

      <DesignDetailView design={design} />
      <OrderJourney
        title={`Journey for ${design.title}`}
        subtitle="Personalised from this package’s items — updates further when you change quantities in the cost panel."
        steps={journeySteps}
        compact
      />
      <RelatedDesigns designs={related} />
    </div>
  );
}
