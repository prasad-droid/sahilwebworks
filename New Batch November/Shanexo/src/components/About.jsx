import { CheckIcon } from './icons.jsx';
import './About.css';

const HIGHLIGHTS = [
  'Export-focused product business',
  'Wholesale & retail supply',
  'Marketplaces, direct sales & exhibitions',
];

export default function About() {
  return (
    <section className="section section--white about" id="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__media" data-reveal>
          <span className="about__accent" aria-hidden="true" />
          <div className="about__plate">
            <figure className="about__frame">
              <img
                src="assets/logo-banner.jpg"
                alt="SHANEXO brand banner showing tote bags — an Indian product export business"
                width="1400"
                height="559"
                loading="lazy"
              />
            </figure>
            <p className="about__tag">
              Serving <strong>domestic</strong> &amp; <strong>international</strong> markets
            </p>
          </div>
        </div>

        <div className="about__content" data-reveal style={{ '--delay': '0.12s' }}>
          <p className="eyebrow">Who We Are</p>
          <h2 className="section-title" id="about-title">
            About SHANEXO
          </h2>

          <div className="about__body">
            <p>
              SHANEXO is a product-focused business primarily engaged in the{' '}
              <strong>export of tote bags and agarbatti</strong> (incense sticks).
              Alongside international trade, we also serve the domestic market
              through wholesale and retail sales.
            </p>
            <p>
              Our products are offered through online marketplaces such as Amazon,
              direct sales channels and local exhibitions. We aim to serve customers
              across domestic and international markets by focusing on product
              quality and customer requirements.
            </p>
            <p>
              We welcome opportunities to connect with importers, wholesalers,
              retailers, distributors, corporate buyers and individual customers
              looking for our products.
            </p>
          </div>

          <ul className="about__highlights">
            {HIGHLIGHTS.map((item) => (
              <li key={item}>
                <span className="about__check">
                  <CheckIcon size={14} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a className="btn btn--primary about__cta" href="#contact">
            Connect With Us
          </a>
        </div>
      </div>
    </section>
  );
}
