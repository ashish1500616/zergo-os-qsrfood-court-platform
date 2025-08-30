"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  SUPPORTED_CURRENCIES,
  DEFAULT_CURRENCY,
  getExchangeRates,
  convertCurrency,
  formatCurrency,
  getPreferredCurrency,
  setPreferredCurrency,
  type SupportedCurrency,
  type CurrencyData
} from '@/lib/currency';
import { toast } from 'sonner';

interface CurrencyContextType {
  // Current state
  selectedCurrency: string;
  exchangeRates: CurrencyData | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;

  // Actions
  setCurrency: (currency: string) => void;
  refreshRates: () => Promise<void>;
  convertAmount: (amount: number, fromCurrency?: string) => Promise<number>;
  formatAmount: (amount: number, currency?: string) => string;

  // Utilities
  getSupportedCurrencies: () => SupportedCurrency[];
  getCurrencyInfo: (code: string) => SupportedCurrency | undefined;
  isSupported: (code: string) => boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

interface CurrencyProviderProps {
  children: ReactNode;
  defaultCurrency?: string;
}

export function CurrencyProvider({ children, defaultCurrency }: CurrencyProviderProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<string>(defaultCurrency || DEFAULT_CURRENCY);
  const [exchangeRates, setExchangeRates] = useState<CurrencyData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Initialize preferred currency on mount
  useEffect(() => {
    const preferred = getPreferredCurrency();
    setSelectedCurrency(preferred);
  }, []);

  // Fetch exchange rates
  const fetchRates = async (showToast = false) => {
    setIsLoading(true);
    setError(null);

    try {
      const rates = await getExchangeRates('USD');
      setExchangeRates(rates);
      setLastUpdated(new Date());
      
      if (showToast) {
        toast.success('Exchange rates updated successfully');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch exchange rates';
      setError(errorMessage);
      
      if (showToast) {
        toast.error('Failed to update exchange rates', {
          description: errorMessage,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchRates();
  }, []);

  // Auto-refresh rates every hour
  useEffect(() => {
    const interval = setInterval(() => {
      fetchRates();
    }, 60 * 60 * 1000); // 1 hour

    return () => clearInterval(interval);
  }, []);

  // Handle currency change
  const setCurrency = (currency: string) => {
    if (!SUPPORTED_CURRENCIES.some(c => c.code === currency)) {
      console.warn('Unsupported currency:', currency);
      return;
    }

    setSelectedCurrency(currency);
    setPreferredCurrency(currency);
    
    toast.success(`Currency changed to ${currency}`, {
      description: `Prices will now be displayed in ${getCurrencyInfo(currency)?.name || currency}`,
    });
  };

  // Manual refresh
  const refreshRates = async () => {
    await fetchRates(true);
  };

  // Convert amount to selected currency
  const convertAmount = async (amount: number, fromCurrency: string = 'USD'): Promise<number> => {
    try {
      return await convertCurrency(amount, fromCurrency, selectedCurrency);
    } catch (err) {
      console.error('Currency conversion failed:', err);
      throw err;
    }
  };

  // Format amount in selected currency
  const formatAmount = (amount: number, currency?: string): string => {
    return formatCurrency(amount, currency || selectedCurrency);
  };

  // Get supported currencies
  const getSupportedCurrencies = (): SupportedCurrency[] => {
    return SUPPORTED_CURRENCIES;
  };

  // Get currency info by code
  const getCurrencyInfo = (code: string): SupportedCurrency | undefined => {
    return SUPPORTED_CURRENCIES.find(c => c.code === code);
  };

  // Check if currency is supported
  const isSupported = (code: string): boolean => {
    return SUPPORTED_CURRENCIES.some(c => c.code === code);
  };

  const contextValue: CurrencyContextType = {
    // State
    selectedCurrency,
    exchangeRates,
    isLoading,
    error,
    lastUpdated,

    // Actions
    setCurrency,
    refreshRates,
    convertAmount,
    formatAmount,

    // Utilities
    getSupportedCurrencies,
    getCurrencyInfo,
    isSupported,
  };

  return (
    <CurrencyContext.Provider value={contextValue}>
      {children}
    </CurrencyContext.Provider>
  );
}

// Custom hook to use currency context
export function useCurrency() {
  const context = useContext(CurrencyContext);
  
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  
  return context;
}

// Hook for currency conversion with caching
export function useCurrencyConverter(baseAmount: number, baseCurrency: string = 'USD') {
  const { selectedCurrency, convertAmount, formatAmount, isLoading } = useCurrency();
  const [convertedAmount, setConvertedAmount] = useState<number>(baseAmount);
  const [isConverting, setIsConverting] = useState(false);

  useEffect(() => {
    const convert = async () => {
      if (baseCurrency === selectedCurrency) {
        setConvertedAmount(baseAmount);
        return;
      }

      setIsConverting(true);
      try {
        const converted = await convertAmount(baseAmount, baseCurrency);
        setConvertedAmount(converted);
      } catch (error) {
        console.error('Conversion failed:', error);
        setConvertedAmount(baseAmount); // Fallback to original amount
      } finally {
        setIsConverting(false);
      }
    };

    convert();
  }, [baseAmount, baseCurrency, selectedCurrency, convertAmount]);

  return {
    convertedAmount,
    formattedAmount: formatAmount(convertedAmount),
    isConverting: isConverting || isLoading,
    selectedCurrency,
  };
}

// Hook for price display with multiple currencies
export function usePriceDisplay(prices: { [currency: string]: number }) {
  const { selectedCurrency, formatAmount } = useCurrency();
  
  const displayPrice = prices[selectedCurrency] || prices['USD'] || Object.values(prices)[0] || 0;
  const formattedPrice = formatAmount(displayPrice);
  
  return {
    price: displayPrice,
    formattedPrice,
    currency: selectedCurrency,
    hasPrice: displayPrice > 0,
  };
}

// Hook for currency selector component
export function useCurrencySelector() {
  const { 
    selectedCurrency, 
    setCurrency, 
    getSupportedCurrencies, 
    getCurrencyInfo,
    isLoading 
  } = useCurrency();

  return {
    selectedCurrency,
    setCurrency,
    currencies: getSupportedCurrencies(),
    selectedCurrencyInfo: getCurrencyInfo(selectedCurrency),
    isLoading,
  };
}

export default CurrencyContext;
