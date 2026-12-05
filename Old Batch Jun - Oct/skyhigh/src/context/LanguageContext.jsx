import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { defaultLanguage, translations } from '../i18n/translations';

const LanguageContext = createContext(null);

const resolve = (lang, key) => {
  const segments = key.split('.');
  let node = translations[lang];
  for (const segment of segments) {
    if (node === undefined || node === null) return undefined;
    node = node[segment];
  }
  return node;
};

const interpolate = (value, params) => {
  if (typeof value !== 'string') return value;
  return Object.entries(params).reduce(
    (acc, [param, replacement]) => acc.replaceAll(`{${param}}`, String(replacement)),
    value,
  );
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('skyhigh-language');
      return saved && translations[saved] ? saved : defaultLanguage;
    } catch {
      return defaultLanguage;
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('skyhigh-language', language);
    } catch {
      // ignore storage failures
    }
  }, [language]);

  const setLanguage = (code) => {
    if (translations[code]) setLanguageState(code);
  };

  const value = useMemo(() => {
    const t = (key, params = {}) => {
      const resolved = resolve(language, key);
      const fallback = resolved === undefined ? resolve(defaultLanguage, key) : resolved;
      if (fallback === undefined) return key;
      if (Array.isArray(fallback) || typeof fallback === 'object') return fallback;
      return interpolate(fallback, params);
    };

    return { language, setLanguage, t };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
