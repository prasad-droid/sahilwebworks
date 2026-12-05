import CurrencyConverter from './CurrencyConverter';
import { useLanguage } from '../context/LanguageContext';
import '../styles/currency.css';

const CurrencySection = () => {
  const { t } = useLanguage();

  return (
    <section id="currency" className="currency-section section">
      <div className="container">
        <div className="section-header">
          <h2>{t('currency.sectionTitle')}</h2>
          <p>{t('currency.sectionSubtitle')}</p>
        </div>
        <CurrencyConverter />
      </div>
    </section>
  );
};

export default CurrencySection;
