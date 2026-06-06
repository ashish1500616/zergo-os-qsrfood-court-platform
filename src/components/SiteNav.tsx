"use client";

import Link from "next/link";
import { toast } from "sonner";
import MobileNavigation from "@/components/MobileNavigation";
import { Button } from "@/components/ui/button";

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

export default function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-display font-bold text-foreground tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
              Z
            </span>
            <span className="text-lg sm:text-xl">Zergo OS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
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

          <div className="flex items-center gap-2">
            <div className="md:hidden">
              <MobileNavigation />
            </div>
            <button
              onClick={() =>
                toast.info("Login portal coming soon", {
                  description: "Contact us to get early access to Zergo OS.",
                })
              }
              className="hidden sm:inline-flex text-sm px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </button>
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => scrollToSection("lead-capture")}
            >
              Get started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
