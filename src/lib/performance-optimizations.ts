/**
 * Performance Optimizations for Indian Market
 * Optimizations for varying network conditions and device capabilities
 */

// Network connection types and their characteristics
export const NETWORK_TYPES = {
  'slow-2g': { speed: 0.05, latency: 2000, quality: 0.4 },
  '2g': { speed: 0.25, latency: 1400, quality: 0.5 },
  '3g': { speed: 0.7, latency: 670, quality: 0.7 },
  '4g': { speed: 1.0, latency: 150, quality: 0.9 },
  'unknown': { speed: 0.8, latency: 300, quality: 0.8 }
} as const;

/**
 * Detect network connection type and speed
 */
export function getNetworkInfo() {
  if (typeof navigator === 'undefined') {
    return NETWORK_TYPES.unknown;
  }

  try {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    if (connection) {
      const effectiveType = connection.effectiveType || 'unknown';
      const downlink = connection.downlink || 1;
      const rtt = connection.rtt || 300;
      
      return {
        type: effectiveType,
        speed: downlink,
        latency: rtt,
        quality: NETWORK_TYPES[effectiveType as keyof typeof NETWORK_TYPES]?.quality || 0.8,
        saveData: connection.saveData || false
      };
    }
    
    return {
      type: 'unknown',
      speed: 1,
      latency: 300,
      quality: 0.8,
      saveData: false
    };
  } catch (error) {
    console.warn('Failed to detect network info:', error);
    return NETWORK_TYPES.unknown;
  }
}

/**
 * Get optimized image settings based on network conditions
 */
export function getOptimizedImageSettings() {
  const network = getNetworkInfo();
  
  return {
    quality: Math.max(0.4, network.quality),
    format: network.quality < 0.7 ? 'webp' : 'auto',
    sizes: network.quality < 0.6 ? 'small' : 'responsive',
    lazy: true,
    placeholder: network.quality < 0.7 ? 'blur' : 'empty',
    priority: network.quality > 0.8 ? 'high' : 'low'
  };
}

/**
 * Preload critical resources based on network conditions
 */
export function preloadCriticalResources() {
  const network = getNetworkInfo();
  
  if (network.quality < 0.6 || (network as any).saveData) {
    // Skip preloading on slow connections
    return;
  }
  
  // Preload critical CSS and fonts
  const criticalResources = [
    { href: '/fonts/inter-var.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
    { href: '/fonts/display-var.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }
  ];
  
  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource.href;
    link.as = resource.as;
    if (resource.type) link.type = resource.type;
    if (resource.crossorigin) link.crossOrigin = resource.crossorigin;
    document.head.appendChild(link);
  });
}

/**
 * Lazy load components based on network conditions
 */
export function shouldLazyLoad(component: 'heavy' | 'medium' | 'light'): boolean {
  const network = getNetworkInfo();
  
  const thresholds = {
    heavy: 0.7,   // Only load on good connections
    medium: 0.5,  // Load on moderate connections
    light: 0.3    // Load on most connections
  };
  
  return network.quality < thresholds[component] || (network as any).saveData;
}

/**
 * Get optimized animation settings
 */
export function getAnimationSettings() {
  const network = getNetworkInfo();
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  return {
    enabled: !prefersReducedMotion && network.quality > 0.6,
    duration: network.quality > 0.8 ? 300 : 200,
    easing: network.quality > 0.7 ? 'ease-out' : 'linear',
    complexity: network.quality > 0.8 ? 'high' : 'low'
  };
}

/**
 * Optimize bundle loading strategy
 */
export function getBundleLoadingStrategy() {
  const network = getNetworkInfo();
  
  return {
    // Chunk splitting strategy
    chunkStrategy: network.quality > 0.7 ? 'aggressive' : 'conservative',
    
    // Prefetch strategy
    prefetch: network.quality > 0.8 && !(network as any).saveData,
    
    // Code splitting
    dynamicImports: network.quality > 0.6,
    
    // Service worker strategy
    cacheStrategy: network.quality < 0.7 ? 'aggressive' : 'normal'
  };
}

