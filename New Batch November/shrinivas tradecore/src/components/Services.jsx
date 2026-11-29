import {
  Boxes,
  Headset,
  Layers,
  PackageCheck,
  Search,
  SlidersHorizontal,
  Wheat,
  Workflow,
} from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Agricultural Product Sourcing',
    text: 'Identifying products that match buyer requirements across Indian agricultural markets.',
  },
  {
    icon: PackageCheck,
    title: 'Merchant Export Services',
    text: 'Coordinating product sourcing and buyer communication for international enquiries.',
  },
  {
    icon: Boxes,
    title: 'Dehydrated Product Supply',
    text: 'Supply conversations for dehydrated fruit and vegetable powders and flakes.',
  },
  {
    icon: Wheat,
    title: 'Pulses and Grains Trading',
    text: 'Connecting buyers with Indian pulses, lentils, grains and related commodities.',
  },
  {
    icon: Layers,
    title: 'Bulk Product Supply',
    text: 'Discussing volume requirements with wholesalers, processors and distributors.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customized Sourcing Solutions',
    text: 'Shaping sourcing discussions around specific product and market requirements.',
  },
  {
    icon: Workflow,
    title: 'Supplier Coordination',
    text: 'Liaising with farmers, manufacturers, processors and suppliers during sourcing.',
  },
  {
    icon: Headset,
    title: 'International Buyer Support',
    text: 'Responding to product enquiries and keeping communication clear throughout.',
  },
];

export default function Services() {
  return (
    <section id="services" className="section section--white services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Our Services</p>
          <h2 id="services-title" className="section-title">
            Reliable Export Solutions for Global Buyers.
          </h2>
        </div>

        <div className="services__grid">
          {services.map(({ icon: Icon, title, text }, index) => (
            <article
              className="service-card"
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 7) * 55}ms` }}
            >
              <span className="service-card__icon" aria-hidden="true">
                <Icon size={25} strokeWidth={1.6} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
