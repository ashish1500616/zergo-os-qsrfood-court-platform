"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { LaptopMinimal, Tablet, PanelsLeftBottom, Loader2 } from "lucide-react";

const demoFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid business email"),
  company: z.string().min(1, "Company name is required"),
  role: z.string().min(1, "Please select your role"),
  message: z.string().optional(),
  preferredTime: z.string().min(1, "Please select a preferred demo time"),
});

const salesFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  company: z.string().min(1, "Company name is required"),
  phone: z.string().optional(),
  message: z.string().optional(),
});

type DemoFormData = z.infer<typeof demoFormSchema>;
type SalesFormData = z.infer<typeof salesFormSchema>;

export default function HeroSection() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isSalesDrawerOpen, setIsSalesDrawerOpen] = useState(false);
  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const [isSubmittingSales, setIsSubmittingSales] = useState(false);

  const demoForm = useForm<DemoFormData>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      role: "",
      message: "",
      preferredTime: "",
    },
  });

  const salesForm = useForm<SalesFormData>({
    resolver: zodResolver(salesFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    },
  });

  const onDemoSubmit = async (data: DemoFormData) => {
    setIsSubmittingDemo(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setIsDemoModalOpen(false);
      demoForm.reset();
      toast.success("Thanks — our team will contact you within 48 hours");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingDemo(false);
    }
  };

  const onSalesSubmit = async (data: SalesFormData) => {
    setIsSubmittingSales(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setIsSalesDrawerOpen(false);
      salesForm.reset();
      toast.success("Thanks for reaching out! We'll get back to you soon.");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingSales(false);
    }
  };

  return (
    <div className="bg-card rounded-lg p-8 lg:p-12 shadow-sm border border-border">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content Column */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-foreground leading-tight">
              🚀 The Operating System for QSRs & Food Courts
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Streamline operations, boost revenue, and delight customers with our integrated POS, kiosk, and mobile ordering platform built specifically for quick-service restaurants.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Dialog open={isDemoModalOpen} onOpenChange={setIsDemoModalOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Book a Demo
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-display">Book Your Demo</DialogTitle>
                  <DialogDescription>
                    Let us show you how Zergo OS can transform your food service operations.
                  </DialogDescription>
                </DialogHeader>
                <Form {...demoForm}>
                  <form onSubmit={demoForm.handleSubmit(onDemoSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={demoForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={demoForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Email</FormLabel>
                            <FormControl>
                              <Input placeholder="you@company.com" type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={demoForm.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company</FormLabel>
                            <FormControl>
                              <Input placeholder="Company name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={demoForm.control}
                        name="role"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Role</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select your role" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="owner">Owner</SelectItem>
                                <SelectItem value="manager">Manager</SelectItem>
                                <SelectItem value="operations">Operations</SelectItem>
                                <SelectItem value="it">IT/Tech</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={demoForm.control}
                      name="preferredTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Demo Time</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="When works best for you?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="morning">Morning (9-11 AM)</SelectItem>
                              <SelectItem value="midday">Midday (11 AM - 2 PM)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (2-5 PM)</SelectItem>
                              <SelectItem value="flexible">I'm flexible</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={demoForm.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your current setup or specific questions..." 
                              className="resize-none" 
                              rows={3}
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsDemoModalOpen(false)}
                        disabled={isSubmittingDemo}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={isSubmittingDemo}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        {isSubmittingDemo && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isSubmittingDemo ? "Scheduling..." : "Schedule Demo"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>

            <Drawer open={isSalesDrawerOpen} onOpenChange={setIsSalesDrawerOpen}>
              <DrawerTrigger asChild>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Talk to Sales
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-md">
                  <DrawerHeader>
                    <DrawerTitle className="text-2xl font-display">Get in Touch</DrawerTitle>
                    <DrawerDescription>
                      Ready to discuss pricing and implementation? Let's talk.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="p-4 pb-0">
                    <Form {...salesForm}>
                      <form onSubmit={salesForm.handleSubmit(onSalesSubmit)} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={salesForm.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Your name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={salesForm.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input placeholder="you@company.com" type="email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={salesForm.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company</FormLabel>
                              <FormControl>
                                <Input placeholder="Company name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={salesForm.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="(555) 123-4567" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={salesForm.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message (Optional)</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="What would you like to discuss?" 
                                  className="resize-none" 
                                  rows={3}
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </form>
                    </Form>
                  </div>
                  <DrawerFooter>
                    <Button 
                      onClick={salesForm.handleSubmit(onSalesSubmit)}
                      disabled={isSubmittingSales}
                      className="bg-teal-500 hover:bg-teal-600"
                    >
                      {isSubmittingSales && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isSubmittingSales ? "Sending..." : "Send Message"}
                    </Button>
                    <DrawerClose asChild>
                      <Button variant="outline" disabled={isSubmittingSales}>Cancel</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          {/* Trust Row */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Trusted by 500+ locations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>99.9% uptime SLA</span>
            </div>
          </div>
        </div>

        {/* Right Visual Column */}
        <div className="relative lg:h-[600px] flex items-center justify-center order-first lg:order-last">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg opacity-50"></div>
          
          {/* Mockup Cluster */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Laptop - Center */}
            <div className="relative z-20 bg-white rounded-lg shadow-xl p-4 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="bg-gray-100 rounded p-8 w-80 h-48 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <LaptopMinimal className="w-12 h-12 text-gray-600 mx-auto" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-gray-700">Dashboard</div>
                    <div className="text-xs text-gray-500">Real-time analytics</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kiosk - Behind Left */}
            <div className="absolute z-10 -left-8 top-8 bg-white rounded-lg shadow-lg p-3 transform rotate-6 hover:rotate-3 transition-transform duration-300">
              <div className="bg-gray-100 rounded p-6 w-32 h-40 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <PanelsLeftBottom className="w-8 h-8 text-gray-600 mx-auto" />
                  <div className="text-xs font-medium text-gray-700">Kiosk</div>
                </div>
              </div>
            </div>

            {/* Mobile - Front Right */}
            <div className="absolute z-30 -right-4 bottom-8 bg-white rounded-lg shadow-xl p-2 transform -rotate-12 hover:-rotate-6 transition-transform duration-300">
              <div className="bg-gray-100 rounded p-4 w-24 h-32 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Tablet className="w-6 h-6 text-gray-600 mx-auto" />
                  <div className="text-xs font-medium text-gray-700">Mobile</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}