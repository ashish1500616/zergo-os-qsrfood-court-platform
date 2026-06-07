"use client";

import React, { useState, useEffect } from 'react';
import { InlineWidget, PopupWidget, useCalendlyEventListener } from 'react-calendly';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { siteConfig } from '@/lib/site-config';

interface CalendlyIntegrationProps {
  /** Calendly URL for the scheduling page */
  url?: string;
  /** Display mode: inline, popup, or button */
  mode?: 'inline' | 'popup' | 'button';
  /** Button text when mode is 'button' */
  buttonText?: string;
  /** Button variant */
  buttonVariant?: 'default' | 'outline' | 'secondary';
  /** Button size */
  buttonSize?: 'default' | 'sm' | 'lg';
  /** Custom styling classes */
  className?: string;
  /** Prefill data for the form */
  prefill?: {
    name?: string;
    email?: string;
    customAnswers?: Record<string, string>;
  };
  /** UTM parameters for tracking */
  utm?: {
    utmCampaign?: string;
    utmSource?: string;
    utmMedium?: string;
    utmContent?: string;
    utmTerm?: string;
  };
  /** Callback when event is scheduled */
  onEventScheduled?: (event: any) => void;
  /** Loading state */
  isLoading?: boolean;
}

export default function CalendlyIntegration({
  url = siteConfig.calendlyUrl,
  mode = 'inline',
  buttonText = 'Schedule a Meeting',
  buttonVariant = 'default',
  buttonSize = 'default',
  className = '',
  prefill = {},
  utm = {},
  onEventScheduled,
  isLoading = false
}: CalendlyIntegrationProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isWidgetLoaded, setIsWidgetLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Listen for Calendly events
  useCalendlyEventListener({
    onProfilePageViewed: () => {
      console.log('Calendly profile page viewed');
      setIsWidgetLoaded(true);
    },
    onDateAndTimeSelected: () => {
      console.log('Date and time selected');
      toast.success('Time slot selected! Please complete your booking.');
    },
    onEventTypeViewed: () => {
      console.log('Event type viewed');
    },
    onEventScheduled: (e) => {
      console.log('Event scheduled:', e.data.payload);
      toast.success('Meeting scheduled successfully!', {
        description: 'You will receive a confirmation email shortly.',
      });
      
      // Close popup if open
      if (mode === 'popup') {
        setIsPopupOpen(false);
      }
      
      // Call custom callback
      if (onEventScheduled) {
        onEventScheduled(e.data.payload);
      }
    },
  });

  // Handle widget loading errors
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isWidgetLoaded && !hasError) {
        setHasError(true);
        toast.error('Unable to load scheduling widget', {
          description: 'Please try refreshing the page or contact support.',
        });
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timer);
  }, [isWidgetLoaded, hasError]);

  // Prepare widget props
  const widgetProps = {
    url,
    prefill,
    utm,
    styles: {
      height: '700px',
    },
    onLoad: () => setIsWidgetLoaded(true),
  };

  // Error fallback component
  const ErrorFallback = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
          <Calendar className="w-6 h-6 text-destructive" />
        </div>
        <CardTitle className="text-lg">Scheduling Unavailable</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-muted-foreground">
          We're having trouble loading the scheduling widget. Please try one of these alternatives:
        </p>
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => window.open(url, '_blank')}
            className="w-full"
          >
            Open in New Tab
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => window.location.reload()}
            className="w-full"
          >
            Refresh Page
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  // Loading component
  const LoadingWidget = () => (
    <Card className="w-full">
      <CardContent className="flex items-center justify-center py-12">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading scheduling widget...</p>
        </div>
      </CardContent>
    </Card>
  );

  // Render based on mode
  if (mode === 'button') {
    return (
      <>
        <Button
          variant={buttonVariant}
          size={buttonSize}
          onClick={() => setIsPopupOpen(true)}
          disabled={isLoading}
          className={`touch-manipulation ${className}`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              Loading...
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4 mr-2" />
              {buttonText}
            </>
          )}
        </Button>

        <Dialog open={isPopupOpen} onOpenChange={setIsPopupOpen}>
          <DialogContent className="sm:max-w-4xl max-h-[90vh] p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Schedule Your Meeting
              </DialogTitle>
              <DialogDescription>
                Choose a time that works best for you. We'll send you a confirmation email with all the details.
              </DialogDescription>
            </DialogHeader>
            <div className="p-6 pt-0">
              {hasError ? (
                <ErrorFallback />
              ) : !isWidgetLoaded ? (
                <LoadingWidget />
              ) : (
                <div className="rounded-lg overflow-hidden">
                  <InlineWidget {...widgetProps} />
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  if (mode === 'popup') {
    return (
      <PopupWidget
        url={url}
        rootElement={document.getElementById('__next') || document.body}
        text={buttonText}
        textColor="#ffffff"
        color="#0f1420"
        prefill={prefill}
        utm={utm}
      />
    );
  }

  // Inline mode (default)
  return (
    <div className={`w-full ${className}`}>
      {hasError ? (
        <ErrorFallback />
      ) : !isWidgetLoaded ? (
        <LoadingWidget />
      ) : (
        <div className="rounded-lg overflow-hidden border border-border">
          <InlineWidget {...widgetProps} />
        </div>
      )}
    </div>
  );
}

// Export additional components for specific use cases
export const CalendlyButton = (props: Omit<CalendlyIntegrationProps, 'mode'>) => (
  <CalendlyIntegration {...props} mode="button" />
);

export const CalendlyInline = (props: Omit<CalendlyIntegrationProps, 'mode'>) => (
  <CalendlyIntegration {...props} mode="inline" />
);

export const CalendlyPopup = (props: Omit<CalendlyIntegrationProps, 'mode'>) => (
  <CalendlyIntegration {...props} mode="popup" />
);
