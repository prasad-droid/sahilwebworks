import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// USD is the base currency. Fallback rates are used only if the live feed is unavailable.
export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$', fallbackRate: 1, locale: 'en-US' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', fallbackRate: 83.5, locale: 'en-IN' },
  { code: 'EUR', name: 'Euro', symbol: '€', fallbackRate: 0.92, locale: 'fr-FR' },
  { code: 'GBP', name: 'British Pound', symbol: '£', fallbackRate: 0.79, locale: 'en-GB' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED', fallbackRate: 3.67, locale: 'en-AE' },
];

const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const fallbackRates = Object.fromEntries(CURRENCIES.map((item) => [item.code, item.fallbackRate]));
const defaultCurrency = 'INR';

const findCurrency = (code) => CURRENCIES.find((item) => item.code === code) ?? CURRENCIES[0];

const CurrencyContext = createContext(null);

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrencyState] = useState(() => {
    try {
      const saved = localStorage.getItem('skyhigh-currency');
      return CURRENCIES.some((item) => item.code === saved) ? saved : defaultCurrency;
    } catch {
      return defaultCurrency;
    }
  });
  const [rates, setRates] = useState(fallbackRates);
  const [rateStatus, setRateStatus] = useState('loading');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  const refreshRates = useCallback(() => setRefreshCount((count) => count + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    const loadRates = async () => {
      setRateStatus('loading');
      try {
        const response = await fetch(RATES_URL, { signal: controller.signal });
        if (!response.ok) throw new Error('Rate request failed');

        const data = await response.json();
        if (data.result !== 'success' || !data.rates || typeof data.rates !== 'object') {
          throw new Error('Invalid rate data');
        }

        const nextRates = { ...fallbackRates };
        for (const { code } of CURRENCIES) {
          const rate = Number(data.rates[code]);
          if (Number.isFinite(rate) && rate > 0) nextRates[code] = rate;
        }

        setRates(nextRates);
        setLastUpdated(data.time_last_update_utc ?? null);
        setRateStatus('live');
      } catch (error) {
        if (error?.name === 'AbortError') return;
        setRates(fallbackRates);
        setLastUpdated(null);
        setRateStatus('fallback');
      }
    };

    loadRates();
    return () => controller.abort();
  }, [refreshCount]);

  useEffect(() => {
    try {
      localStorage.setItem('skyhigh-currency', currency);
    } catch {
      // ignore storage failures
    }
  }, [currency]);

  const setCurrency = (code) => {
    if (CURRENCIES.some((item) => item.code === code)) setCurrencyState(code);
  };

  const convert = (amount, from, to) => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount)) return 0;
    const fromRate = rates[from] ?? fallbackRates[from] ?? 1;
    const toRate = rates[to] ?? fallbackRates[to] ?? 1;
    return (numericAmount / fromRate) * toRate;
  };

  const formatAmount = (amount, code = currency, maximumFractionDigits = 2) => {
    const target = findCurrency(code);
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount)) return '--';
    try {
      return new Intl.NumberFormat(target.locale, {
        style: 'currency',
        currency: target.code,
        maximumFractionDigits,
      }).format(numericAmount);
    } catch {
      return `${target.symbol}${numericAmount.toFixed(maximumFractionDigits)}`;
    }
  };

  const value = {
    currency,
    setCurrency,
    currencies: CURRENCIES,
    convert,
    formatAmount,
    rates,
    rateStatus,
    lastUpdated,
    refreshRates,
  };

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
