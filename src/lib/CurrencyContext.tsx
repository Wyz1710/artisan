import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface Currency {
  code: string;
  symbol: string;
  name: string;
}

interface ExchangeRates {
  [key: string]: number;
}

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  convertPrice: (priceUSD: number) => number;
  formatPrice: (priceUSD: number) => string;
  exchangeRates: ExchangeRates;
  loading: boolean;
}

const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'MXN', symbol: 'MX$', name: 'Mexican Peso' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar' },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone' },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone' },
  { code: 'PLN', symbol: 'zł', name: 'Polish Zloty' },
  { code: 'THB', symbol: '฿', name: 'Thai Baht' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
];

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = 'preferred-currency';
const RATES_STORAGE_KEY = 'exchange-rates';
const RATES_TIMESTAMP_KEY = 'exchange-rates-timestamp';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(SUPPORTED_CURRENCIES[0]); // Default to USD
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({ USD: 1 });
  const [loading, setLoading] = useState(true);

  // Detect user's currency based on locale
  const detectUserCurrency = (): Currency => {
    try {
      // Try to get from localStorage first
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const storedCurrency = JSON.parse(stored);
        const found = SUPPORTED_CURRENCIES.find(c => c.code === storedCurrency.code);
        if (found) return found;
      }

      // Detect from browser locale - simplified approach
      const locale = navigator.language || 'en-US';
      
      // Map common locales to currencies
      const localeMap: { [key: string]: string } = {
        'en-US': 'USD',
        'en-GB': 'GBP',
        'en-CA': 'CAD',
        'en-AU': 'AUD',
        'en-NZ': 'NZD',
        'ja': 'JPY',
        'zh-CN': 'CNY',
        'hi': 'INR',
        'es-MX': 'MXN',
        'pt-BR': 'BRL',
        'de': 'EUR',
        'fr': 'EUR',
        'it': 'EUR',
        'es': 'EUR',
      };

      const localePrefix = locale.split('-')[0];
      const currencyCode = localeMap[locale] || localeMap[localePrefix] || 'USD';
      
      const detected = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
      return detected || SUPPORTED_CURRENCIES[0];
    } catch (error) {
      console.error('Error detecting currency:', error);
      return SUPPORTED_CURRENCIES[0];
    }
  };

  // Fetch exchange rates from API
  const fetchExchangeRates = async () => {
    try {
      // Check if we have cached rates
      const cachedRates = localStorage.getItem(RATES_STORAGE_KEY);
      const cachedTimestamp = localStorage.getItem(RATES_TIMESTAMP_KEY);

      if (cachedRates && cachedTimestamp) {
        const timestamp = parseInt(cachedTimestamp);
        const now = Date.now();

        // Use cached rates if less than 24 hours old
        if (now - timestamp < CACHE_DURATION) {
          console.log('Using cached exchange rates');
          setExchangeRates(JSON.parse(cachedRates));
          setLoading(false);
          return;
        }
      }

      // Fetch fresh rates from API (using exchangerate-api.com free tier)
      console.log('Fetching fresh exchange rates...');
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      
      if (!response.ok) {
        throw new Error('Failed to fetch exchange rates');
      }

      const data = await response.json();
      const rates = data.rates;

      // Cache the rates
      localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(rates));
      localStorage.setItem(RATES_TIMESTAMP_KEY, Date.now().toString());

      setExchangeRates(rates);
      console.log('Exchange rates updated successfully');
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      // Use fallback rates if API fails
      setExchangeRates({
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
        CAD: 1.36,
        AUD: 1.53,
        JPY: 149.50,
        CNY: 7.24,
        INR: 83.12,
        MXN: 17.15,
        BRL: 4.97,
        ZAR: 18.65,
        SGD: 1.34,
        NZD: 1.64,
        CHF: 0.88,
        SEK: 10.48,
        NOK: 10.73,
        DKK: 6.87,
        PLN: 3.98,
        THB: 35.12,
        MYR: 4.72,
      });
    } finally {
      setLoading(false);
    }
  };

  // Initialize currency and fetch rates
  useEffect(() => {
    const detectedCurrency = detectUserCurrency();
    setCurrencyState(detectedCurrency);
    fetchExchangeRates();
  }, []);

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCurrency));
  };

  const convertPrice = (priceUSD: number): number => {
    const rate = exchangeRates[currency.code] || 1;
    return priceUSD * rate;
  };

  const formatPrice = (priceUSD: number): string => {
    const convertedPrice = convertPrice(priceUSD);
    
    // Special formatting for currencies without decimals (like JPY)
    const decimals = ['JPY', 'KRW'].includes(currency.code) ? 0 : 2;
    
    return `${currency.symbol}${convertedPrice.toFixed(decimals)}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        convertPrice,
        formatPrice,
        exchangeRates,
        loading,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

/**
 * Safe version of useCurrency that returns default values if used outside provider
 * instead of throwing an error.
 */
export function useCurrencySafe() {
  try {
    const context = useContext(CurrencyContext);
    if (!context) {
      // Return default USD currency formatting
      return {
        currency: SUPPORTED_CURRENCIES[0], // USD
        setCurrency: () => {},
        convertPrice: (price: number) => price,
        formatPrice: (price: number) => `$${price.toFixed(2)}`,
        exchangeRates: { USD: 1 },
        loading: false,
      };
    }
    return context;
  } catch (error) {
    console.warn('useCurrencySafe: Currency context not available, using USD defaults');
    // Return default USD currency formatting
    return {
      currency: SUPPORTED_CURRENCIES[0], // USD
      setCurrency: () => {},
      convertPrice: (price: number) => price,
      formatPrice: (price: number) => `$${price.toFixed(2)}`,
      exchangeRates: { USD: 1 },
      loading: false,
    };
  }
}

// Export CurrencyContext for safe usage
export { CurrencyContext };

export { SUPPORTED_CURRENCIES };
export type { Currency };