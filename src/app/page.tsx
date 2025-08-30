import Link from "next/link";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/HeroSection";
import ProblemSolution from "@/components/ProblemSolution";
import FeaturesGrid from "@/components/FeaturesGrid";
import WhoItsFor from "@/components/WhoItsFor";
import ProcessAndBenefits from "@/components/ProcessAndBenefits";
import ValidationAndCaseStudy from "@/components/ValidationAndCaseStudy";
import PricingSection from "@/components/PricingSection";
import FinalCtaFooter from "@/components/FinalCtaFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-display font-bold text-foreground">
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
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-sm">
                Log in
              </Button>
              <Button size="sm" className="text-sm bg-primary hover:bg-primary/90">
                Get started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="container mx-auto px-6 py-8 space-y-16 lg:space-y-24 max-w-7xl">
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
      <div className="container mx-auto px-6 max-w-7xl">
        <FinalCtaFooter />
      </div>
    </div>
  );
}