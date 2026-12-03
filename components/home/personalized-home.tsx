"use client";

import { CategorySelector } from "@/components/home/category-selector";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { WhyUs } from "@/components/home/why-us";
import { OrderJourney } from "@/components/journey/order-journey";
import { PersonalizationProvider } from "@/components/providers/personalization-provider";
import type { Category } from "@/types";
import type {
  ClientLogo,
  FeaturedProject,
  HowItWorksStep,
  StatCounter,
  Testimonial,
} from "@/types/home";

type PersonalizedHomeProps = {
  categories: Category[];
  steps: HowItWorksStep[];
  projects: FeaturedProject[];
  stats: StatCounter[];
  testimonials: Testimonial[];
  logos: ClientLogo[];
};

export function PersonalizedHome({
  categories,
  steps,
  projects,
  stats,
  testimonials,
  logos,
}: PersonalizedHomeProps) {
  return (
    <PersonalizationProvider categories={categories}>
      <div className="relative">
        <Hero />
        <CategorySelector categories={categories} />
        <OrderJourney compact />
        <HowItWorks steps={steps} />
        <FeaturedProjects projects={projects} />
        <WhyUs stats={stats} />
        <Testimonials testimonials={testimonials} logos={logos} />
        <FinalCta categories={categories} />
      </div>
    </PersonalizationProvider>
  );
}
