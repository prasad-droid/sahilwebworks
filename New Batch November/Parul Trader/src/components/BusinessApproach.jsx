import './BusinessApproach.css';

const approaches = [
  {
    title: 'Quality Products',
    description: 'Focus on supplying quality pulses and cereals to retail outlets.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.6-4.9-2.6L7.1 17.3 8 11.7 4 7.8 9.5 7z" />
      </svg>
    ),
  },
  {
    title: 'Reasonable Rates',
    description: "Providing products at reasonable rates while maintaining the company's quality-focused approach.",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 1v22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: 'Customer Relationships',
    description: 'Building trusted and long-term relationships with customers.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Trading Experience',
    description: 'Bringing approximately 30 years of experience in pulses and cereals trading.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
];

function BusinessApproach() {
  return (
    <section className="approach section" id="approach" aria-labelledby="approach-heading">
      <div className="container">
        <div className="approach-header reveal">
          <p className="section-label">
            <span>Our Business Approach</span>
          </p>
          <h2 className="section-heading" id="approach-heading">
            Supplying Quality.
            <span className="heading-accent"> Building Trust.</span>
          </h2>
          <p className="section-intro approach-intro">
            Every part of our trading business is guided by quality, fair dealing and long-term relationships.
          </p>
        </div>

        <div className="approach-grid">
          {approaches.map((item, index) => (
            <div className={`approach-card reveal reveal-delay-${(index % 4) + 1}`} key={item.title}>
              <div className="approach-icon">{item.icon}</div>
              <h3 className="approach-title">{item.title}</h3>
              <p className="approach-desc">{item.description}</p>
              <span className="approach-card-line" aria-hidden="true"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BusinessApproach;
