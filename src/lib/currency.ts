/**
 * Currency Conversion API Integration
 * Provides real-time currency conversion with caching and fallback mechanisms
 */

export interface ExchangeRates {
  [key: string]: number;
}

export interface CurrencyData {
  base: string;
  date: string;
  rates: ExchangeRates;
  timestamp: number;
}

export interface SupportedCurrency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

// Supported currencies for the Indian QSR market
export const SUPPORTED_CURRENCIES: SupportedCurrency[] = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
];

// Default currency for Indian market
export const DEFAULT_CURRENCY = 'INR';

// Cache configuration
const CACHE_KEY = 'currency_rates';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

// API configuration
const API_BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

/**
 * Fallback exchange rates (approximate) in case API fails
 * These should be updated periodically
 */
const FALLBACK_RATES: ExchangeRates = {
  INR: 83.12,
  USD: 1.00,
  EUR: 0.85,
  GBP: 0.73,
  AUD: 1.52,
  CAD: 1.36,
};

/**
 * Get cached currency data from localStorage
 */
function getCachedRates(): CurrencyData | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const data: CurrencyData = JSON.parse(cached);
    const now = Date.now();
    
    // Check if cache is still valid
    if (now - data.timestamp < CACHE_DURATION) {
      return data;
    }
    
    // Cache expired, remove it
    localStorage.removeItem(CACHE_KEY);
    return null;
  } catch (error) {
    console.warn('Failed to read currency cache:', error);
    return null;
  }
}

/**
 * Cache currency data to localStorage
 */
function setCachedRates(data: CurrencyData): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to cache currency data:', error);
  }
}

/**
 * Fetch exchange rates from API
 */
async function fetchExchangeRates(baseCurrency: string = 'USD'): Promise<CurrencyData> {
  const response = await fetch(`${API_BASE_URL}/${baseCurrency}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  
  return {
    base: data.base,
    date: data.date,
    rates: data.rates,
    timestamp: Date.now(),
  };
}

/**
 * Get exchange rates with caching and fallback
 */
export async function getExchangeRates(baseCurrency: string = 'USD'): Promise<CurrencyData> {
  // Try to get cached data first
  const cached = getCachedRates();
  if (cached && cached.base === baseCurrency) {
    return cached;
  }
  
  try {
    // Fetch fresh data from API
    const data = await fetchExchangeRates(baseCurrency);
    
    // Cache the fresh data
    setCachedRates(data);
    
    return data;
  } catch (error) {
    console.warn('Failed to fetch exchange rates:', error);
    
    // Return cached data even if expired, if available
    if (cached) {
      console.log('Using expired cache due to API failure');
      return cached;
    }
    
    // Last resort: use fallback rates
    console.log('Using fallback exchange rates');
    return {
      base: baseCurrency,
      date: new Date().toISOString().split('T')[0],
      rates: FALLBACK_RATES,
      timestamp: Date.now(),
    };
  }
}

/**
 * Convert amount from one currency to another
 */
export async function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): Promise<number> {
  if (fromCurrency === toCurrency) {
    return amount;
  }
  
  try {
    const rates = await getExchangeRates('USD');
    
    // Convert to USD first, then to target currency
    const usdAmount = fromCurrency === 'USD' ? amount : amount / rates.rates[fromCurrency];
    const convertedAmount = toCurrency === 'USD' ? usdAmount : usdAmount * rates.rates[toCurrency];
    
    return Math.round(convertedAmount * 100) / 100; // Round to 2 decimal places
  } catch (error) {
    console.error('Currency conversion failed:', error);
    throw new Error('Unable to convert currency at this time');
  }
}

/**
 * Format currency amount with proper symbol and locale
 */
export function formatCurrency(
  amount: number,
  currencyCode: string,
  locale: string = 'en-IN'
): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  
  if (!currency) {
    return `${amount} ${currencyCode}`;
  }
  
  try {
    // Use Intl.NumberFormat for proper formatting
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    
    return formatter.format(amount);
  } catch (error) {
    // Fallback to manual formatting
    const formattedAmount = amount.toLocaleString(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    
    return `${currency.symbol}${formattedAmount}`;
  }
}

/**
 * Get currency symbol by code
 */
export function getCurrencySymbol(currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency?.symbol || currencyCode;
}

/**
 * Get currency name by code
 */
export function getCurrencyName(currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency?.name || currencyCode;
}

/**
 * Check if currency is supported
 */
export function isSupportedCurrency(currencyCode: string): boolean {
  return SUPPORTED_CURRENCIES.some(c => c.code === currencyCode);
}

/**
 * Detect if user is likely from Indian market
 */
function detectIndianMarket(): boolean {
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

    // Check browser locale
    const locale = navigator.language || '';
    if (locale.includes('IN') || locale.startsWith('hi')) {
      return true;
    }

    return false;
  } catch (error) {
    console.warn('Failed to detect Indian market:', error);
    return false;
  }
}

/**
 * Get user's preferred currency from localStorage or detect from locale
 */
export function getPreferredCurrency(): string {
  if (typeof window === 'undefined') return DEFAULT_CURRENCY;

  try {
    // Check localStorage first
    const saved = localStorage.getItem('preferred_currency');
    if (saved && isSupportedCurrency(saved)) {
      return saved;
    }

    // Prioritize INR for Indian market detection
    if (detectIndianMarket()) {
      return 'INR';
    }

    // Try to detect from browser locale
    const locale = navigator.language || 'en-IN';

    if (locale.includes('IN')) return 'INR';
    if (locale.includes('US')) return 'USD';
    if (locale.includes('GB')) return 'GBP';
    if (locale.includes('EU') || locale.includes('DE') || locale.includes('FR')) return 'EUR';
    if (locale.includes('AU')) return 'AUD';
    if (locale.includes('CA')) return 'CAD';

    return DEFAULT_CURRENCY;
  } catch (error) {
    console.warn('Failed to get preferred currency:', error);
    return DEFAULT_CURRENCY;
  }
}

/**
 * Save user's preferred currency
 */
export function setPreferredCurrency(currencyCode: string): void {
  if (typeof window === 'undefined') return;
  
  if (!isSupportedCurrency(currencyCode)) {
    console.warn('Unsupported currency code:', currencyCode);
    return;
  }
  
  try {
    localStorage.setItem('preferred_currency', currencyCode);
  } catch (error) {
    console.warn('Failed to save preferred currency:', error);
  }
}
