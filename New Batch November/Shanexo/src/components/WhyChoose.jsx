import {
  ChannelsIcon,
  GlobeIcon,
  HandshakeIcon,
  PackageIcon,
  StoreIcon,
  ArrowRight,
} from './icons.jsx';
import './WhyChoose.css';

const REASONS = [
  {
    title: 'Product-Focused Business',
    text: 'Specialising in tote bags and agarbatti.',
    icon: PackageIcon,
  },
  {
    title: 'Domestic & International Reach',
    text: 'Serving both domestic and international market requirements.',
    icon: GlobeIcon,
  },
  {
    title: 'Multiple Sales Channels',
    text: 'Online marketplaces, direct sales and local exhibitions.',
    icon: ChannelsIcon,
  },
  {
    title: 'Wholesale & Retail',
    text: 'Catering to both business buyers and individual customers.',
    icon: StoreIcon,
  },
  {
    title: 'Buyer Connections',
    text: 'Open to inquiries from importers, wholesalers, retailers and distributors.',
    icon: HandshakeIcon,
  },
];

export default function WhyChoose() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container why__inner">
        <div className="why__intro" data-reveal>
          <p className="eyebrow">The Difference</p>
          <h2 className="section-title" id="why-title">
            Why Connect With SHANEXO?
          </h2>
          <p className="section-lead">
            A straightforward, product-first approach for buyers who value
            reliable communication and clear requirements.
          </p>
          <a className="btn btn--primary why__cta" href="#contact">
            Discuss Your Requirement
            <ArrowRight size={17} />
          </a>
        </div>

        <ul className="why__list">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <li
                className="why__item"
                key={reason.title}
                data-reveal
                style={{ '--delay': `${index * 0.08}s` }}
              >
                <span className="why__icon">
                  <Icon size={24} />
                </span>
                <div className="why__copy">
                  <h3 className="why__item-title">{reason.title}</h3>
                  <p className="why__item-text">{reason.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
