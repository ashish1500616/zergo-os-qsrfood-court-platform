"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { RefreshCw, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useCurrency, useCurrencyConverter, useCurrencySelector } from '@/contexts/CurrencyContext';
import CurrencyConverter from '@/components/CurrencyConverter';

/**
 * Test component for currency conversion functionality
 * This component will be used for development testing and can be removed in production
 */
export default function CurrencyTestComponent() {
  const {
    selectedCurrency,
    exchangeRates,
    isLoading,
    error,
    lastUpdated,
    refreshRates,
    convertAmount,
    formatAmount
  } = useCurrency();

  const { currencies, setCurrency } = useCurrencySelector();

  // Test different price points
  const testPrices = [49, 129, 299];
  
  // Test currency conversion hook
  const starterConversion = useCurrencyConverter(49, 'USD');
  const growthConversion = useCurrencyConverter(129, 'USD');
  const enterpriseConversion = useCurrencyConverter(299, 'USD');

  const handleTestConversion = async () => {
    try {
      const converted = await convertAmount(100, 'USD');
      console.log(`100 USD = ${converted} ${selectedCurrency}`);
    } catch (err) {
      console.error('Test conversion failed:', err);
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Currency Conversion Test Suite</h2>
        <p className="text-muted-foreground">Testing currency conversion functionality and API integration</p>
      </div>

      {/* Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{selectedCurrency}</div>
              <div className="text-sm text-muted-foreground">Selected Currency</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <Clock className="w-5 h-5 text-yellow-500" />
                ) : error ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
                <span className="text-sm font-medium">
                  {isLoading ? 'Loading' : error ? 'Error' : 'Ready'}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">API Status</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold">
                {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Never'}
              </div>
              <div className="text-sm text-muted-foreground">Last Updated</div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button onClick={refreshRates} disabled={isLoading} size="sm">
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh Rates
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Currency Selector Test */}
      <Card>
        <CardHeader>
          <CardTitle>Currency Selector Test</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {currencies.map((currency) => (
              <Button
                key={currency.code}
                variant={selectedCurrency === currency.code ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrency(currency.code)}
                className="flex items-center gap-2"
              >
                <span>{currency.flag}</span>
                <span>{currency.code}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Price Conversion Test */}
      <Card>
        <CardHeader>
          <CardTitle>Price Conversion Test</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Starter Plan */}
            <div className="text-center p-4 border rounded-lg">
              <div className="text-lg font-semibold mb-2">Starter Plan</div>
              <div className="text-sm text-muted-foreground mb-2">Original: $49 USD</div>
              {starterConversion.isConverting ? (
                <Skeleton className="h-8 w-24 mx-auto" />
              ) : (
                <div className="text-2xl font-bold text-primary">
                  {starterConversion.formattedAmount}
                </div>
              )}
            </div>

            {/* Growth Plan */}
            <div className="text-center p-4 border rounded-lg">
              <div className="text-lg font-semibold mb-2">Growth Plan</div>
              <div className="text-sm text-muted-foreground mb-2">Original: $129 USD</div>
              {growthConversion.isConverting ? (
                <Skeleton className="h-8 w-24 mx-auto" />
              ) : (
                <div className="text-2xl font-bold text-primary">
                  {growthConversion.formattedAmount}
                </div>
              )}
            </div>

            {/* Enterprise Plan */}
            <div className="text-center p-4 border rounded-lg">
              <div className="text-lg font-semibold mb-2">Enterprise Plan</div>
              <div className="text-sm text-muted-foreground mb-2">Original: $299 USD</div>
              {enterpriseConversion.isConverting ? (
                <Skeleton className="h-8 w-24 mx-auto" />
              ) : (
                <div className="text-2xl font-bold text-primary">
                  {enterpriseConversion.formattedAmount}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 text-center">
            <Button onClick={handleTestConversion} variant="outline" size="sm">
              Test $100 USD Conversion
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Exchange Rates Display */}
      {exchangeRates && (
        <Card>
          <CardHeader>
            <CardTitle>Current Exchange Rates (Base: USD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {currencies.map((currency) => {
                const rate = exchangeRates.rates[currency.code];
                return (
                  <div key={currency.code} className="text-center p-3 border rounded-lg">
                    <div className="text-lg mb-1">{currency.flag}</div>
                    <div className="font-semibold">{currency.code}</div>
                    <div className="text-sm text-muted-foreground">
                      {rate ? rate.toFixed(4) : 'N/A'}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Full Currency Converter Component Test */}
      <Card>
        <CardHeader>
          <CardTitle>Currency Converter Component Test</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <CurrencyConverter
            baseAmount={149}
            baseCurrency="USD"
            showSelector={true}
            compact={false}
          />
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Error Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="destructive" className="mb-2">Error</Badge>
            <p className="text-sm text-red-600">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Indian Market Badge */}
      {selectedCurrency === 'INR' && (
        <div className="text-center">
          <Badge variant="secondary" className="text-lg px-4 py-2">
            🇮🇳 Indian Market Mode Active
          </Badge>
        </div>
      )}
    </div>
  );
}
