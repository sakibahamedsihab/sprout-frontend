import { HeroCarousel } from "@/components/home/HeroCarousel";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { PlantCategories } from "@/components/home/PlantCategories";
import { StatsSection } from "@/components/home/StatsSection";
import { PlantDoctorCTA } from "@/components/home/PlantDoctorCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { HowItWorks } from "@/components/home/HowItWorks";
import { BlogHighlights } from "@/components/home/BlogHighlights";
import { NewsletterSignup } from "@/components/home/NewsletterSignup";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroCarousel />
      <FeaturedListings />
      <PlantCategories />
      <StatsSection />
      <PlantDoctorCTA />
      <Testimonials />
      <HowItWorks />
      <BlogHighlights />
      <NewsletterSignup />
    </div>
  );
}
