import { IMAGES } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function AboutUs() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <p className="eyebrow">About Us</p>
          <h2>Building Global Connections Through Experience and Trust</h2>
          <p>
            Arbab International is an emerging Export–Import enterprise established with a vision to
            connect quality Indian products with global markets and create reliable international
            trade opportunities.
          </p>
          <p>
            Our entry into the Export–Import industry is supported by approximately 30 years of
            experience in logistics, inventory management and warehousing — a strong operational
            background that gives us valuable knowledge of supply chains and the practical challenges
            of moving, storing and handling goods.
          </p>
          <p>
            Building on this foundation, we are expanding into international trading across
            agricultural commodities, food products, fashion and jewellery, lifestyle products and
            home décor — bridging Indian manufacturers and suppliers with international buyers through
            dependable sourcing, quality-focused selection and professional trade coordination.
          </p>
          <p>
            We believe successful international trade is built on trust, transparency, product
            quality and long-term relationships. Our initial market focus is the UAE, GCC and other
            promising international destinations.
          </p>

          <div className="about-distinguish" role="note" aria-label="Experience clarified">
            <div className="distinguish-row distinguish-row--established">
              <span className="distinguish-tag">Established foundation</span>
              <p><strong>~30 years</strong> in logistics, inventory management &amp; warehousing operations.</p>
            </div>
            <div className="distinguish-row distinguish-row--new">
              <span className="distinguish-tag">A new chapter</span>
              <p>Our Export–Import business is <strong>emerging</strong> — growing responsibly into global trade.</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="about-visual" delay={120}>
          <figure className="about-photo">
            <img
              src={IMAGES.warehouse}
              alt="Warehouse aisle with tall racking and stored cartons managed through inventory operations"
              loading="lazy"
              width="1000"
              height="1250"
            />
          </figure>
          <div className="about-exp-card">
            <strong><span>30</span> Years</strong>
            <p>Operational Expertise</p>
            <small>Logistics · Inventory · Warehousing</small>
          </div>
          <div className="about-chips" aria-hidden="true">
            <span><Icon name="truck" size={16} /> Logistics</span>
            <span><Icon name="inventory" size={16} /> Inventory</span>
            <span><Icon name="warehouse" size={16} /> Warehousing</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
