import './WhyChooseUs.css';

const ITEMS = [
  {
    title: 'Authentic Indian Products',
    text: 'Promoting authentic Indian products for domestic and international markets.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z"/></svg>),
  },
  {
    title: 'Quality-Focused Approach',
    text: 'Maintaining a focus on product quality and customer requirements.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-5"/></svg>),
  },
  {
    title: 'Global Business Vision',
    text: 'Exploring opportunities across domestic and international markets.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>),
  },
  {
    title: 'Professional Business Approach',
    text: 'Building dependable business relationships through professional communication.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>),
  },
  {
    title: 'Customer-Oriented Service',
    text: 'Understanding customer needs and facilitating relevant product enquiries.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>),
  },
  {
    title: 'Long-Term Partnerships',
    text: 'Working towards lasting relationships with buyers and business partners.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 11l-2 2a4 4 0 1 0 5.66 5.66l2-2"/><path d="M16 13l2-2a4 4 0 1 0-5.66-5.66l-2 2"/><path d="M9 15l6-6"/></svg>),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why section" id="why-us" aria-labelledby="why-heading">
      <div className="container">
        <div className="section-header center reveal">
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-heading" id="why-heading">
            Why Partner With <span className="gold">RMU EXIM LLP?</span>
          </h2>
          <p className="section-desc">
            A professional, quality-focused approach to connecting authentic Indian products with domestic and global
            business opportunities.
          </p>
        </div>

        <div className="why-grid">
          {ITEMS.map((item, index) => (
            <article className={`why-card reveal reveal-delay-${(index % 3) + 1}`} key={item.title}>
              <div className="why-icon-wrap">
                <span className="why-icon">{item.icon}</span>
              </div>
              <h3 className="why-title">{item.title}</h3>
              <p className="why-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
