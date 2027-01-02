import './WhyChooseUs.css';

const reasons = [
  {
    title: '30 Years of Trading Experience',
    description: 'Decades of experience in pulses and cereals trading you can depend on.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10" />
        <path d="M17 4v5a5 5 0 0 1-10 0V4" />
        <path d="M5 8a2 2 0 0 1-2-2V5h4" />
        <path d="M19 8a2 2 0 0 0 2-2V5h-4" />
      </svg>
    ),
  },
  {
    title: 'Wide Variety of Pulses and Cereals',
    description: 'A range of everyday pulses and cereals to meet retail needs.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7h18" />
        <path d="M6 3h12" />
        <path d="M5 7l1 14h12l1-14" />
        <path d="M9 11v5" />
        <path d="M15 11v5" />
      </svg>
    ),
  },
  {
    title: 'Quality-Focused Product Selection',
    description: 'Products selected with care for quality and consistency.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l2 2 4-4" />
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M16 3l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Reasonable Rates',
    description: 'Fair pricing that supports retailers and long-term business.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Retail Outlet Supply',
    description: 'Focused on supplying retail shops and everyday market requirements.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l1-5h16l1 5" />
        <path d="M3 9a2 2 0 1 0 4 0 2 2 0 1 0 4 0 2 2 0 1 0 4 0 2 2 0 1 0 4 0" />
        <path d="M5 22V11.85" />
        <path d="M19 22V11.85" />
        <path d="M9 22v-6h6v6" />
        <path d="M4 22h16" />
      </svg>
    ),
  },
  {
    title: 'Trusted Customer Relationships',
    description: 'Built on trust, consistent service and long-term commitment.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

function WhyChooseUs() {
  return (
    <section className="why section" id="why-choose-us" aria-labelledby="why-heading">
      <div className="why-overlay" aria-hidden="true"></div>
      <div className="container why-inner">
        <div className="why-header reveal">
          <p className="section-label section-label-light">
            <span>Why Choose Us</span>
          </p>
          <h2 className="section-heading section-heading-light" id="why-heading">
            Why Retailers Trust
            <span className="heading-accent"> PARUL TRADERS</span>
          </h2>
          <p className="section-intro section-intro-light why-intro">
            A dependable trading partner for quality pulses and cereals, backed by experience and
            a commitment to long-term relationships.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((item, index) => (
            <div className={`why-card reveal reveal-delay-${(index % 3) + 1}`} key={item.title}>
              <div className="why-card-icon">{item.icon}</div>
              <div className="why-card-body">
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
