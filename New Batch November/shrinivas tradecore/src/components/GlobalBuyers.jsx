import { ArrowUpRight, Factory, Globe2, Network, Store, UtensilsCrossed, Warehouse } from 'lucide-react';

const buyers = [
  {
    icon: Globe2,
    title: 'Importers & International Buyers',
    text: 'Companies looking for Indian agricultural products for international markets.',
  },
  {
    icon: Warehouse,
    title: 'Wholesalers & Bulk Traders',
    text: 'Trade partners with volume requirements across product categories.',
  },
  {
    icon: Factory,
    title: 'Food Processing Companies',
    text: 'Manufacturers seeking dehydrated ingredients and agro commodities.',
  },
  {
    icon: Network,
    title: 'Distributors & Suppliers',
    text: 'Distribution businesses building a reliable product source.',
  },
  {
    icon: Store,
    title: 'Retail Chains & Supermarkets',
    text: 'Retail buyers exploring Indian pulses, lentils and food ingredients.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Hotels, Restaurants & Catering Businesses',
    text: 'Hospitality businesses with consistent ingredient sourcing needs.',
  },
];

export default function GlobalBuyers() {
  return (
    <section id="buyers" className="section section--grey buyers" aria-labelledby="buyers-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Global Buyers &amp; Partners</p>
          <h2 id="buyers-title" className="section-title">
            Building Strong Connections Across Global Markets.
          </h2>
          <p className="section-subtitle">
            We welcome business enquiries from international buyers, wholesalers, distributors and companies
            looking for reliable Indian agricultural product sourcing partners.
          </p>
        </div>

        <div className="buyers__grid">
          {buyers.map(({ icon: Icon, title, text }, index) => (
            <article
              className="buyer-card"
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 5) * 65}ms` }}
            >
              <span className="buyer-card__icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.5} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="buyers__cta" data-reveal>
          <div>
            <h3>Ready to explore a sourcing partnership?</h3>
            <p>Share your product requirements and our team will take the conversation forward.</p>
          </div>
          <a className="btn btn--gold" href="#contact">
            Become Our Business Partner <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
