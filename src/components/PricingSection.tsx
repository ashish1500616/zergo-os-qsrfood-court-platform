"use client";

import { CurrencySelector } from '@/components/CurrencyConverter';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { convertCurrency, DEFAULT_CURRENCY, formatCurrency, getPreferredCurrency } from '@/lib/currency';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, CircleDollarSign, CreditCard, Globe, Presentation } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { submitLead } from '@/lib/submit-lead';
import { revealItem } from '@/components/AnimatedSection';
import { z } from 'zod';

// Form schemas
const trialSignupSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  businessName: z.string().min(2, 'Business name is required'),
  phone: z.string().optional(),
});

const contactFormSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  businessName: z.string().min(2, 'Business name is required'),
  phone: z.string().min(10, 'Phone number is required'),
  businessSize: z.string().min(1, 'Please select business size'),
  message: z.string().min(10, 'Please provide more details about your needs'),
  contactPreferences: z.array(z.string()).min(1, 'Please select at least one contact preference'),
});

type TrialSignupData = z.infer<typeof trialSignupSchema>;
type ContactFormData = z.infer<typeof contactFormSchema>;

const softEase = [0.16, 1, 0.3, 1] as const;

interface PricingSectionProps {
  className?: string;
  isLoading?: boolean;
}

export default function PricingSection({ className, isLoading = false }: PricingSectionProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(DEFAULT_CURRENCY);
  const [convertedPrices, setConvertedPrices] = useState<{[key: string]: {monthly: number, yearly: number}}>({});

  // Initialize preferred currency
  useEffect(() => {
    const preferred = getPreferredCurrency();
    setSelectedCurrency(preferred);
  }, []);

  // Convert prices when currency changes
  useEffect(() => {
    const convertPrices = async () => {
      const newConvertedPrices: {[key: string]: {monthly: number, yearly: number}} = {};

      for (const tier of pricingTiers) {
        if (tier.price) {
          try {
            const monthlyConverted = await convertCurrency(tier.price.monthly, 'USD', selectedCurrency);
            const yearlyConverted = await convertCurrency(tier.price.yearly, 'USD', selectedCurrency);

            newConvertedPrices[tier.name] = {
              monthly: monthlyConverted,
              yearly: yearlyConverted
            };
          } catch (error) {
            console.error(`Failed to convert prices for ${tier.name}:`, error);
            // Fallback to original USD prices
            newConvertedPrices[tier.name] = tier.price;
          }
        }
      }

      setConvertedPrices(newConvertedPrices);
    };

    convertPrices();
  }, [selectedCurrency]);

  const trialForm = useForm<TrialSignupData>({
    resolver: zodResolver(trialSignupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      businessName: '',
      phone: '',
    },
  });

  const contactForm = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      businessName: '',
      phone: '',
      businessSize: '',
      message: '',
      contactPreferences: [],
    },
  });

  const handleTrialSignup = async (data: TrialSignupData) => {
    try {
      const result = await submitLead({
        type: 'trial',
        email: data.email,
        name: `${data.firstName} ${data.lastName}`.trim(),
        phone: data.phone,
        company: data.businessName,
      });

      toast.success(result.message, {
        description: 'Your 14-day trial request has been received.',
      });

      setTrialModalOpen(false);
      trialForm.reset();
    } catch (error) {
      toast.error('Something went wrong', {
        description: 'Please try again or contact support.',
      });
    }
  };

  const handleContactSubmit = async (data: ContactFormData) => {
    try {
      const result = await submitLead({
        type: 'enterprise',
        email: data.email,
        name: `${data.firstName} ${data.lastName}`.trim(),
        phone: data.phone,
        company: data.businessName,
        message: data.message,
        metadata: {
          businessSize: data.businessSize,
          contactPreferences: data.contactPreferences,
        },
      });

      toast.success(result.message, {
        description: 'Our team will contact you within 24 hours.',
      });

      setContactModalOpen(false);
      contactForm.reset();
    } catch (error) {
      toast.error('Failed to send message', {
        description: 'Please try again or email us directly.',
      });
    }
  };

  const pricingTiers = [
    {
      name: 'Starter',
      description: 'Perfect for cafés and small outlets',
      icon: CreditCard,
      price: { monthly: 49, yearly: 39 },
      accent: 'from-orange-50 to-yellow-50 border-orange-200',
      features: [
        'Up to 2 locations',
        'Basic POS integration',
        'Customer loyalty program',
        'Basic analytics',
        'Email support',
      ],
      cta: 'Start Free Trial',
      ctaVariant: 'default' as const,
      popular: false,
    },
    {
      name: 'Growth',
      description: 'Ideal for QSR chains',
      icon: Presentation,
      price: { monthly: 129, yearly: 99 },
      accent: 'from-teal-50 to-emerald-50 border-teal-200',
      features: [
        'Up to 25 locations',
        'Advanced POS integration',
        'Multi-location management',
        'Advanced analytics & reporting',
        'Priority phone support',
        'Custom integrations',
      ],
      cta: 'Contact Sales',
      ctaVariant: 'default' as const,
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'For food courts and large operations',
      icon: CircleDollarSign,
      price: null,
      accent: 'from-blue-50 to-indigo-50 border-blue-200',
      features: [
        'Unlimited locations',
        'White-label solution',
        'Custom hardware integration',
        'Dedicated account manager',
        '24/7 priority support',
        'Custom development',
      ],
      cta: 'Contact Us for Pricing',
      ctaVariant: 'outline' as const,
      popular: false,
    },
  ];

  if (isLoading) {
    return (
      <section className={`py-24 ${className}`}>
        <div className="container max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Skeleton className="h-12 w-48 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>

          <div className="flex items-center justify-center gap-4 mb-12">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-12" />
            <Skeleton className="h-6 w-16" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <Card key={i} className="relative">
                <CardHeader>
                  <Skeleton className="h-8 w-24 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-12 w-32" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map(j => (
                      <Skeleton key={j} className="h-4 w-full" />
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-24 bg-card ${className}`}>
      <div className="container max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your food service operation. Start small and scale as you grow.
          </p>
        </div>

        {/* Currency and Billing Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          {/* Currency Selector */}
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Currency:</Label>
            <CurrencySelector
              value={selectedCurrency}
              onValueChange={setSelectedCurrency}
              className="w-28"
            />
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center gap-6">
            <Label htmlFor="billing-toggle" className={`text-sm font-medium cursor-pointer py-2 px-3 rounded-md transition-colors hover:bg-accent/50 ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={isYearly}
              onCheckedChange={setIsYearly}
              aria-label="Toggle between monthly and yearly pricing"
              className="touch-manipulation"
            />
            <div className="flex items-center gap-3">
              <Label htmlFor="billing-toggle" className={`text-sm font-medium cursor-pointer py-2 px-3 rounded-md transition-colors hover:bg-accent/50 ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
                Yearly
              </Label>
              <Badge variant="secondary" className="text-xs bg-badge-new-bg text-badge-new-text px-2 py-1">
                Save 20%
              </Badge>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => {
            const IconComponent = tier.icon;
            
            return (
              <motion.div
                key={tier.name}
                variants={revealItem}
                whileHover={{ y: tier.popular ? -12 : -8, scale: tier.popular ? 1.025 : 1.015 }}
                transition={{ duration: 0.35, ease: softEase }}
                className="h-full"
              >
              <Card className={`relative h-full bg-gradient-to-br ${tier.accent} shadow-lg hover:shadow-xl transition-all duration-300`}>
                {tier.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-chart-2 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <IconComponent className="w-6 h-6 text-foreground" />
                  </div>
                  <CardTitle className="text-2xl font-display">{tier.name}</CardTitle>
                  <CardDescription className="text-sm">{tier.description}</CardDescription>
                  
                  <div className="pt-4">
                    {tier.price ? (
                      <div className="text-center">
                        <div className="text-3xl font-bold">
                          {convertedPrices[tier.name] ?
                            formatCurrency(
                              isYearly ? convertedPrices[tier.name].yearly : convertedPrices[tier.name].monthly,
                              selectedCurrency
                            ) :
                            `$${isYearly ? tier.price.yearly : tier.price.monthly}`
                          }
                        </div>
                        <div className="text-sm text-muted-foreground">
                          per location / month
                        </div>
                        {isYearly && convertedPrices[tier.name] && (
                          <div className="text-xs text-success mt-1">
                            Save {formatCurrency((convertedPrices[tier.name].monthly - convertedPrices[tier.name].yearly) * 12, selectedCurrency)}/year
                          </div>
                        )}
                        {selectedCurrency !== 'USD' && convertedPrices[tier.name] && (
                          <div className="text-xs text-muted-foreground mt-1">
                            Original: ${isYearly ? tier.price.yearly : tier.price.monthly} USD
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-2xl font-bold">Custom</div>
                        <div className="text-sm text-muted-foreground">
                          Tailored to your needs
                        </div>
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6">
                  <Button
                    variant={tier.ctaVariant}
                    size="lg"
                    className="w-full min-h-[48px] touch-manipulation"
                    onClick={() => {
                      if (tier.name === 'Starter') {
                        setTrialModalOpen(true);
                      } else {
                        setContactModalOpen(true);
                      }
                    }}
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Trial Signup Modal */}
        <Dialog open={trialModalOpen} onOpenChange={setTrialModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Start Your Free Trial</DialogTitle>
              <DialogDescription>
                Get 14 days free access to all Starter features. No credit card required.
              </DialogDescription>
            </DialogHeader>

            <Form {...trialForm}>
              <form onSubmit={trialForm.handleSubmit(handleTrialSignup)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={trialForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={trialForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={trialForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={trialForm.control}
                  name="businessName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Café" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={trialForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone (Optional)</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+1 (555) 123-4567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setTrialModalOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={trialForm.formState.isSubmitting}
                    className="flex-1"
                  >
                    {trialForm.formState.isSubmitting ? 'Starting Trial...' : 'Start Free Trial'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Contact Form Modal */}
        <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Contact Our Sales Team</DialogTitle>
              <DialogDescription>
                Tell us about your business and we'll help you find the perfect solution.
              </DialogDescription>
            </DialogHeader>

            <Form {...contactForm}>
              <form onSubmit={contactForm.handleSubmit(handleContactSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={contactForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={contactForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={contactForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={contactForm.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Business" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={contactForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={contactForm.control}
                  name="businessSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Size</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your business size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1-5">1-5 locations</SelectItem>
                          <SelectItem value="6-25">6-25 locations</SelectItem>
                          <SelectItem value="26-100">26-100 locations</SelectItem>
                          <SelectItem value="100+">100+ locations</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tell us about your needs</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your current setup, challenges, and what you're looking for..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="contactPreferences"
                  render={() => (
                    <FormItem>
                      <FormLabel>How would you like us to contact you?</FormLabel>
                      <div className="space-y-2">
                        {[
                          { id: 'email', label: 'Email' },
                          { id: 'phone', label: 'Phone call' },
                          { id: 'demo', label: 'Schedule a demo' },
                        ].map((item) => (
                          <FormField
                            key={item.id}
                            control={contactForm.control}
                            name="contactPreferences"
                            render={({ field }) => {
                              return (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, item.id])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== item.id
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {item.label}
                                  </FormLabel>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setContactModalOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={contactForm.formState.isSubmitting}
                    className="flex-1"
                  >
                    {contactForm.formState.isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
