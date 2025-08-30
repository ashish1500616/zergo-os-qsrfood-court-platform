/**
 * Responsive Design Testing Framework
 * Provides utilities for testing responsive behavior across different breakpoints
 */

export const BREAKPOINTS = {
  mobile: { min: 0, max: 639 },
  sm: { min: 640, max: 767 },
  md: { min: 768, max: 1023 },
  lg: { min: 1024, max: 1279 },
  xl: { min: 1280, max: 1535 },
  '2xl': { min: 1536, max: Infinity }
} as const;

export const DEVICE_PRESETS = {
  'iPhone SE': { width: 375, height: 667, devicePixelRatio: 2 },
  'iPhone 12': { width: 390, height: 844, devicePixelRatio: 3 },
  'iPhone 12 Pro Max': { width: 428, height: 926, devicePixelRatio: 3 },
  'iPad': { width: 768, height: 1024, devicePixelRatio: 2 },
  'iPad Pro': { width: 1024, height: 1366, devicePixelRatio: 2 },
  'Desktop': { width: 1440, height: 900, devicePixelRatio: 1 },
  'Large Desktop': { width: 1920, height: 1080, devicePixelRatio: 1 }
} as const;

export const TOUCH_TARGET_SIZES = {
  minimum: 44, // iOS minimum
  recommended: 48, // Android recommended
  comfortable: 56 // Comfortable for most users
} as const;

/**
 * Check if current viewport matches a breakpoint
 */
export function isBreakpoint(breakpoint: keyof typeof BREAKPOINTS): boolean {
  if (typeof window === 'undefined') return false;
  
  const { min, max } = BREAKPOINTS[breakpoint];
  const width = window.innerWidth;
  
  return width >= min && width <= max;
}

/**
 * Get current active breakpoint
 */
export function getCurrentBreakpoint(): keyof typeof BREAKPOINTS {
  if (typeof window === 'undefined') return 'lg';
  
  const width = window.innerWidth;
  
  for (const [breakpoint, { min, max }] of Object.entries(BREAKPOINTS)) {
    if (width >= min && width <= max) {
      return breakpoint as keyof typeof BREAKPOINTS;
    }
  }
  
  return 'lg';
}

/**
 * Test if element meets touch target size requirements
 */
export function validateTouchTarget(element: HTMLElement): {
  isValid: boolean;
  width: number;
  height: number;
  recommendations: string[];
} {
  const rect = element.getBoundingClientRect();
  const { width, height } = rect;
  
  const recommendations: string[] = [];
  const minSize = TOUCH_TARGET_SIZES.minimum;
  
  if (width < minSize) {
    recommendations.push(`Width ${width}px is below minimum ${minSize}px`);
  }
  
  if (height < minSize) {
    recommendations.push(`Height ${height}px is below minimum ${minSize}px`);
  }
  
  return {
    isValid: width >= minSize && height >= minSize,
    width,
    height,
    recommendations
  };
}

/**
 * Responsive testing utilities for development
 */
export const ResponsiveTestUtils = {
  /**
   * Log current viewport information
   */
  logViewportInfo() {
    if (typeof window === 'undefined') return;
    
    console.group('🔍 Responsive Debug Info');
    console.log('Viewport:', `${window.innerWidth}x${window.innerHeight}`);
    console.log('Current Breakpoint:', getCurrentBreakpoint());
    console.log('Device Pixel Ratio:', window.devicePixelRatio);
    console.groupEnd();
  },

  /**
   * Test all interactive elements for touch target compliance
   */
  auditTouchTargets() {
    if (typeof window === 'undefined') return;
    
    const interactiveElements = document.querySelectorAll(
      'button, a, input, select, textarea, [role="button"], [tabindex]'
    );
    
    const results: Array<{
      element: HTMLElement;
      validation: ReturnType<typeof validateTouchTarget>;
    }> = [];
    
    interactiveElements.forEach((el) => {
      const validation = validateTouchTarget(el as HTMLElement);
      if (!validation.isValid) {
        results.push({
          element: el as HTMLElement,
          validation
        });
      }
    });
    
    console.group('👆 Touch Target Audit');
    console.log(`Found ${results.length} elements below minimum touch target size`);
    results.forEach(({ element, validation }) => {
      console.warn('Element:', element);
      console.warn('Issues:', validation.recommendations);
    });
    console.groupEnd();
    
    return results;
  },

  /**
   * Simulate different device viewports
   */
  simulateDevice(deviceName: keyof typeof DEVICE_PRESETS) {
    if (typeof window === 'undefined') return;
    
    const device = DEVICE_PRESETS[deviceName];
    
    // Note: This is for development testing only
    // In real testing, you'd use browser dev tools or testing frameworks
    console.log(`📱 Simulating ${deviceName}:`, device);
    
    return device;
  }
};

/**
 * Hook for responsive behavior testing
 */
export function useResponsiveTest() {
  if (typeof window === 'undefined') {
    return {
      currentBreakpoint: 'lg' as keyof typeof BREAKPOINTS,
      isTouch: false,
      logInfo: () => {},
      auditTouchTargets: () => []
    };
  }

  const currentBreakpoint = getCurrentBreakpoint();
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  return {
    currentBreakpoint,
    isTouch,
    logInfo: ResponsiveTestUtils.logViewportInfo,
    auditTouchTargets: ResponsiveTestUtils.auditTouchTargets
  };
}
