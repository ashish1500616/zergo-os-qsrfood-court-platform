/**
 * Indian Market UX Optimizations
 * Specific optimizations for Indian user preferences and market conditions
 */

// Indian market specific constants
export const INDIAN_MARKET_CONFIG = {
  // Touch targets optimized for Indian users (often using smaller devices)
  touchTargets: {
    minimum: 48, // Larger than standard 44px for better accessibility
    comfortable: 56, // Preferred size for primary actions
    spacious: 64, // For critical actions like payments
  },

  // Typography preferences for Indian users
  typography: {
    // Slightly larger base sizes for better readability
    baseFontSize: '16px',
    headingScale: 1.2, // More conservative scaling
    lineHeight: 1.6, // Better for reading in multiple languages
  },

  // Color preferences and accessibility
  colors: {
    // High contrast ratios preferred
    minimumContrast: 4.5,
    preferredContrast: 7,
    // Trust colors for Indian market
    trustColors: {
      primary: '#0f7b0f', // Green for trust and prosperity
      secondary: '#ff6b35', // Saffron for energy and enthusiasm
      accent: '#1e40af', // Blue for reliability
    },
  },

  // Network optimization for varying connection speeds
  network: {
    // Assume slower connections
    imageQuality: 0.8, // Slightly compressed images
    lazyLoadThreshold: '200px', // Load images earlier
    prefetchLimit: 2, // Limit prefetching
    timeoutDuration: 10000, // 10 second timeout
  },

  // Payment and pricing preferences
  pricing: {
    primaryCurrency: 'INR',
    showUSDComparison: true,
    emphasizeValue: true, // Highlight savings and value propositions
    monthlyPreference: true, // Indians prefer monthly over yearly initially
  },

  // Content preferences
  content: {
    // Prefer detailed explanations
    showDetailedFeatures: true,
    includeTestimonials: true,
    emphasizeSecurity: true,
    showLocalSupport: true,
  },

  // Mobile-first preferences (high mobile usage in India)
  mobile: {
    prioritizeMobile: true,
    thumbFriendlyNavigation: true,
    oneHandedUsability: true,
    offlineCapability: false, // For future implementation
  }
} as const;

/**
 * Check if user is likely from Indian market
 */
export function detectIndianMarket(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    // Check timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone.includes('Asia/Kolkata') || timezone.includes('Asia/Calcutta')) {
      return true;
    }

    // Check language preferences
    const languages = navigator.languages || [navigator.language];
    const indianLanguages = ['hi', 'en-IN', 'ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml', 'or', 'pa', 'as'];
    
    for (const lang of languages) {
      if (indianLanguages.some(indianLang => lang.toLowerCase().includes(indianLang))) {
        return true;
      }
    }

    // Check currency preference
    const preferredCurrency = localStorage.getItem('preferred_currency');
    if (preferredCurrency === 'INR') {
      return true;
    }

    return false;
  } catch (error) {
    console.warn('Failed to detect Indian market:', error);
    return false;
  }
}

/**
 * Get optimized touch target size based on element importance
 */
export function getOptimizedTouchTarget(importance: 'low' | 'medium' | 'high' | 'critical'): number {
  const { touchTargets } = INDIAN_MARKET_CONFIG;
  
  switch (importance) {
    case 'low':
      return touchTargets.minimum;
    case 'medium':
      return touchTargets.comfortable;
    case 'high':
      return touchTargets.comfortable;
    case 'critical':
      return touchTargets.spacious;
    default:
      return touchTargets.minimum;
  }
}

/**
 * Get optimized image quality based on network conditions
 */
