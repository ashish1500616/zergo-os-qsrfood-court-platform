"use client";

import { useState } from "react";
import { motion } from "motion/react";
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
import { LaptopMinimal, Tablet, PanelsLeftBottom, Loader2, ArrowRight } from "lucide-react";
import { submitLead } from "@/lib/submit-lead";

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

const heroStats = [
  { label: "Orders today", value: "1,284", trend: "+12%" },
  { label: "Avg. wait", value: "4.2m", trend: "-38%" },
  { label: "Ticket lift", value: "+18%", trend: "+5%" },
];

const orderFlow = [
  { channel: "Kiosk", value: 82 },
  { channel: "Mobile", value: 68 },
  { channel: "POS", value: 74 },
  { channel: "Delivery", value: 57 },
];

const softEase = [0.16, 1, 0.3, 1] as const;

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
      const result = await submitLead({
        type: "demo",
        email: data.email,
        name: data.name,
        company: data.company,
        message: data.message,
        metadata: {
          role: data.role,
          preferredTime: data.preferredTime,
        },
      });

      setIsDemoModalOpen(false);
      demoForm.reset();
      toast.success(result.message);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingDemo(false);
    }
  };

  const onSalesSubmit = async (data: SalesFormData) => {
    setIsSubmittingSales(true);
    try {
      const result = await submitLead({
        type: "sales",
        email: data.email,
        name: data.name,
        company: data.company,
        phone: data.phone,
        message: data.message,
      });

      setIsSalesDrawerOpen(false);
      salesForm.reset();
      toast.success(result.message);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingSales(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0 pointer-events-none opacity-60" aria-hidden />

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-8 sm:py-12 lg:py-20">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-chart-2 animate-pulse" />
            Now accepting pilot partners
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-display font-bold text-foreground leading-[1.05] tracking-tight">
              The operating system for{" "}
              <span className="text-chart-2">QSRs & food courts</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Unify POS, kiosk, mobile ordering, and kitchen ops in one platform — built to cut queues, lift ticket size, and run every location from a single dashboard.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Dialog open={isDemoModalOpen} onOpenChange={setIsDemoModalOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="h-12 px-6 text-base font-semibold">
                  Book a demo
                  <ArrowRight className="ml-1 h-4 w-4" />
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
                      <Button type="submit" disabled={isSubmittingDemo}>
                        {isSubmittingDemo && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isSubmittingDemo ? "Scheduling..." : "Schedule demo"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>

            <Drawer open={isSalesDrawerOpen} onOpenChange={setIsSalesDrawerOpen}>
              <DrawerTrigger asChild>
                <Button variant="outline" size="lg" className="h-12 px-6 text-base font-semibold">
                  Talk to sales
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
                    >
                      {isSubmittingSales && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isSubmittingSales ? "Sending..." : "Send message"}
                    </Button>
                    <DrawerClose asChild>
                      <Button variant="outline" disabled={isSubmittingSales}>Cancel</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">500+</span>
              <span>locations live</span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">99.9%</span>
              <span>uptime SLA</span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">2 weeks</span>
              <span>avg. go-live</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[420px] lg:h-[560px] flex items-center justify-center order-first lg:order-last"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: softEase }}
        >
          <motion.div
            className="absolute inset-0 rounded-2xl border border-border/60 bg-[radial-gradient(circle_at_30%_20%,rgba(22,163,74,0.16),transparent_28%),linear-gradient(135deg,var(--color-accent),var(--color-background)_42%,rgba(244,244,245,0.72))]"
            animate={{ scale: [1, 1.015, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-x-8 top-10 h-px bg-gradient-to-r from-transparent via-chart-2/40 to-transparent"
            animate={{ x: ["-18%", "18%", "-18%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />

          <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-8">
            <motion.div
              className="relative z-20 w-full max-w-md rounded-xl border border-border bg-card shadow-2xl shadow-black/10 overflow-hidden"
              initial={{ opacity: 0, y: 36, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: softEase }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <motion.div
                className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                aria-hidden
              />
              <div className="flex items-center gap-2 border-b border-border px-4 py-3 bg-muted/30">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <span className="ml-2 text-xs text-muted-foreground">Zergo OS — Live dashboard</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {heroStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className="rounded-lg border border-border bg-muted/20 p-3"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.45 + index * 0.08, ease: softEase }}
                    >
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{stat.label}</p>
                      <p className="text-lg font-semibold text-foreground mt-1">{stat.value}</p>
                      <p className="text-[10px] font-medium text-chart-2">{stat.trend}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="rounded-lg border border-border bg-muted/20 p-4 flex items-center gap-3">
                  <LaptopMinimal className="w-8 h-8 text-chart-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Multi-channel orders</p>
                    <p className="text-xs text-muted-foreground">POS · Kiosk · Mobile · Delivery</p>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background p-4 space-y-3">
                  {orderFlow.map((item, index) => (
                    <div key={item.channel} className="grid grid-cols-[64px_1fr] items-center gap-3">
                      <span className="text-xs font-medium text-muted-foreground">{item.channel}</span>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-chart-2"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 1.2, delay: 0.65 + index * 0.12, ease: softEase }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute z-10 -left-2 sm:-left-6 top-10 rounded-lg border border-border bg-card shadow-lg p-3 rotate-6"
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ opacity: { duration: 0.6, delay: 0.55 }, x: { duration: 0.6, delay: 0.55 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
            >
              <div className="bg-muted/30 rounded p-4 w-24 h-28 flex flex-col items-center justify-center gap-2">
                <PanelsLeftBottom className="w-7 h-7 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground">Kiosk</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute z-30 -right-1 sm:-right-4 bottom-10 rounded-xl border border-border bg-card shadow-xl p-2 -rotate-6"
              initial={{ opacity: 0, x: 24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
              transition={{ opacity: { duration: 0.6, delay: 0.65 }, x: { duration: 0.6, delay: 0.65 }, y: { duration: 5.6, repeat: Infinity, ease: "easeInOut" } }}
            >
              <div className="bg-muted/30 rounded p-3 w-20 h-28 flex flex-col items-center justify-center gap-2">
                <Tablet className="w-6 h-6 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground">Mobile</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
