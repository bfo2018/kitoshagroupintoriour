import { notFound } from "next/navigation";

import { CategoryHero } from "@/components/category/category-hero";
import { DesignCarousel } from "@/components/category/design-carousel";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { getCategories, getCategoryBySlug, getDesigns } from "@/lib/data";
import type { CategorySlug } from "@/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug as CategorySlug);
  if (!category) return { title: "Category" };
  return {
    title: category.title,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug as CategorySlug);
  if (!category) notFound();

  const designs = await getDesigns(category.slug);

  return (
    <div className="relative pb-28">
      <CategoryHero category={category} />
      <DesignCarousel designs={designs} categoryTitle={category.title} />

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-5 pb-16 md:px-8">
        <p className="max-w-md text-sm text-muted">
          Need a custom count of keys, beds, or seats? Our team will map the
          right package and send a GST-ready quote.
        </p>
        <MagneticButton href="/#start-project">Talk to sales</MagneticButton>
      </div>
    </div>
  );
}
