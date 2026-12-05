import { useEffect, useState } from 'react';
import { ArrowLeftRight, Globe, RefreshCw } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import '../styles/currency.css';

const readSavedCurrency = (key, fallback, currencies) => {
  try {
    const saved = localStorage.getItem(key);
    return saved && currencies.some((item) => item.code === saved) ? saved : fallback;
  } catch {
    return fallback;
  }
};

const CurrencyConverter = () => {
  const {
    currency: to,
    setCurrency,
    currencies,
    convert,
    formatAmount,
    rateStatus,
    lastUpdated,
    refreshRates,
  } = useCurrency();
  const { language, t } = useLanguage();
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState(() => readSavedCurrency('skyhigh-currency-from', 'USD', currencies));

  useEffect(() => {
    try {
      localStorage.setItem('skyhigh-currency-from', from);
    } catch {
      // ignore storage failures
    }
  }, [from]);

  const numericAmount = Number(amount);
  const isValid = Number.isFinite(numericAmount) && numericAmount > 0;
  const converted = isValid ? convert(numericAmount, from, to) : 0;

  const swapCurrencies = () => {
    const previousTo = to;
    setFrom(previousTo);
    setCurrency(from);
  };

  const formatUpdated = (value) => {
    try {
      const locale = { en: 'en-US', hi: 'hi-IN', fr: 'fr-FR' }[language] ?? 'en-US';
      return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
        new Date(value),
      );
    } catch {
      return '';
    }
  };

  const statusLabel =
    rateStatus === 'live' ? t('currency.live') : rateStatus === 'loading' ? t('currency.loading') : t('currency.fallback');
  const updatedLabel = rateStatus === 'live' && lastUpdated ? t('currency.updated', { time: formatUpdated(lastUpdated) }) : '';

  return (
    <div className="currency-converter">
      <div className="cc-header">
        <Globe size={21} />
        <h3>{t('currency.title')}</h3>
        <span className={`cc-badge ${rateStatus}`}>{statusLabel}</span>
        <button
          type="button"
          className={`cc-refresh ${rateStatus === 'loading' ? 'loading' : ''}`}
          onClick={refreshRates}
          aria-label={t('currency.refresh')}
          title={t('currency.refresh')}
        >
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="cc-field">
        <label className="sr-only" htmlFor="currency-amount">{t('currency.amount')}</label>
        <input
          id="currency-amount"
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder={t('currency.amount')}
        />
        <label className="sr-only" htmlFor="currency-from">{t('currency.from')}</label>
        <select
          id="currency-from"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
        >
          {currencies.map((item) => (
            <option key={item.code} value={item.code}>{item.code}</option>
          ))}
        </select>
      </div>

      <button type="button" className="cc-swap" onClick={swapCurrencies} aria-label={t('currency.swap')} title={t('currency.swap')}>
        <ArrowLeftRight size={17} />
      </button>

      <div className="cc-result">
        <label className="sr-only" htmlFor="currency-to">{t('currency.to')}</label>
        <span className="cc-result-value">{isValid ? formatAmount(converted, to) : '--'}</span>
        <select
          id="currency-to"
          value={to}
          onChange={(event) => setCurrency(event.target.value)}
        >
          {currencies.map((item) => (
            <option key={item.code} value={item.code}>{item.code}</option>
          ))}
        </select>
      </div>
      <p className="cc-result-label">{t('currency.converted')}</p>
      {updatedLabel && <p className="cc-status">{updatedLabel}</p>}
      <p className="cc-note">{t('currency.indicative')}</p>
    </div>
  );
};

export default CurrencyConverter;
