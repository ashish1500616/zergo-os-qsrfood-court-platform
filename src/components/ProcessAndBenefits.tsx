"use client";

import { useState, useEffect } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { submitLead } from "@/lib/submit-lead";
import { Workflow, Check, BadgeCheck, ChevronsRight } from "lucide-react";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  details: string[];
}

interface Benefit {
  text: string;
  metric?: string;
}

const processSteps: ProcessStep[] = [
  {
    id: "onboard",
    title: "Onboard",
    description: "Quick setup & integration",
    details: [
      "POS system integration (Square, Toast, Clover)",
      "Kitchen display setup",
      "Staff mobile app configuration",
      "Initial menu sync & testing"
    ]
  },
  {
    id: "operate",
    title: "Operate",
    description: "Smart queue management",
    details: [
      "Real-time order tracking",
      "Dynamic wait time predictions",
      "Automated customer notifications",
      "Kitchen workflow optimization"
    ]
  },
  {
    id: "optimize",
    title: "Optimize",
    description: "Data-driven improvements",
    details: [
      "Performance analytics dashboard",
      "Peak time staffing insights",
      "Menu item preparation optimization",
      "Customer satisfaction tracking"
    ]
  }
];

const benefits: Benefit[] = [
  { text: "Reduce customer wait times", metric: "by 40%" },
  { text: "Increase order accuracy", metric: "to 99.2%" },
  { text: "Boost customer satisfaction scores", metric: "+35%" },
  { text: "Improve kitchen efficiency", metric: "25% faster" },
  { text: "Reduce food waste from over-preparation", metric: "15% less" },
  { text: "Increase staff productivity", metric: "20% gain" },
  { text: "Higher customer retention rates", metric: "+28%" },
  { text: "Real-time visibility into operations" }
];

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

function AnimatedCounter({ end, duration = 2000, suffix = "" }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("counter-trigger");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [isInView]);

  useEffect(() => {
    if (!isInView) return;

    const startTime = Date.now();
    const startValue = 0;

    const updateCount = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(startValue + (end - startValue) * easeOutProgress);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, end, duration]);

  return (
    <span className="font-bold text-primary">
      {count}{suffix}
    </span>
  );
}

export default function ProcessAndBenefits() {
  const [activeStep, setActiveStep] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.company) {
      toast.error("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitLead({
        type: "pilot",
        email: formData.email,
        name: formData.name,
        company: formData.company,
        message: formData.message,
      });

      toast.success(result.message);
      setIsDialogOpen(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      toast.error("Failed to submit pilot request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-card rounded-lg p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
            How It Works & Expected Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From setup to optimization, see the complete journey and measurable results
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Process Timeline */}
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent rounded-lg">
                  <Workflow className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold">Implementation Process</h3>
              </div>

              {/* Timeline */}
              <div className="space-y-6">
                {processSteps.map((step, index) => (
                  <div key={step.id} className="relative">
                    {/* Connection Line */}
                    {index < processSteps.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-8 bg-border"></div>
                    )}
                    
                    {/* Step */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 relative">
                        <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-display font-semibold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => setActiveStep(activeStep === step.id ? "" : step.id)}
                          className="w-full text-left group"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">
                                {step.title}
                              </h4>
                              <p className="text-muted-foreground">
                                {step.description}
                              </p>
                            </div>
                            <ChevronsRight 
                              className={`h-4 w-4 text-muted-foreground transition-transform ${
                                activeStep === step.id ? 'rotate-90' : ''
                              }`} 
                            />
                          </div>
                        </button>
                        
                        {/* Expandable Details */}
                        {activeStep === step.id && (
                          <div className="mt-4 p-4 bg-secondary rounded-lg border">
                            <ul className="space-y-2">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm">
                                  <Check className="h-4 w-4 text-chart-2 mt-0.5 flex-shrink-0" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Benefits */}
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-success-soft rounded-lg">
                  <BadgeCheck className="h-5 w-5 text-success" />
                </div>
                <h3 className="text-xl font-display font-semibold">Expected Outcomes</h3>
              </div>

              {/* Performance Metric Teaser */}
              <div id="counter-trigger" className="mb-8 p-6 bg-gradient-to-r from-accent to-success-soft rounded-lg border">
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-primary mb-2">
                    <AnimatedCounter end={40} suffix="%" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Average reduction in customer wait times
                  </p>
                </div>
              </div>

              {/* Benefits Checklist */}
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="flex-shrink-0 w-5 h-5 bg-success rounded-full flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="text-foreground">{benefit.text}</span>
                      {benefit.metric && (
                        <span className="ml-2 px-2 py-1 bg-success-soft text-success text-sm rounded-full font-medium">
                          {benefit.metric}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start a Pilot
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Start Your Pilot Program</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about your restaurant</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Number of locations, daily orders, current challenges..."
                      rows={3}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Pilot Request"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
}