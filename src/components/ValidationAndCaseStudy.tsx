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
import { submitLead } from "@/lib/submit-lead";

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
      const result = await submitLead({
        type: "pilot_application",
        email: formData.email,
        name: formData.contactName,
        metadata: {
          outletType: formData.outletType,
          stallCount: formData.stallCount,
          startDate: formData.startDate,
          additionalInfo: formData.additionalInfo,
        },
      });

      toast.success(result.message);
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
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-card">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6">
        {/* Quote Card */}
        <Card className="relative mb-6 sm:mb-8 lg:mb-12 p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-accent/30 to-accent/10 border-accent/20">
          <CardContent className="p-0">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="flex-shrink-0 self-center sm:self-start">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Quote className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <blockquote className="text-base sm:text-lg lg:text-xl font-medium text-foreground mb-4 sm:mb-6 leading-relaxed">
                  "Zergo helped a 25-stall food court reduce order processing time by 38% and increase repeat visits by 22% in 3 months."
                </blockquote>
                <footer className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 sm:justify-between">
                  <button
                    onClick={() => setShowCaseModal(true)}
                    className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors underline decoration-dotted underline-offset-4 min-h-[44px] px-2 py-2 touch-manipulation"
                  >
                    — Anonymous Food Court Manager
                  </button>
                  <Badge variant="secondary" className="bg-badge-new-bg text-badge-new-text border-badge-new-text/20 px-3 py-2 text-xs sm:text-sm">
                    Pilot programs now open
                  </Badge>
                </footer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Metrics */}
        <div className="mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 sm:mb-8 text-center text-foreground">
            Key Performance Improvements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {kpiData.map((kpi, index) => (
              <Card key={index} className="p-4 sm:p-6 text-center hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="text-sm sm:text-base font-medium text-muted-foreground mb-3 sm:mb-4">
                    {kpi.metric}
                  </div>
                  <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                    <div className="flex items-center justify-between text-sm sm:text-base">
                      <span className="text-muted-foreground">Before:</span>
                      <span className="font-medium">{kpi.before}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm sm:text-base">
                      <span className="text-muted-foreground">After:</span>
                      <span className="font-semibold">{kpi.after}</span>
                    </div>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-success">
                    {kpi.improvement}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Dialog open={showPilotModal} onOpenChange={setShowPilotModal}>
            <DialogTrigger asChild>
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 min-h-[48px] px-6 sm:px-8 text-base sm:text-lg touch-manipulation"
              >
                <Presentation className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
                Apply for a Pilot
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-md sm:max-w-lg mx-auto max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-lg sm:text-xl">Apply for Pilot Program</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="outlet-type" className="text-sm font-medium">Outlet Type *</Label>
                    <Select value={formData.outletType} onValueChange={(value) => handleInputChange('outletType', value)}>
                      <SelectTrigger className="min-h-[48px] text-base">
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
                    <Label htmlFor="stall-count" className="text-sm font-medium">Number of Stalls/Outlets *</Label>
                    <Select value={formData.stallCount} onValueChange={(value) => handleInputChange('stallCount', value)}>
                      <SelectTrigger className="min-h-[48px] text-base">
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="start-date" className="text-sm font-medium">Preferred Start Date *</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="min-h-[48px] text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-sm font-medium">Contact Name *</Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      className="min-h-[48px] text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="min-h-[48px] text-base"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additional-info" className="text-sm font-medium">Additional Information</Label>
                  <Textarea
                    id="additional-info"
                    placeholder="Tell us about your specific needs or requirements..."
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    rows={4}
                    className="min-h-[48px] text-base resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowPilotModal(false)}
                    className="flex-1 min-h-[48px] text-base touch-manipulation"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 min-h-[48px] text-base touch-manipulation"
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
          <DialogContent className="w-[95vw] max-w-lg sm:max-w-xl mx-auto max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl">Case Study Details</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="bg-muted/50 p-4 sm:p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-base sm:text-lg">Implementation Overview</h4>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Mid-sized urban food court with diverse vendor mix deployed Zergo OS across all 25 stalls over a 6-week rollout period.
                </p>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-base sm:text-lg">Key Results</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base">Unified ordering system across all vendors</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base">Real-time kitchen display integration</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base">Customer loyalty program implementation</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base">Analytics-driven menu optimization</span>
                  </div>
                </div>
              </div>

              <div className="bg-accent/20 p-4 sm:p-6 rounded-lg border border-accent/30">
                <p className="text-sm sm:text-base text-center font-medium leading-relaxed">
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