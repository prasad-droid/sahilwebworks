import { IMAGES } from '../data/siteData.js';
import Icon from './Icons.jsx';

const TICKER = [
  'Black Pepper', 'Turmeric', 'Dry Ginger', 'Cashew Nuts', 'Coconut Products', 'Moringa Powder',
  'Fashion Jewellery', 'Sarees & Ethnic Wear', 'Cotton Tote Bags',
  'Lotus Diyas', 'Metal Candle Holders', 'Global Sourcing',
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-ring hero-ring--1" />
        <span className="hero-ring hero-ring--2" />
        <span className="hero-glow hero-glow--a" />
        <span className="hero-glow hero-glow--b" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker-line" aria-hidden="true" />
            EXPORT&nbsp;&nbsp;|&nbsp;&nbsp;IMPORT&nbsp;&nbsp;|&nbsp;&nbsp;GLOBAL SOURCING&nbsp;&nbsp;|&nbsp;&nbsp;INTERNATIONAL TRADE
          </p>
          <h1>Your Trusted Partner in <span className="gold-text">Global Trade</span></h1>
          <p className="hero-sub">Connecting Quality Indian Products with Global Markets.</p>
          <p className="hero-desc">
            An emerging Export–Import enterprise leveraging approximately 30 years of operational
            experience in logistics, inventory management and warehousing to develop reliable
            international trading opportunities.
          </p>

          <div className="hero-ctas">
            <a href="#products" className="btn btn-gold btn-lg">Explore Our Portfolio</a>
            <a href="#contact" className="btn btn-outline-light btn-lg">Contact Us</a>
          </div>

          <ul className="hero-points">
            <li><Icon name="check" size={17} /> ~30 years of logistics, inventory &amp; warehousing experience</li>
            <li><Icon name="check" size={17} /> India sourcing focus — UAE · GCC · African markets</li>
            <li><Icon name="check" size={17} /> Four diversified trade verticals</li>
          </ul>
        </div>

        <div className="hero-visual">
          <figure className="hero-photo">
            <img
              src={IMAGES.heroPort}
              alt="Aerial view of a container port with cargo containers and gantry cranes"
              width="1200"
              height="800"
            />
            <figcaption className="hero-photo-cap">International trade · cargo &amp; logistics</figcaption>
          </figure>

          <div className="hero-badge hero-badge--exp">
            <strong>30<span>Years</span></strong>
            <p>Operational Experience<br /><small>Logistics · Inventory · Warehousing</small></p>
          </div>

          <div className="hero-badge hero-badge--vert">
            <p>Agriculture · Fashion &amp; Jewellery · Home Décor · Sourcing</p>
          </div>
        </div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}><i>◆</i> {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
