"use client";

import { useState } from "react";
import { Quote, Check, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface PilotFormData {
  outletType: string;
  stallCount: string;
  startDate: string;
  contactName: string;
  email: string;
  additionalInfo: string;
}

export default function ValidationAndCaseStudy() {
  const [showPilotModal, setShowPilotModal] = useState(false);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<PilotFormData>({
    outletType: "",
    stallCount: "",
    startDate: "",
    contactName: "",
    email: "",
    additionalInfo: ""
  });

  const handleInputChange = (field: keyof PilotFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    if (!formData.outletType || !formData.stallCount || !formData.startDate || !formData.contactName || !formData.email) {
      toast.error("Please fill in all required fields");
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success("Pilot application submitted successfully! We'll contact you within 2 business days.");
      setShowPilotModal(false);
      setFormData({
        outletType: "",
        stallCount: "",
        startDate: "",
        contactName: "",
        email: "",
        additionalInfo: ""
      });
    } catch (error) {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const kpiData = [
    { metric: "Order Processing Time", before: "4.2 min", after: "2.6 min", improvement: "-38%" },
    { metric: "Repeat Visit Rate", before: "31%", after: "53%", improvement: "+22%" },
    { metric: "Peak Hour Efficiency", before: "67%", after: "89%", improvement: "+22%" }
  ];

  return (
    <section className="w-full py-16 bg-card">
      <div className="container max-w-4xl mx-auto px-6">
        {/* Quote Card */}
        <Card className="relative mb-8 p-8 bg-gradient-to-br from-accent/30 to-accent/10 border-accent/20">
          <CardContent className="p-0">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Quote className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="flex-1">
                <blockquote className="text-lg font-medium text-foreground mb-4 leading-relaxed">
                  "Zergo helped a 25-stall food court reduce order processing time by 38% and increase repeat visits by 22% in 3 months."
                </blockquote>
                <footer className="flex items-center justify-between">
                  <button
                    onClick={() => setShowCaseModal(true)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
                  >
                    — Anonymous Food Court Manager
                  </button>
                  <Badge variant="secondary" className="bg-badge-new-bg text-badge-new-text border-badge-new-text/20">
                    Pilot programs now open
                  </Badge>
                </footer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Metrics */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-6 text-center text-foreground">Key Performance Improvements</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {kpiData.map((kpi, index) => (
              <Card key={index} className="p-4 text-center">
                <CardContent className="p-0">
                  <div className="text-sm text-muted-foreground mb-2">{kpi.metric}</div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Before: {kpi.before}</span>
                    <span className="text-sm font-medium">After: {kpi.after}</span>
                  </div>
                  <div className="text-lg font-bold text-success">{kpi.improvement}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Dialog open={showPilotModal} onOpenChange={setShowPilotModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Presentation className="h-5 w-5 mr-2" />
                Apply for a Pilot
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Apply for Pilot Program</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="outlet-type">Outlet Type *</Label>
                  <Select value={formData.outletType} onValueChange={(value) => handleInputChange('outletType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select outlet type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="food-court">Food Court</SelectItem>
                      <SelectItem value="mall">Shopping Mall</SelectItem>
                      <SelectItem value="restaurant">Restaurant Chain</SelectItem>
                      <SelectItem value="cafe">Cafe</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stall-count">Number of Stalls/Outlets *</Label>
                  <Select value={formData.stallCount} onValueChange={(value) => handleInputChange('stallCount', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select count" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5</SelectItem>
                      <SelectItem value="6-15">6-15</SelectItem>
                      <SelectItem value="16-30">16-30</SelectItem>
                      <SelectItem value="31-50">31-50</SelectItem>
                      <SelectItem value="50+">50+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="start-date">Preferred Start Date *</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-name">Contact Name *</Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.contactName}
                    onChange={(e) => handleInputChange('contactName', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additional-info">Additional Information</Label>
                  <Textarea
                    id="additional-info"
                    placeholder="Tell us about your specific needs or requirements..."
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowPilotModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Case Study Modal */}
        <Dialog open={showCaseModal} onOpenChange={setShowCaseModal}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Case Study Details</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Implementation Overview</h4>
                <p className="text-sm text-muted-foreground">
                  Mid-sized urban food court with diverse vendor mix deployed Zergo OS across all 25 stalls over a 6-week rollout period.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span className="text-sm">Unified ordering system across all vendors</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span className="text-sm">Real-time kitchen display integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span className="text-sm">Customer loyalty program implementation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span className="text-sm">Analytics-driven menu optimization</span>
                </div>
              </div>

              <div className="bg-accent/20 p-4 rounded-lg border border-accent/30">
                <p className="text-sm text-center font-medium">
                  Ready to see similar results? Apply for our pilot program to get started.
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}