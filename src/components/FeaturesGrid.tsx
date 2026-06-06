"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { revealItem } from "@/components/AnimatedSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { submitLead } from "@/lib/submit-lead";
import SectionHeader from "@/components/SectionHeader";
import { Grid3x2, Component, PanelRightOpen, Columns3Cog, CreditCard } from "lucide-react";

interface Feature {
  id: string;
  title: string;
  description: string;
  hoverDescription: string;
  icon: React.ComponentType<any>;
  benefits: string[];
  ctaText: string;
  iconBg: string;
}

const features: Feature[] = [
  {
    id: "oms",
    title: "Smart Order Management (OMS)",
    description: "Centralized order processing across all channels",
    hoverDescription: "Reduce order errors by 90% with intelligent routing",
    icon: Grid3x2,
    iconBg: "bg-chart-2/10 text-chart-2",
    benefits: [
      "Real-time order synchronization across all platforms",
      "Automated inventory management and low-stock alerts",
      "Smart order routing to optimize kitchen workflow"
    ],
    ctaText: "Request OMS Demo"
  },
  {
    id: "kds",
    title: "AI-Powered KDS",
    description: "Kitchen display system with predictive insights",
    hoverDescription: "Predict prep times using AI for perfect timing",
    icon: Component,
    iconBg: "bg-chart-3/10 text-chart-3",
    benefits: [
      "AI-driven prep time predictions for accurate delivery estimates",
      "Dynamic priority adjustment based on order complexity",
      "Real-time kitchen performance analytics and optimization"
    ],
    ctaText: "Request a KDS Pilot"
  },
  {
    id: "kiosks",
    title: "Self-Ordering Kiosks & Mobile",
    description: "Seamless customer ordering experience",
    hoverDescription: "Increase order values by 20% with smart upselling",
    icon: PanelRightOpen,
    iconBg: "bg-chart-4/10 text-chart-4",
    benefits: [
      "Contactless ordering with personalized recommendations",
      "Built-in upselling algorithms to maximize order value",
      "Multi-language support and accessibility features"
    ],
    ctaText: "Request Kiosk Demo"
  },
  {
    id: "crm",
    title: "Customer Loyalty & CRM",
    description: "Build lasting customer relationships",
    hoverDescription: "Boost repeat visits by 35% with targeted rewards",
    icon: CreditCard,
    iconBg: "bg-chart-5/10 text-chart-5",
    benefits: [
      "Automated loyalty program with personalized rewards",
      "Customer behavior analytics and segmentation",
      "Targeted marketing campaigns with high conversion rates"
    ],
    ctaText: "Request CRM Demo"
  },
  {
    id: "integration",
    title: "Integration Hub",
    description: "Connect with your existing tech stack",
    hoverDescription: "Seamlessly integrates with 200+ restaurant tools",
    icon: Columns3Cog,
    iconBg: "bg-chart-1/10 text-chart-1",
    benefits: [
      "Pre-built connectors for major POS and delivery platforms",
      "Real-time data synchronization across all systems",
      "Custom API support for unique business requirements"
    ],
    ctaText: "Explore Integrations"
  }
];

const softEase = [0.16, 1, 0.3, 1] as const;

interface FormData {
  email: string;
  outletSize: string;
}

export default function FeaturesGrid() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [formData, setFormData] = useState<FormData>({ email: "", outletSize: "" });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCardClick = (feature: Feature) => {
    setSelectedFeature(feature);
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.outletSize) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      const result = await submitLead({
        type: "feature_interest",
        email: formData.email,
        metadata: {
          feature: selectedFeature?.title ?? "unknown",
          outletSize: formData.outletSize,
        },
      });
      toast.success(result.message);
      setFormData({ email: "", outletSize: "" });
      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading && features.length === 0) {
    return (
      <section className="w-full">
        <div className="space-y-4 mb-12">
          <div className="h-8 bg-muted rounded-lg w-48 animate-pulse" />
          <div className="h-5 bg-muted rounded w-96 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 bg-muted rounded-full" />
                <div className="space-y-2">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-full" />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (features.length === 0) {
    return (
      <section className="w-full">
        <div className="text-center py-12">
          <h2 className="text-2xl font-display font-bold mb-4">No Features Available</h2>
          <p className="text-muted-foreground mb-6">
            We're working on bringing you amazing features. Check back soon!
          </p>
          <Button>Contact Support</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      <SectionHeader
        eyebrow="Platform"
        title="Everything you need to run food service at scale"
        description="Six integrated modules — from order intake to kitchen display to loyalty — in one operating system."
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <motion.div
              key={feature.id}
              variants={revealItem}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ duration: 0.35, ease: softEase }}
            >
            <Card
              className="group h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-chart-4/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => handleCardClick(feature)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardClick(feature);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Learn more about ${feature.title}`}
            >
              <CardHeader className="space-y-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${feature.iconBg} transition-colors group-hover:scale-110`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-lg leading-tight group-hover:text-chart-4 transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <p className="text-sm font-medium text-chart-4">
                      {feature.hoverDescription}
                    </p>
                  </div>
                </div>
              </CardHeader>
            </Card>
            </motion.div>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg" aria-describedby="feature-detail-description">
          {selectedFeature && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedFeature.iconBg}`}>
                    <selectedFeature.icon className="w-5 h-5" />
                  </div>
                  {selectedFeature.title}
                </DialogTitle>
                <DialogDescription id="feature-detail-description">
                  {selectedFeature.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Key Benefits:</h4>
                  <ul className="space-y-2">
                    {selectedFeature.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-chart-2 mt-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="outlet-size">Outlet Size</Label>
                      <Select
                        value={formData.outletSize}
                        onValueChange={(value) => handleInputChange("outletSize", value)}
                        required
                      >
                        <SelectTrigger id="outlet-size">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small (1-5 locations)</SelectItem>
                          <SelectItem value="medium">Medium (6-20 locations)</SelectItem>
                          <SelectItem value="large">Large (21+ locations)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading}
                  >
                    {isLoading ? "Submitting..." : selectedFeature.ctaText}
                  </Button>
                </form>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
