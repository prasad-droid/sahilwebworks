/* ========================================
   Government Resources Component
   ======================================== */

import { ExternalLink } from 'lucide-react';
import { governmentResources } from '../data/resources';

const GovernmentResources = () => {
  return (
    <section id="resources" className="services section-padding" aria-labelledby="resources-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="resources-heading">Useful Government &amp; Trade Resources</h2>
          <p>Official Indian government and international trade resources for exporters and importers.</p>
        </div>

        <div className="services-grid">
          {governmentResources.map((resource) => (
            <article key={resource.id} className="service-card">
              <div className="service-icon"><ExternalLink size={24} /></div>
              <h3>{resource.name}</h3>
              <p>{resource.description}</p>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm mt-block"
                style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                Visit Website <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: '#666', fontStyle: 'italic' }}>
          EXIMBYSJ does not imply registration or certification with any of these organizations
          unless verified. Links are provided for reference only.
        </p>
      </div>
    </section>
  );
};

export default GovernmentResources;