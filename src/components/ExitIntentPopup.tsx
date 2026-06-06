"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

interface ExitIntentPopupProps {
  calendlyUrl?: string;
}

export default function ExitIntentPopup({ 
  calendlyUrl = siteConfig.calendlyUrl
}: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  // Check if popup has already been shown this session
  useEffect(() => {
    const hasShown = localStorage.getItem('exitIntentShown');
    if (hasShown) {
      setHasTriggered(true);
    }
  }, []);

  // Exit intent detection
  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Detect cursor moving toward top of viewport (exit intent)
    if (e.clientY <= 50 && e.movementY < 0 && !hasTriggered) {
      setIsVisible(true);
      setHasTriggered(true);
      localStorage.setItem('exitIntentShown', 'true');
    }
  }, [hasTriggered]);

  // Add/remove event listeners
  useEffect(() => {
    if (!hasTriggered) {
      document.addEventListener('mousemove', handleMouseMove);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, [handleMouseMove, hasTriggered]);

  // Close popup handlers
  const closePopup = useCallback(() => {
    setIsVisible(false);
  }, []);

  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closePopup();
    }
  }, [closePopup]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closePopup();
    }
  }, [closePopup]);

  // Add escape key listener
  useEffect(() => {
    if (isVisible) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isVisible, handleKeyDown]);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in-0 duration-300"
      onClick={handleBackdropClick}
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Close button */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="p-8 pt-12">
          {/* Headline */}
          <h2 className="font-display text-2xl font-bold text-foreground mb-3 leading-tight">
            Before you go
          </h2>

          {/* Subtext */}
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Want to see how Zergo can transform your food business? Book a free demo today.
          </p>

          {/* CTA Button */}
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-orange-500 to-emerald-500 hover:from-orange-600 hover:to-emerald-600 text-white font-semibold py-4 px-6 rounded-xl text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            onClick={closePopup}
          >
            Book a Demo
          </a>

          {/* Secondary action */}
          <button
            onClick={closePopup}
            className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}