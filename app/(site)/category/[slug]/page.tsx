import { notFound } from "next/navigation";

import { CategoryHero } from "@/components/category/category-hero";
import { DesignCarousel } from "@/components/category/design-carousel";
import { WhatsIncluded } from "@/components/category/whats-included";
import { OrderJourney } from "@/components/journey/order-journey";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { estimateDelivery } from "@/lib/delivery";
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
  const sample = designs[0];
  const journeySteps = estimateDelivery(
    (sample?.furniture ?? []).map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      leadTimeDays: item.leadTimeDays,
    })),
    category.slug,
    "metro",
  ).steps;

  return (
    <div className="relative pb-10 md:pb-12">
      <CategoryHero category={category} />
      <DesignCarousel designs={designs} categoryTitle={category.title} />
      <WhatsIncluded slug={category.slug} />

      <OrderJourney
        title={`How ${category.shortTitle} packages ship`}
        subtitle="Typical timeline for this category after advance payment — confirmed in your quotation."
        steps={journeySteps}
        compact
      />

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-5 pb-8 md:px-8">
        <p className="max-w-md text-sm text-muted">
          Need a custom count of keys, beds, or seats? Our team will map the
          right package and send a GST-ready quote.
        </p>
        <MagneticButton href="/#start-project">Talk to sales</MagneticButton>
      </div>
    </div>
  );
}
