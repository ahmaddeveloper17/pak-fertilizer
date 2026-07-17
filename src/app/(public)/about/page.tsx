import { AboutHeroSection } from "@/components/site/sections/about-hero-section";
import { AboutCompanySection } from "@/components/site/sections/about-company-section";
import { AboutCoreValuesSection } from "@/components/site/sections/about-core-values-section";
import { AboutFeaturesSection } from "@/components/site/sections/about-features-section";
import { AboutMilestonesSection } from "@/components/site/sections/about-milestones-section";
import { AboutStrengthsSection } from "@/components/site/sections/about-strengths-section";
import { AboutInfoCardsSection } from "@/components/site/sections/about-info-cards-section";
import { AboutPatentsSection } from "@/components/site/sections/about-patents-section";
import { AboutReviewsSection } from "@/components/site/sections/about-reviews-section";
import { AboutTeamSection } from "@/components/site/sections/about-team-section";
import { AboutCTASection } from "@/components/site/sections/about-cta-section";

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutCompanySection />
      <AboutCoreValuesSection />
      <AboutFeaturesSection />
      <AboutMilestonesSection />
      <AboutStrengthsSection />
      <AboutInfoCardsSection />
      <AboutPatentsSection />
      <AboutReviewsSection />
      <AboutTeamSection />
      <AboutCTASection />
    </>
  );
}
