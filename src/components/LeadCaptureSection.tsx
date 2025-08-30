"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Download, Phone, Loader2, ExternalLink, X } from "lucide-react";
import { toast } from "sonner";

// Form schemas
const callbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
});

const brochureSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type CallbackFormData = z.infer<typeof callbackSchema>;
type BrochureFormData = z.infer<typeof brochureSchema>;

interface LeadCaptureState {
  isSubmittingCallback: boolean;
  isSubmittingBrochure: boolean;
  showCalendly: boolean;
  brochureDownloaded: boolean;
}

export const LeadCaptureSection = () => {
  const [state, setState] = useState<LeadCaptureState>({
    isSubmittingCallback: false,
    isSubmittingBrochure: false,
    showCalendly: false,
    brochureDownloaded: false,
  });

  // Callback form
  const callbackForm = useForm<CallbackFormData>({
    resolver: zodResolver(callbackSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  // Brochure form
  const brochureForm = useForm<BrochureFormData>({
    resolver: zodResolver(brochureSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleCallbackSubmit = async (data: CallbackFormData) => {
    setState(prev => ({ ...prev, isSubmittingCallback: true }));
    
    try {
      const response = await fetch("/api/callback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit callback request");
      }

      toast.success("Callback requested! We'll reach out within 24 hours.");
      callbackForm.reset();
    } catch (error) {
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setState(prev => ({ ...prev, isSubmittingCallback: false }));
    }
  };

  const handleBrochureSubmit = async (data: BrochureFormData) => {
    setState(prev => ({ ...prev, isSubmittingBrochure: true }));
    
    try {
      const response = await fetch("/api/brochure", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit brochure request");
      }

      const result = await response.json();
      
      if (result.downloadUrl) {
        window.open(result.downloadUrl, "_blank");
      }
      
      toast.success("Brochure sent to your email!");
      setState(prev => ({ ...prev, brochureDownloaded: true }));
      brochureForm.reset();
    } catch (error) {
      toast.error("Failed to send brochure. Please try again.");
    } finally {
      setState(prev => ({ ...prev, isSubmittingBrochure: false }));
    }
  };

  const toggleCalendly = () => {
    setState(prev => ({ ...prev, showCalendly: !prev.showCalendly }));
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold mb-4">
            Ready to Get Started with Zergo?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose how you'd like to learn more about our restaurant technology platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendly Booking Demo Section */}
          <Card className="border border-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-display">Book a Demo with Zergo</CardTitle>
              <p className="text-muted-foreground">
                Schedule a free consultation with our team and see Zergo in action.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <a
                href="https://calendly.com/your-link"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button 
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold transition-all duration-200"
                  size="lg"
                >
                  Book My Demo
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
              
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={toggleCalendly}
                  className="transition-all duration-200"
                >
                  {state.showCalendly ? "Hide Calendar" : "View Calendar Inline"}
                </Button>
              </div>

              {state.showCalendly && (
                <div className="mt-4 relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleCalendly}
                    className="absolute top-2 right-2 z-10"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <div className="border rounded-lg overflow-hidden">
                    <iframe
                      src="https://calendly.com/your-link?embed=true"
                      width="100%"
                      height="400"
                      frameBorder="0"
                      title="Schedule a demo"
                      className="rounded-lg"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Request a Callback Form */}
          <Card className="border border-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-display">Prefer a Callback?</CardTitle>
              <p className="text-muted-foreground">
                Leave your details and we'll reach out within 24 hours.
              </p>
            </CardHeader>
            <CardContent>
              <Form {...callbackForm}>
                <form onSubmit={callbackForm.handleSubmit(handleCallbackSubmit)} className="space-y-4">
                  <FormField
                    control={callbackForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            placeholder="Your full name" 
                            {...field}
                            className="transition-all duration-200 focus:ring-2 focus:ring-orange-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={callbackForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="your.email@restaurant.com" 
                            {...field}
                            className="transition-all duration-200 focus:ring-2 focus:ring-orange-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={callbackForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            type="tel" 
                            placeholder="(555) 123-4567" 
                            {...field}
                            className="transition-all duration-200 focus:ring-2 focus:ring-orange-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold transition-all duration-200" 
                    disabled={state.isSubmittingCallback}
                    size="lg"
                  >
                    {state.isSubmittingCallback ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Request Callback"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Email Capture (Lead Magnet) */}
          <Card className="border border-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                <Download className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-display">Get the Zergo Brochure</CardTitle>
              <p className="text-muted-foreground">
                Download our product guide and learn how we can save costs, boost orders, and improve loyalty.
              </p>
            </CardHeader>
            <CardContent>
              {state.brochureDownloaded ? (
                <div className="text-center space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-medium">
                      ✅ Brochure sent to your email!
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      Check your inbox for the download link.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setState(prev => ({ ...prev, brochureDownloaded: false }))}
                    className="w-full"
                  >
                    Download Another Copy
                  </Button>
                </div>
              ) : (
                <Form {...brochureForm}>
                  <form onSubmit={brochureForm.handleSubmit(handleBrochureSubmit)} className="space-y-4">
                    <FormField
                      control={brochureForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your.email@restaurant.com" 
                              {...field}
                              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold transition-all duration-200" 
                      disabled={state.isSubmittingBrochure}
                      size="lg"
                    >
                      {state.isSubmittingBrochure ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Download Brochure
                          <Download className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              )}
              
              <div className="mt-4 text-xs text-muted-foreground text-center">
                <p>🔒 We respect your privacy. No spam, ever.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional CTA Banner */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-gray-50 to-gray-100 border-none shadow-lg">
            <CardContent className="py-12 px-8">
              <h3 className="text-2xl font-display font-bold mb-2">
                Ready to Transform Your Restaurant?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join hundreds of restaurants already using Zergo to streamline operations, 
                reduce costs, and deliver exceptional customer experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://calendly.com/your-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold px-8 transition-all duration-200"
                  >
                    Get Started Today
                  </Button>
                </a>
                <p className="text-sm text-muted-foreground">
                  Free consultation • No commitment • Setup in 24 hours
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};