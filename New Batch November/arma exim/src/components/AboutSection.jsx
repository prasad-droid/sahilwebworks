import { Globe2, Quote } from 'lucide-react';
import '../styles/about.css';

export default function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <img
            src="/images/about.jpg"
            alt="Warehouse with neatly stacked pallets and packaged goods ready for distribution"
            loading="lazy"
            decoding="async"
            width="1200"
            height="1800"
          />
          <div className="about__badge">
            <Quote size={20} aria-hidden="true" />
            <p>
              <strong>Global Trade</strong> Better Tomorrow
            </p>
          </div>
        </div>

        <div className="about__body" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <span className="eyebrow">About Us</span>
          <h2 id="about-title" className="section-title">
            Building Connections Through Global Trade
          </h2>

          <div className="about__text">
            <p>ARMA EXIM is an import-export business focused on connecting products with international markets.</p>
            <p>
              Our product portfolio includes rice, spices, fabrics, disposable surgical items, paper
              bags and boxes, and cookies.
            </p>
            <p>
              We aim to create opportunities in international trade by bringing diverse product
              categories together and making it easier for buyers to connect with suitable product
              suppliers.
            </p>
            <p>
              At ARMA EXIM, our vision is to contribute to a better tomorrow through global trade,
              business connections, and customer-focused communication.
            </p>
          </div>

          <div className="about__highlight">
            <Globe2 size={26} aria-hidden="true" />
            <div>
              <h3>Global Trade Better Tomorrow</h3>
              <p>Our tagline reflects how we approach every business connection.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
