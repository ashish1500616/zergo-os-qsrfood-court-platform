import AnimatedSection from "@/components/AnimatedSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import FinalCtaFooter from "@/components/FinalCtaFooter";
import HeroSection from "@/components/HeroSection";
import { LeadCaptureSection } from "@/components/LeadCaptureSection";
import LogoMarquee from "@/components/LogoMarquee";
import PricingSection from "@/components/PricingSection";
import ProblemSolution from "@/components/ProblemSolution";
import ProcessAndBenefits from "@/components/ProcessAndBenefits";
import ScrollVideoScrub from "@/components/ScrollVideoScrub";
import SiteNav from "@/components/SiteNav";
import ValidationAndCaseStudy from "@/components/ValidationAndCaseStudy";
import WhoItsFor from "@/components/WhoItsFor";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ExitIntentPopup from "@/components/ExitIntentPopup";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      <header className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <HeroSection />
      </header>

      <AnimatedSection as="div" delay={0.05}>
        <LogoMarquee />
      </AnimatedSection>

      <main className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-24 sm:space-y-28 lg:space-y-32 py-16 sm:py-20 lg:py-24">
        <AnimatedSection>
          <ProblemSolution />
        </AnimatedSection>

        <ScrollVideoScrub />

        <AnimatedSection id="features">
          <FeaturesGrid />
        </AnimatedSection>

        <AnimatedSection>
          <WhoItsFor />
        </AnimatedSection>

        <AnimatedSection>
          <ProcessAndBenefits />
        </AnimatedSection>

        <AnimatedSection>
          <ValidationAndCaseStudy />
        </AnimatedSection>

        <AnimatedSection id="pricing">
          <PricingSection />
        </AnimatedSection>

        <AnimatedSection id="lead-capture">
          <LeadCaptureSection />
        </AnimatedSection>
      </main>

      <div id="about" className="border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <FinalCtaFooter />
        </div>
      </div>

      <FloatingWhatsApp />
      <ExitIntentPopup />
    </div>
  );
}
