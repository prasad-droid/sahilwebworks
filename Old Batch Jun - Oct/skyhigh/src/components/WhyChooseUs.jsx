import { Package, Users, MessageCircle, FileCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/sections.css';

const benefitIcons = [
  <Package key="premium" size={32} />,
  <Users key="buyer" size={32} />,
  <MessageCircle key="communication" size={32} />,
  <FileCheck key="coordination" size={32} />,
];

const WhyChooseUs = () => {
  const { t } = useLanguage();
  const benefits = t('whyChoose.benefits');

  return (
    <section className="why-choose section">
      <div className="container">
        <div className="section-header">
          <h2>{t('whyChoose.sectionTitle')}</h2>
        </div>
        <div className="why-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="why-card">
              <div className="why-icon">{benefitIcons[index]}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
