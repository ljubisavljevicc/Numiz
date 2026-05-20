import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { AITeaserSection } from "@/components/landing/AITeaserSection";
import { FeaturedCurrencies } from "@/components/landing/FeaturedCurrencies";
import { CTASection } from "@/components/landing/CTASection";
import { PageTransition } from "@/components/layout/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <FeaturedCurrencies />
      <StatsSection />
      <FeaturesSection />
      <AITeaserSection />
      <CTASection />
    </PageTransition>
  );
}
