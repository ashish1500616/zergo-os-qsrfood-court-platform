import FeaturesGrid from "@/components/FeaturesGrid";
import FinalCtaFooter from "@/components/FinalCtaFooter";
import HeroSection from "@/components/HeroSection";
import PricingSection from "@/components/PricingSection";
import ProblemSolution from "@/components/ProblemSolution";
import ProcessAndBenefits from "@/components/ProcessAndBenefits";
import ValidationAndCaseStudy from "@/components/ValidationAndCaseStudy";
import WhoItsFor from "@/components/WhoItsFor";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-4 lg:py-5">
          <div className="flex items-center justify-between min-h-[44px]">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-foreground py-2 px-1 -mx-1 rounded-md hover:bg-accent/50 transition-colors touch-manipulation">
                Zergo OS
              </Link>
            </div>

            {/* Center Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#pricing"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="/careers"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Careers
              </Link>
            </div>

            {/* Right CTAs */}
            <div className="flex items-center gap-2 lg:gap-3">
              <button className="text-sm px-4 lg:px-5 py-3 min-h-[44px] text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-md transition-colors touch-manipulation">
                Log in
              </button>
              <button className="text-sm px-4 lg:px-5 py-3 min-h-[44px] bg-primary text-primary-foreground rounded-md hover:bg-primary/90 active:bg-primary/80 transition-colors touch-manipulation">
                Get started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 space-y-12 sm:space-y-16 lg:space-y-24 max-w-7xl">
        {/* Hero Section */}
        <section>
          <HeroSection />
        </section>

        {/* Problem → Solution */}
        <section>
          <ProblemSolution />
        </section>

        {/* Features Grid */}
        <section id="features">
          <FeaturesGrid />
        </section>

        {/* Who It's For */}
        <section>
          <WhoItsFor />
        </section>

        {/* How It Works + Benefits */}
        <section>
          <ProcessAndBenefits />
        </section>

        {/* Validation / Case Study */}
        <section>
          <ValidationAndCaseStudy />
        </section>

        {/* Pricing */}
        <section id="pricing">
          <PricingSection />
        </section>
      </main>

      {/* Final CTA + Footer */}
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <FinalCtaFooter />
      </div>
    </div>
  );
}