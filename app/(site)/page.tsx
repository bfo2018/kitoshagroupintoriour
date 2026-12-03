import { PersonalizedHome } from "@/components/home/personalized-home";
import {
  getCategories,
  getClientLogos,
  getFeaturedProjects,
  getHowItWorks,
  getStats,
  getTestimonials,
} from "@/lib/data";

export default async function HomePage() {
  const [
    categories,
    steps,
    projects,
    stats,
    testimonials,
    logos,
  ] = await Promise.all([
    getCategories(),
    getHowItWorks(),
    getFeaturedProjects(),
    getStats(),
    getTestimonials(),
    getClientLogos(),
  ]);

  return (
    <PersonalizedHome
      categories={categories}
      steps={steps}
      projects={projects}
      stats={stats}
      testimonials={testimonials}
      logos={logos}
    />
  );
}
