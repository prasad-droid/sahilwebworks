import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations.js';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'annapurna-lang';

/**
 * Provides the active language (mr | en) plus the translation dictionary.
 * Marathi is the default language and the choice is persisted locally.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'mr';
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'mr';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((l) => (l === 'mr' ? 'en' : 'mr')),
      t: translations[lang],
      /** Pick the right field of a bilingual object: pick({mr, en}) */
      pick: (obj) => (obj ? obj[lang] ?? obj.mr : ''),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
