"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Contact, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { submitLead } from "@/lib/submit-lead";

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export default function FinalCtaFooter() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [accessModalOpen, setAccessModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [demoForm, setDemoForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [accessForm, setAccessForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [contactForm, setContactForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.name || !demoForm.email || !demoForm.company) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const result = await submitLead({
        type: "demo",
        email: demoForm.email,
        name: demoForm.name,
        company: demoForm.company,
        message: demoForm.message,
        metadata: { source: "footer_cta" },
      });
      toast.success(result.message);
      setDemoModalOpen(false);
      setDemoForm({ name: "", email: "", company: "", message: "" });
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  const handleAccessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessForm.name || !accessForm.email || !accessForm.company) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const result = await submitLead({
        type: "early_access",
        email: accessForm.email,
        name: accessForm.name,
        company: accessForm.company,
        message: accessForm.message,
      });
      toast.success(result.message);
      setAccessModalOpen(false);
      setAccessForm({ name: "", email: "", company: "", message: "" });
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const result = await submitLead({
        type: "contact",
        email: contactForm.email,
        name: contactForm.name,
        company: contactForm.company,
        message: contactForm.message,
        metadata: { source: "footer_contact" },
      });
      toast.success(result.message);
      setContactModalOpen(false);
      setContactForm({ name: "", email: "", company: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="w-full">
      {/* Final CTA Section */}
      <section className="bg-card rounded-3xl p-8 md:p-12 mb-16 border border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Ready to Power Your Food Business with Zergo?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the future of restaurant technology. Book a personalized demo or request early access to Zergo OS.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={demoModalOpen} onOpenChange={setDemoModalOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white px-8 py-3 text-lg">
                  Book a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Book Your Demo</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="demo-name">Name *</Label>
                    <Input
                      id="demo-name"
                      value={demoForm.name}
                      onChange={(e) => setDemoForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="demo-email">Email *</Label>
                    <Input
                      id="demo-email"
                      type="email"
                      value={demoForm.email}
                      onChange={(e) => setDemoForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="demo-company">Company *</Label>
                    <Input
                      id="demo-company"
                      value={demoForm.company}
                      onChange={(e) => setDemoForm(prev => ({ ...prev, company: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="demo-message">Tell us about your business</Label>
                    <Textarea
                      id="demo-message"
                      value={demoForm.message}
                      onChange={(e) => setDemoForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Number of locations, current challenges, etc."
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Book Demo
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={accessModalOpen} onOpenChange={setAccessModalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg" className="border-2 hover:bg-accent px-8 py-3 text-lg">
                  Request Early Access
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Request Early Access</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAccessSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="access-name">Name *</Label>
                    <Input
                      id="access-name"
                      value={accessForm.name}
                      onChange={(e) => setAccessForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="access-email">Email *</Label>
                    <Input
                      id="access-email"
                      type="email"
                      value={accessForm.email}
                      onChange={(e) => setAccessForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="access-company">Company *</Label>
                    <Input
                      id="access-company"
                      value={accessForm.company}
                      onChange={(e) => setAccessForm(prev => ({ ...prev, company: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="access-message">Why are you interested in Zergo OS?</Label>
                    <Textarea
                      id="access-message"
                      value={accessForm.message}
                      onChange={(e) => setAccessForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell us about your current needs and challenges"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Request Access
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Zergo */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-display font-semibold mb-4">About Zergo</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Zergo OS is the all-in-one operating system for modern restaurants. We unify POS, kitchen management, inventory, staff scheduling, customer engagement, and analytics into one seamless platform. Built for multi-location operators who demand efficiency, insights, and growth.
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://linkedin.com/company/zergo"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-lg font-display font-semibold mb-4">Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/careers" className="text-muted-foreground hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-display font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
                    <DialogTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground transition-colors flex items-center">
                        <Contact className="h-4 w-4 mr-1" />
                        Contact Us
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Contact Us</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="contact-name">Name *</Label>
                          <Input
                            id="contact-name"
                            value={contactForm.name}
                            onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="contact-email">Email *</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            value={contactForm.email}
                            onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="contact-company">Company</Label>
                          <Input
                            id="contact-company"
                            value={contactForm.company}
                            onChange={(e) => setContactForm(prev => ({ ...prev, company: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label htmlFor="contact-message">Message *</Label>
                          <Textarea
                            id="contact-message"
                            value={contactForm.message}
                            onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                            required
                            placeholder="How can we help you?"
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Send Message
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </li>
                <li>
                  <a href="mailto:hello@zergo.com" className="text-muted-foreground hover:text-foreground transition-colors">
                    hello&#64;zergo.com
                  </a>
                </li>
                <li>
                  <a href="tel:+1-555-0123" className="text-muted-foreground hover:text-foreground transition-colors">
                    (555) 012-3456
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom section */}
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm font-display font-medium">
                Zergo OS — Powering the Future of Dining.
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}