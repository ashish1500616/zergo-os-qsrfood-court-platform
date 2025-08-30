"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  // Handle escape key and body scroll lock
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    
    // Smooth scroll to section
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navigationLinks = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#about", label: "About" },
    { href: "/careers", label: "Careers" },
  ];

  return (
    <div className="lg:hidden">
      {/* Mobile Menu Button */}
      <button
        className="h-11 w-11 p-0 rounded-md transition-all duration-200 hover:bg-accent active:bg-accent/80 flex items-center justify-center touch-manipulation"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <div className="relative h-5 w-5">
          <Menu 
            className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-180 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X 
            className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-180 scale-0 opacity-0"
            }`}
          />
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm transform bg-card border-l border-border shadow-2xl transition-all duration-300 ease-out lg:hidden ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-4 min-h-[60px]">
            <h2 id="mobile-menu-title" className="text-lg font-display font-semibold text-foreground">
              Navigation Menu
            </h2>
            <button
              className="h-11 w-11 p-0 rounded-md hover:bg-accent active:bg-accent/80 flex items-center justify-center touch-manipulation focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Content */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            {/* Navigation Links */}
            <nav className="space-y-3" role="navigation" aria-label="Mobile navigation">
              {navigationLinks.map((link, index) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex w-full items-center justify-start rounded-lg px-4 py-4 min-h-[48px] text-left text-base font-medium text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground active:scale-[0.98] active:bg-accent/80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 touch-manipulation"
                  tabIndex={isOpen ? 0 : -1}
                  style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}
                >
                  <span className="flex-1">{link.label}</span>
                  <span className="text-muted-foreground ml-2">→</span>
                </button>
              ))}
            </nav>
            
            {/* Divider */}
            <div className="my-6 h-px bg-border" />
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                className="w-full justify-start rounded-lg px-4 py-4 text-base font-medium transition-all duration-200 hover:bg-secondary active:scale-[0.98] text-left"
                onClick={() => {
                  setIsOpen(false);
                  // Handle login navigation
                }}
              >
                Log in
              </button>
              
              <button
                className="w-full rounded-lg px-4 py-4 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] focus:ring-2 focus:ring-ring focus:ring-offset-2"
                onClick={() => {
                  setIsOpen(false);
                  // Handle get started navigation
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}