import { ArrowRight, CheckIcon, GlobeIcon } from './icons.jsx';
import './Hero.css';

export default function Hero({ onEnquire }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Tote Bags &amp; Agarbatti Exporter</p>

          <h1 className="hero__title" id="hero-title">
            Quality Products.{' '}
            <span className="hero__title-accent">Connecting Markets Worldwide.</span>
          </h1>

          <p className="hero__text">
            SHANEXO specialises in the export of tote bags and agarbatti, while
            serving domestic customers through wholesale, retail, online
            marketplaces and direct sales.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#products">
              Explore Our Products
              <ArrowRight size={17} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Send an Inquiry
              <ArrowRight size={17} />
            </a>
          </div>

          <ul className="hero__chips">
            <li>
              <CheckIcon size={15} /> Wholesale &amp; Retail
            </li>
            <li>
              <CheckIcon size={15} /> Online Marketplaces
            </li>
            <li>
              <CheckIcon size={15} /> Direct Sales
            </li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="false">
          <span className="hero__ring" aria-hidden="true" />

          <figure className="hero__figure hero__figure--main">
            <img
              src="assets/agarbatti.jpg"
              alt="Premium agarbatti incense sticks offered by SHANEXO for domestic and international buyers"
              width="880"
              height="1320"
              fetchPriority="high"
            />
          </figure>

          <figure className="hero__figure hero__figure--card">
            <img
              src="assets/tote-bag.jpg"
              alt="Tote bag from the SHANEXO collection for wholesale and export sourcing"
              width="1000"
              height="1000"
              fetchPriority="high"
            />
          </figure>

          <p className="hero__badge">
            <GlobeIcon size={18} />
            Domestic &amp; International Supply
          </p>
        </div>
      </div>
    </section>
  );
}
