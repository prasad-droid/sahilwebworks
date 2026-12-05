import { useLanguage } from '../context/LanguageContext';
import '../styles/sections.css';

const ExportProcess = () => {
  const { t } = useLanguage();
  const steps = t('process.steps');

  return (
    <section id="process" className="export-process section">
      <div className="container">
        <div className="section-header">
          <h2>{t('process.sectionTitle')}</h2>
        </div>
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="process-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="process-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExportProcess;
