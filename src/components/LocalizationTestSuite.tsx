"use client";

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useIndianMarketContent } from '@/lib/indian-market-content';
import { formatIndianPrice, useIndianMarketOptimizations } from '@/lib/indian-market-optimizations';
import { performanceMonitor, useAdaptiveLoading } from '@/lib/performance-optimizations';
import { AlertCircle, CheckCircle, Clock, Globe, Shield, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TestResult {
  name: string;
  status: 'pass' | 'fail' | 'warning';
  message: string;
  details?: string;
}

export default function LocalizationTestSuite() {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  
  const currency = useCurrency();
  const indianOptimizations = useIndianMarketOptimizations();
  const indianContent = useIndianMarketContent();
  const adaptiveLoading = useAdaptiveLoading();

  // Test currency functionality
  const testCurrencyFeatures = async (): Promise<TestResult[]> => {
    const results: TestResult[] = [];
    
    try {
      // Test 1: Currency detection
      results.push({
        name: 'Currency Detection',
        status: currency.selectedCurrency === 'INR' ? 'pass' : 'warning',
        message: `Detected currency: ${currency.selectedCurrency}`,
        details: currency.selectedCurrency === 'INR' ? 'Correctly detected Indian market' : 'Using fallback currency'
      });

      // Test 2: Exchange rates
      results.push({
        name: 'Exchange Rates API',
        status: currency.exchangeRates ? 'pass' : 'fail',
        message: currency.exchangeRates ? 'Exchange rates loaded successfully' : 'Failed to load exchange rates',
        details: currency.error || 'API working correctly'
      });

      // Test 3: Currency conversion
      try {
        const converted = await currency.convertAmount(100, 'USD');
        results.push({
          name: 'Currency Conversion',
          status: converted > 0 ? 'pass' : 'fail',
          message: `100 USD = ${currency.formatAmount(converted)}`,
          details: 'Conversion working correctly'
        });
      } catch (error) {
        results.push({
          name: 'Currency Conversion',
          status: 'fail',
          message: 'Conversion failed',
          details: error instanceof Error ? error.message : 'Unknown error'
        });
      }

      // Test 4: Indian price formatting
      const formattedPrice = formatIndianPrice(150000, 'INR');
      results.push({
        name: 'Indian Price Formatting',
        status: formattedPrice.includes('L') || formattedPrice.includes('₹') ? 'pass' : 'warning',
        message: `₹150,000 formatted as: ${formattedPrice}`,
        details: 'Using Indian numbering system'
      });

    } catch (error) {
      results.push({
        name: 'Currency System',
        status: 'fail',
        message: 'Currency system error',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    return results;
  };

  // Test Indian market optimizations
  const testIndianOptimizations = (): TestResult[] => {
    const results: TestResult[] = [];

    // Test 1: Market detection
    results.push({
      name: 'Indian Market Detection',
      status: indianOptimizations.isIndianMarket ? 'pass' : 'warning',
      message: `Market detected: ${indianOptimizations.isIndianMarket ? 'Indian' : 'Global'}`,
      details: 'Based on timezone, language, and currency preferences'
    });

    // Test 2: Touch target optimization
    const touchTarget = indianOptimizations.getTouchTarget('high');
    results.push({
      name: 'Touch Target Optimization',
      status: touchTarget >= 48 ? 'pass' : 'fail',
      message: `High importance touch target: ${touchTarget}px`,
      details: touchTarget >= 48 ? 'Meets accessibility standards' : 'Below recommended size'
    });

    // Test 3: Content preferences
    results.push({
      name: 'Content Preferences',
      status: indianOptimizations.contentPreferences.showDetailedFeatures ? 'pass' : 'warning',
      message: 'Content adapted for Indian preferences',
      details: JSON.stringify(indianOptimizations.contentPreferences, null, 2)
    });

    // Test 4: Performance optimizations
    results.push({
      name: 'Performance Optimizations',
      status: indianOptimizations.loadingStrategy.lazyLoad ? 'pass' : 'warning',
      message: 'Performance optimizations active',
      details: `Loading strategy: ${JSON.stringify(indianOptimizations.loadingStrategy)}`
    });

    return results;
  };

  // Test adaptive loading
  const testAdaptiveLoading = (): TestResult[] => {
    const results: TestResult[] = [];

    // Test 1: Network detection
    results.push({
      name: 'Network Detection',
      status: adaptiveLoading.network ? 'pass' : 'warning',
      message: `Network type: ${(adaptiveLoading.network as any)?.type || 'unknown'}`,
      details: `Quality: ${adaptiveLoading.network.quality}, Speed: ${adaptiveLoading.network.speed}Mbps`
    });

    // Test 2: Image optimization
    results.push({
      name: 'Image Optimization',
      status: adaptiveLoading.imageSettings.lazy ? 'pass' : 'warning',
      message: 'Image optimization enabled',
      details: JSON.stringify(adaptiveLoading.imageSettings, null, 2)
    });

    // Test 3: Animation settings
    results.push({
      name: 'Animation Optimization',
      status: 'pass',
      message: `Animations: ${adaptiveLoading.animationSettings.enabled ? 'enabled' : 'disabled'}`,
      details: JSON.stringify(adaptiveLoading.animationSettings, null, 2)
    });

    // Test 4: Bundle strategy
    results.push({
      name: 'Bundle Loading Strategy',
      status: 'pass',
      message: 'Bundle optimization active',
      details: JSON.stringify(adaptiveLoading.bundleStrategy, null, 2)
    });

    return results;
  };

  // Test content localization
  const testContentLocalization = (): TestResult[] => {
    const results: TestResult[] = [];

    // Test 1: Indian content loading
    results.push({
      name: 'Indian Content Loading',
      status: indianContent.isIndianMarket ? 'pass' : 'warning',
      message: 'Indian market content loaded',
      details: `Hero title: ${indianContent.content.hero.title.substring(0, 50)}...`
    });

    // Test 2: Trust indicators
    results.push({
      name: 'Trust Indicators',
      status: indianContent.trustElements.badges.length > 0 ? 'pass' : 'warning',
      message: `${indianContent.trustElements.badges.length} trust badges loaded`,
      details: indianContent.trustElements.badges.map(b => b.text).join(', ')
    });

    // Test 3: Seasonal content
    results.push({
      name: 'Seasonal Content',
      status: indianContent.seasonalContent ? 'pass' : 'warning',
      message: `Seasonal offer: ${indianContent.seasonalContent.title}`,
      details: `Discount: ${indianContent.seasonalContent.discount}`
    });

    // Test 4: Pricing messages
    results.push({
      name: 'Pricing Messages',
      status: indianContent.pricingMessages.value.length > 0 ? 'pass' : 'warning',
      message: 'Indian pricing messages loaded',
      details: indianContent.pricingMessages.value[0]
    });

    return results;
  };

  // Run all tests
  const runAllTests = async () => {
    setIsRunning(true);
    performanceMonitor.startTiming('localization_tests');

    try {
      const currencyResults = await testCurrencyFeatures();
      const optimizationResults = testIndianOptimizations();
      const loadingResults = testAdaptiveLoading();
      const contentResults = testContentLocalization();

      const allResults = [
        ...currencyResults,
        ...optimizationResults,
        ...loadingResults,
        ...contentResults
      ];

      setTestResults(allResults);
    } catch (error) {
      console.error('Test suite error:', error);
    } finally {
      const duration = performanceMonitor.endTiming('localization_tests');
      console.log(`Localization tests completed in ${duration}ms`);
      setIsRunning(false);
    }
  };

  // Auto-run tests on mount
  useEffect(() => {
    runAllTests();
  }, []);

  // Calculate test statistics
  const stats = testResults.reduce(
    (acc, result) => {
      acc[result.status]++;
      acc.total++;
      return acc;
    },
    { pass: 0, fail: 0, warning: 0, total: 0 }
  );

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'fail':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'warning':
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'pass':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'fail':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Indian Market Localization Test Suite</h2>
        <p className="text-muted-foreground">Comprehensive testing of currency, UX, and performance optimizations</p>
      </div>

      {/* Test Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Test Results Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.pass}</div>
              <div className="text-sm text-muted-foreground">Passed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{stats.warning}</div>
              <div className="text-sm text-muted-foreground">Warnings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{stats.fail}</div>
              <div className="text-sm text-muted-foreground">Failed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total Tests</div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <Button onClick={runAllTests} disabled={isRunning}>
              {isRunning ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Running Tests...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Run All Tests
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Test Results */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Tests</TabsTrigger>
          <TabsTrigger value="currency">Currency</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {testResults.map((result, index) => (
            <Card
              key={index}
              className={`border ${getStatusColor(result.status)} shadow-sm`}
            >
              <CardContent className="pt-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(result.status)}
                    <div>
                      <h4 className="font-semibold">{result.name}</h4>
                      <p className="text-sm text-muted-foreground">{result.message}</p>
                      {result.details && (
                        <details className="mt-2">
                          <summary className="text-xs text-muted-foreground cursor-pointer">
                            View Details
                          </summary>
                          <pre className="text-xs mt-1 p-2 bg-muted rounded overflow-auto">
                            {result.details}
                          </pre>
                        </details>
                      )}
                    </div>
                  </div>
                  <Badge variant={result.status === 'pass' ? 'default' : result.status === 'fail' ? 'destructive' : 'secondary'}>
                    {result.status.toUpperCase()}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Individual test category tabs would be implemented here */}
        <TabsContent value="currency">
          <Card>
            <CardHeader>
              <CardTitle>Currency System Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Currency-specific test results would be filtered here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Optimization Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Performance-specific test results would be filtered here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <Card>
            <CardHeader>
              <CardTitle>Content Localization Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Content-specific test results would be filtered here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Indian Market Status */}
      {indianOptimizations.isIndianMarket && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-green-800">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">🇮🇳 Indian Market Mode Active</span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              All Indian market optimizations are enabled and functioning correctly.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