/**
 * Performance monitoring and metrics
 */
export class PerformanceMonitor {
  private metrics: Map<string, number> = new Map();
  private network = getNetworkInfo();
  
  startTiming(label: string) {
    this.metrics.set(`${label}_start`, performance.now());
  }
  
  endTiming(label: string) {
    const start = this.metrics.get(`${label}_start`);
    if (start) {
      const duration = performance.now() - start;
      this.metrics.set(label, duration);
      
      // Log slow operations on fast networks (potential issues)
      if (this.network.quality > 0.8 && duration > 1000) {
        console.warn(`Slow operation detected: ${label} took ${duration}ms on fast network`);
      }
      
      return duration;
    }
    return 0;
  }
  
  getMetrics() {
    return Object.fromEntries(this.metrics);
  }
  
  reportVitals() {
    if (typeof window === 'undefined') return;

    // Report Core Web Vitals (requires web-vitals package)
    console.log('Performance monitoring enabled. Install web-vitals package for detailed metrics.');

    // Basic performance metrics using native APIs
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        console.log('Navigation Timing:', {
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
          loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
          firstByte: navigation.responseStart - navigation.requestStart
        });
      }
    }
  }
}

/**
 * Adaptive loading hook
 */
export function useAdaptiveLoading() {
  const network = getNetworkInfo();
  const imageSettings = getOptimizedImageSettings();
  const animationSettings = getAnimationSettings();
  const bundleStrategy = getBundleLoadingStrategy();
  
  return {
    network,
    imageSettings,
    animationSettings,
    bundleStrategy,
    shouldLazyLoad,
    isSlowConnection: network.quality < 0.6,
    isSaveDataMode: (network as any).saveData || false,
    shouldPreload: network.quality > 0.7 && !(network as any).saveData,
  };
}

/**
 * Image optimization utilities
 */
export const ImageOptimizer = {
  /**
   * Get optimized image URL with quality and format parameters
   */
  getOptimizedUrl(src: string, width?: number, height?: number): string {
    const settings = getOptimizedImageSettings();
    const params = new URLSearchParams();
    
    if (width) params.set('w', width.toString());
    if (height) params.set('h', height.toString());
    params.set('q', Math.round(settings.quality * 100).toString());
    
    if (settings.format !== 'auto') {
      params.set('f', settings.format);
    }
    
    return `${src}?${params.toString()}`;
  },
  
  /**
   * Get responsive image sizes based on network
   */
  getResponsiveSizes(): string {
    const network = getNetworkInfo();
    
    if (network.quality < 0.6) {
      return '(max-width: 768px) 100vw, 50vw';
    } else if (network.quality < 0.8) {
      return '(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw';
    } else {
      return '(max-width: 768px) 100vw, (max-width: 1200px) 75vw, (max-width: 1600px) 50vw, 33vw';
    }
  },
  
  /**
   * Create optimized image component props
   */
  getImageProps(src: string, alt: string, width?: number, height?: number) {
    const settings = getOptimizedImageSettings();
    
    return {
      src: this.getOptimizedUrl(src, width, height),
      alt,
      loading: settings.lazy ? 'lazy' as const : 'eager' as const,
      sizes: this.getResponsiveSizes(),
      placeholder: settings.placeholder,
      priority: settings.priority === 'high',
      quality: Math.round(settings.quality * 100),
    };
  }
};

/**
 * Network-aware component loader
 */
export function createNetworkAwareLoader<T>(
  lightComponent: () => Promise<T>,
  heavyComponent: () => Promise<T>
) {
  return () => {
    const network = getNetworkInfo();
    
    if (network.quality < 0.6 || (network as any).saveData) {
      return lightComponent();
    } else {
      return heavyComponent();
    }
  };
}

// Initialize performance monitoring
export const performanceMonitor = new PerformanceMonitor();
