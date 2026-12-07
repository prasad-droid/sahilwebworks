import { useLanguage } from '../context/LanguageContext.jsx';
import './LanguageSwitcher.css';

/**
 * Marathi | English pill toggle used inside the navbar.
 */
export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-switcher" role="group" aria-label="भाषा निवड / Language selector">
      <button
        type="button"
        className={`lang-btn${lang === 'mr' ? ' is-active' : ''}`}
        onClick={() => setLang('mr')}
        aria-pressed={lang === 'mr'}
        lang="mr"
      >
        मराठी
      </button>
      <button
        type="button"
        className={`lang-btn${lang === 'en' ? ' is-active' : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        lang="en"
      >
        English
      </button>
    </div>
  );
}