export function getOptimizedImageQuality(): number {
  if (typeof navigator === 'undefined') return 1;

  try {
    // Check connection type if available
    const connection = (navigator as any).connection;
    if (connection) {
      const effectiveType = connection.effectiveType;
      
      switch (effectiveType) {
        case 'slow-2g':
        case '2g':
          return 0.6;
        case '3g':
          return 0.7;
        case '4g':
        default:
          return INDIAN_MARKET_CONFIG.network.imageQuality;
      }
    }
    
    return INDIAN_MARKET_CONFIG.network.imageQuality;
  } catch (error) {
    console.warn('Failed to detect network conditions:', error);
    return INDIAN_MARKET_CONFIG.network.imageQuality;
  }
}

/**
 * Get localized content preferences
 */
export function getContentPreferences() {
  const isIndianMarket = detectIndianMarket();
  
  return {
    showDetailedFeatures: isIndianMarket ? true : false,
    emphasizeValue: isIndianMarket ? true : false,
    showLocalSupport: isIndianMarket ? true : false,
    preferMonthlyPricing: isIndianMarket ? true : false,
    showSecurityBadges: isIndianMarket ? true : false,
  };
}

/**
 * Apply Indian market specific CSS classes
 */
export function getIndianMarketClasses(baseClasses: string, element: 'button' | 'text' | 'container' | 'image'): string {
  const isIndianMarket = detectIndianMarket();
  
  if (!isIndianMarket) return baseClasses;

  const indianClasses: Record<string, string> = {
    button: 'min-h-[48px] px-6 py-3 text-base font-medium', // Larger, more accessible buttons
    text: 'leading-relaxed', // Better line height for readability
    container: 'px-4 sm:px-6 lg:px-8', // More generous padding
    image: 'loading-lazy', // Lazy loading for performance
  };

  return `${baseClasses} ${indianClasses[element] || ''}`.trim();
}

/**
 * Get optimized animation preferences
 */
export function getAnimationPreferences() {
  const isIndianMarket = detectIndianMarket();
  
  return {
    // Reduce animations on slower devices common in Indian market
    reduceMotion: isIndianMarket && getOptimizedImageQuality() < 0.8,
    preferFadeOver: true, // Fade animations over complex transitions
    duration: isIndianMarket ? 200 : 300, // Faster animations
  };
}

/**
 * Get network-optimized loading strategy
 */
export function getLoadingStrategy() {
  const imageQuality = getOptimizedImageQuality();
  
  return {
    lazyLoad: true,
    threshold: INDIAN_MARKET_CONFIG.network.lazyLoadThreshold,
    placeholder: imageQuality < 0.8 ? 'blur' : 'empty',
    priority: imageQuality < 0.7 ? 'low' : 'normal',
  };
}

/**
 * Format price for Indian market preferences
 */
export function formatIndianPrice(amount: number, currency: string = 'INR'): string {
  if (currency === 'INR') {
    // Indian numbering system (lakhs, crores)
    if (amount >= 10000000) { // 1 crore
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) { // 1 lakh
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else if (amount >= 1000) { // 1 thousand
      return `₹${(amount / 1000).toFixed(1)}K`;
    }
  }
  
  // Fallback to standard formatting
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Get trust indicators for Indian market
 */
export function getTrustIndicators() {
  return {
    securityBadges: ['SSL Secured', 'Data Protected', 'ISO Certified'],
    localSupport: 'Local Support Available',
    paymentMethods: ['UPI', 'Net Banking', 'Cards', 'Wallets'],
    testimonials: true,
    certifications: true,
  };
}

/**
 * Hook for Indian market optimizations
 */
export function useIndianMarketOptimizations() {
  const isIndianMarket = detectIndianMarket();
  const contentPreferences = getContentPreferences();
  const animationPreferences = getAnimationPreferences();
  const loadingStrategy = getLoadingStrategy();
  
  return {
    isIndianMarket,
    config: INDIAN_MARKET_CONFIG,
    contentPreferences,
    animationPreferences,
    loadingStrategy,
    formatPrice: formatIndianPrice,
    getTouchTarget: getOptimizedTouchTarget,
    getClasses: getIndianMarketClasses,
    trustIndicators: getTrustIndicators(),
  };
}
