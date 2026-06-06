"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Columns4, SquareUser, Component } from "lucide-react";
import { toast } from "sonner";
import { submitLead } from "@/lib/submit-lead";

interface PersonaData {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
  ctaText: string;
}

const personas: PersonaData[] = [
  {
    id: "food-courts",
    title: "Food Courts",
    description: "Centralized ordering across all vendors",
    tags: ["Multi-vendor", "Central reporting", "Queue management"],
    icon: Columns4,
    ctaText: "Learn more"
  },
  {
    id: "qsr-chains",
    title: "QSR Chains",
    description: "Streamlined operations at scale",
    tags: ["Multi-location", "Brand consistency", "Analytics"],
    icon: Component,
    ctaText: "Start a pilot"
  },
  {
    id: "independent-cafes",
    title: "Independent Cafés",
    description: "Simple setup, powerful features",
    tags: ["Easy integration", "Customer insights", "Cost-effective"],
    icon: SquareUser,
    ctaText: "Learn more"
  }
];

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
  persona: string;
}

export default function WhoItsFor() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    message: "",
    persona: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await submitLead({
        type: "persona_contact",
        email: formData.email,
        name: formData.name,
        company: formData.company,
        message: formData.message,
        metadata: { persona: formData.persona },
      });

      toast.success(result.message);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
        persona: ""
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const openDrawer = (personaId: string) => {
    setFormData(prev => ({ ...prev, persona: personaId }));
  };

  return (
    <section className="w-full bg-card rounded-lg p-8 md:p-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
          Who It's For
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {personas.map((persona) => {
          const IconComponent = persona.icon;
          return (
            <Card 
              key={persona.id}
              className="group transition-all duration-200 hover:scale-[1.02] hover:shadow-lg border border-border bg-card"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>
                <CardTitle className="text-xl font-display font-bold">
                  {persona.title}
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {persona.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-6">
                  {persona.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Drawer>
                  <DrawerTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full"
                      onClick={() => openDrawer(persona.id)}
                      aria-label={`Learn more about ${persona.title} solutions`}
                    >
                      {persona.ctaText}
                    </Button>
                  </DrawerTrigger>
                  
                  <DrawerContent className="max-w-md mx-auto">
                    <DrawerHeader>
                      <DrawerTitle className="font-display">
                        Get Started with {persona.title}
                      </DrawerTitle>
                      <DrawerDescription>
                        Tell us about your needs and we'll help you get started.
                      </DrawerDescription>
                    </DrawerHeader>
                    
                    <form onSubmit={handleSubmit} className="p-6 pt-0 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`name-${persona.id}`}>Name *</Label>
                          <Input
                            id={`name-${persona.id}`}
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            required
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`email-${persona.id}`}>Email *</Label>
                          <Input
                            id={`email-${persona.id}`}
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                            placeholder="you@company.com"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`company-${persona.id}`}>Company</Label>
                        <Input
                          id={`company-${persona.id}`}
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          placeholder="Your company name"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`message-${persona.id}`}>Tell us about your needs</Label>
                        <Textarea
                          id={`message-${persona.id}`}
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="What challenges are you facing? How can we help?"
                          rows={3}
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Get in Touch"}
                      </Button>
                    </form>
                  </DrawerContent>
                </Drawer>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}