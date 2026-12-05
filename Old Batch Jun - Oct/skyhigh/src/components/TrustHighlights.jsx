import { CheckCircle, Package, Users, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/sections.css';

const TrustHighlights = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: <CheckCircle size={24} />, text: t('trust.qualitySourcing') },
    { icon: <Package size={24} />, text: t('trust.premiumTowels') },
    { icon: <Users size={24} />, text: t('trust.customizedB2b') },
    { icon: <MessageCircle size={24} />, text: t('trust.buyerCommunication') },
  ];

  return (
    <section id="trust" className="trust-highlights">
      <div className="container">
        <div className="trust-grid">
          {highlights.map((item, index) => (
            <div key={index} className="trust-item">
              <div className="trust-icon">{item.icon}</div>
              <p className="trust-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustHighlights;
