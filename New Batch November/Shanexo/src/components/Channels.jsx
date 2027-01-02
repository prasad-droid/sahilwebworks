import { GlobeIcon, MarketIcon, StoreIcon } from './icons.jsx';
import './Channels.css';

const CHANNELS = [
  {
    num: '01',
    title: 'International Export',
    icon: GlobeIcon,
    text: 'We aim to serve international importers, wholesalers, retailers, distributors and corporate buyers looking to source tote bags and agarbatti in bulk.',
  },
  {
    num: '02',
    title: 'Domestic Wholesale & Retail',
    icon: StoreIcon,
    text: 'We cater to domestic wholesale and retail requirements through direct sales and other available sales channels.',
    featured: true,
  },
  {
    num: '03',
    title: 'Online Marketplaces & Exhibitions',
    icon: MarketIcon,
    text: 'Our products are also offered through online marketplaces such as Amazon and local exhibitions, helping us connect with individual customers and businesses.',
  },
];

export default function Channels() {
  return (
    <section className="section section--white channels" id="markets" aria-labelledby="channels-title">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">Our Reach</p>
          <h2 className="section-title" id="channels-title">
            Serving Domestic and International Markets
          </h2>
          <p className="section-lead">
            SHANEXO connects with businesses and customers through a mix of
            export, wholesale, retail and marketplace channels.
          </p>
        </div>

        <div className="channels__grid">
          {CHANNELS.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <article
                key={channel.num}
                className={`channel-card${channel.featured ? ' channel-card--featured' : ''}`}
                data-reveal
                style={{ '--delay': `${index * 0.12}s` }}
              >
                <span className="channel-card__num" aria-hidden="true">
                  {channel.num}
                </span>
                <span className="channel-card__icon">
                  <Icon size={30} />
                </span>
                <h3 className="channel-card__title">{channel.title}</h3>
                <p className="channel-card__text">{channel.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
