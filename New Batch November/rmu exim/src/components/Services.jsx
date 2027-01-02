import './Services.css';

const SERVICES = [
  {
    title: 'Product Sourcing',
    description: 'Connecting customers with Indian products according to their requirements.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /><path d="M8 11h6M11 8v6" />
      </svg>
    ),
  },
  {
    title: 'Export Solutions',
    description: 'Supporting domestic and international business enquiries for export products.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    title: 'Business Coordination',
    description: 'Facilitating communication and coordination between buyers and relevant business partners.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Product Information',
    description: 'Providing product-related information and brochures to help buyers understand available offerings.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8" />
      </svg>
    ),
  },
  {
    title: 'Customer Enquiry Support',
    description: 'Understanding customer requirements and facilitating product-related business discussions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="services section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header center reveal">
          <p className="section-label">What We Do</p>
          <h2 className="section-heading" id="services-heading">
            Our Export Products <span className="gold">&amp; Services</span>
          </h2>
          <p className="section-desc">
            RMU EXIM LLP supports buyers and business partners with a professional, product-focused approach to Indian
            export business opportunities.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article className={`service-card reveal reveal-delay-${(index % 4) + 1}`} key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <span className="service-line" aria-hidden="true"></span>
            </article>
          ))}
        </div>

        <p className="services-note reveal">
          Services listed are based on the company's current business profile and may be updated as RMU EXIM LLP shares
          additional confirmed information.
        </p>
      </div>
    </section>
  );
}
