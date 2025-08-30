"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { RefreshCw, TrendingUp, Globe, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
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

interface CurrencyConverterProps {
  /** Base amount in USD to convert */
  baseAmount: number;
  /** Base currency (default: USD) */
  baseCurrency?: string;
  /** Show currency selector */
  showSelector?: boolean;
  /** Compact mode for inline display */
  compact?: boolean;
  /** Custom styling classes */
  className?: string;
  /** Callback when currency changes */
  onCurrencyChange?: (currency: string, convertedAmount: number) => void;
}

export default function CurrencyConverter({
  baseAmount,
  baseCurrency = 'USD',
  showSelector = true,
  compact = false,
  className = '',
  onCurrencyChange
}: CurrencyConverterProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<string>(DEFAULT_CURRENCY);
  const [convertedAmount, setConvertedAmount] = useState<number>(baseAmount);
  const [exchangeRates, setExchangeRates] = useState<CurrencyData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Initialize preferred currency
  useEffect(() => {
    const preferred = getPreferredCurrency();
    setSelectedCurrency(preferred);
  }, []);

  // Fetch exchange rates
  const fetchRates = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const rates = await getExchangeRates(baseCurrency);
      setExchangeRates(rates);
      setLastUpdated(new Date());
      
      // Convert the base amount to selected currency
      const converted = await convertCurrency(baseAmount, baseCurrency, selectedCurrency);
      setConvertedAmount(converted);
      
      if (onCurrencyChange) {
        onCurrencyChange(selectedCurrency, converted);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch exchange rates';
      setError(errorMessage);
      toast.error('Currency conversion failed', {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load and when base amount or currency changes
  useEffect(() => {
    fetchRates();
  }, [baseAmount, baseCurrency, selectedCurrency]);

  // Handle currency selection
  const handleCurrencyChange = async (newCurrency: string) => {
    setSelectedCurrency(newCurrency);
    setPreferredCurrency(newCurrency);
    
    if (exchangeRates) {
      try {
        const converted = await convertCurrency(baseAmount, baseCurrency, newCurrency);
        setConvertedAmount(converted);
        
        if (onCurrencyChange) {
          onCurrencyChange(newCurrency, converted);
        }
      } catch (err) {
        console.error('Conversion failed:', err);
      }
    }
  };

  // Manual refresh
  const handleRefresh = () => {
    fetchRates();
    toast.success('Exchange rates updated');
  };

  // Get currency info
  const selectedCurrencyInfo = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency);
  const baseCurrencyInfo = SUPPORTED_CURRENCIES.find(c => c.code === baseCurrency);

  // Compact mode rendering
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        {isLoading ? (
          <Skeleton className="h-6 w-20" />
        ) : error ? (
          <Badge variant="destructive" className="text-xs">
            <AlertCircle className="w-3 h-3 mr-1" />
            Error
          </Badge>
        ) : (
          <>
            <span className="font-semibold text-lg">
              {formatCurrency(convertedAmount, selectedCurrency)}
            </span>
            {showSelector && (
              <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
                <SelectTrigger className="w-20 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SUPPORTED_CURRENCIES.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      <div className="flex items-center gap-2">
                        <span>{currency.flag}</span>
                        <span>{currency.code}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </>
        )}
      </div>
    );
  }

  // Full component rendering
  return (
    <Card className={`w-full max-w-md ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Currency Converter
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
            className="h-8 w-8 p-0"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Base Amount Display */}
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Base Price</div>
          <div className="text-2xl font-bold">
            {baseCurrencyInfo?.flag} {formatCurrency(baseAmount, baseCurrency)}
          </div>
        </div>

        {/* Currency Selector */}
        {showSelector && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Convert to:</label>
            <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SUPPORTED_CURRENCIES.map((currency) => (
                  <SelectItem key={currency.code} value={currency.code}>
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{currency.flag}</span>
                      <div className="flex flex-col">
                        <span className="font-medium">{currency.code}</span>
                        <span className="text-xs text-muted-foreground">{currency.name}</span>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Converted Amount */}
        <div className="text-center p-4 bg-primary/5 border border-primary/20 rounded-lg">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-20 mx-auto" />
              <Skeleton className="h-8 w-32 mx-auto" />
            </div>
          ) : error ? (
            <div className="text-destructive">
              <AlertCircle className="w-5 h-5 mx-auto mb-2" />
              <div className="text-sm">{error}</div>
            </div>
          ) : (
            <>
              <div className="text-sm text-muted-foreground mb-1">Converted Price</div>
              <div className="text-3xl font-bold text-primary">
                {selectedCurrencyInfo?.flag} {formatCurrency(convertedAmount, selectedCurrency)}
              </div>
            </>
          )}
        </div>

        {/* Exchange Rate Info */}
        {exchangeRates && !isLoading && !error && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>
                1 {baseCurrency} = {exchangeRates.rates[selectedCurrency]?.toFixed(4)} {selectedCurrency}
              </span>
            </div>
            {lastUpdated && (
              <div>
                Updated: {lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </div>
        )}

        {/* Indian Market Badge */}
        {selectedCurrency === 'INR' && (
          <Badge variant="secondary" className="w-full justify-center">
            🇮🇳 Optimized for Indian Market
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

// Export specialized components
export const InlineCurrencyConverter = (props: Omit<CurrencyConverterProps, 'compact'>) => (
  <CurrencyConverter {...props} compact={true} />
);

export const CurrencySelector = ({ 
  value, 
  onValueChange, 
  className = '' 
}: { 
  value: string; 
  onValueChange: (value: string) => void; 
  className?: string; 
}) => (
  <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger className={`w-32 ${className}`}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {SUPPORTED_CURRENCIES.map((currency) => (
        <SelectItem key={currency.code} value={currency.code}>
          <div className="flex items-center gap-2">
            <span>{currency.flag}</span>
            <span>{currency.code}</span>
          </div>
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
