import {
  Eye,
  Target,
  Globe,
  Award,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  MessageCircle,
  CheckCircle,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/company.css';

const goalIcons = [
  <Globe key="reach" size={28} />,
  <Award key="quality" size={28} />,
  <Sparkles key="customisation" size={28} />,
  <HeartHandshake key="partnerships" size={28} />,
];
const valueIcons = [
  <ShieldCheck key="quality" size={28} />,
  <MessageCircle key="transparency" size={28} />,
  <CheckCircle key="reliability" size={28} />,
  <Users key="buyer-focus" size={28} />,
];

const CompanyValues = () => {
  const { t } = useLanguage();
  const goals = t('company.goals');
  const coreValues = t('company.coreValues');

  return (
    <section id="company" className="company-values section">
      <div className="container">
        <div className="section-header">
          <h2>{t('company.sectionTitle')}</h2>
          <p>{t('company.sectionSubtitle')}</p>
        </div>

        <div className="vision-mission-grid">
          <article className="vm-card vm-card-vision">
            <div className="vm-icon"><Eye size={32} /></div>
            <h3>{t('company.visionTitle')}</h3>
            <p>
              {t('company.visionText')}
            </p>
          </article>

          <article className="vm-card vm-card-mission">
            <div className="vm-icon"><Target size={32} /></div>
            <h3>{t('company.missionTitle')}</h3>
            <p>
              {t('company.missionText')}
            </p>
          </article>
        </div>

        <div className="company-block">
          <div className="company-block-heading">
            <span className="company-block-icon"><Globe size={26} /></span>
            <h3>{t('company.goalsTitle')}</h3>
          </div>
          <div className="company-grid">
            {goals.map((goal, index) => (
              <div key={index} className="company-card">
                <div className="company-card-icon">{goalIcons[index]}</div>
                <h4>{goal.title}</h4>
                <p>{goal.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="company-block">
          <div className="company-block-heading">
            <span className="company-block-icon"><HeartHandshake size={26} /></span>
            <h3>{t('company.coreValuesTitle')}</h3>
          </div>
          <div className="company-grid">
            {coreValues.map((value, index) => (
              <div key={index} className="company-card">
                <div className="company-card-icon">{valueIcons[index]}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyValues;
