import Icon from './Icons'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '../data/site'

export default function Hero({ onExplore }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-ring hero-ring--one" />
        <span className="hero-ring hero-ring--two" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow eyebrow--light">
            <Icon name="pin" size={14} /> Pandharpur, Maharashtra — India
          </span>
          <h1>
            Quality Products.
            <span> Trusted Partnerships.</span>
            <span className="hero-accent"> Global Reach.</span>
          </h1>
          <p className="hero-sub">Premium Terry Towels &amp; Ladies Garments from India</p>
          <p className="hero-desc">
            AKSHARA NOVAA EXIM connects Indian textile manufacturers with domestic and international
            buyers, offering quality Terry Towels and Ladies Garments with a focus on competitive
            pricing and reliable business relationships.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-gold btn-lg" onClick={onExplore}>
              Explore Our Products <Icon name="arrow" size={17} />
            </button>
            <a className="btn btn-outline-light btn-lg" href="#contact">
              Send Business Enquiry
            </a>
          </div>

          <ul className="hero-points">
            <li>
              <Icon name="check" size={16} /> Terry Towels for retail, wholesale &amp; hospitality
            </li>
            <li>
              <Icon name="check" size={16} /> Ladies Garments for stores &amp; distributors
            </li>
            <li>
              <Icon name="check" size={16} /> Bulk enquiries welcome — domestic &amp; international
            </li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="false">
          <figure className="hero-photo hero-photo--main">
            <img
              src="/assets/terry-white-hanging.jpg"
              alt="Premium white terry towel with woven border hanging on a brass rail"
              width="900"
              height="1000"
              fetchPriority="high"
            />
            <figcaption>
              <strong>Terry Towels</strong>
              <span>Premium range for global buyers</span>
            </figcaption>
          </figure>

          <figure className="hero-photo hero-photo--second">
            <img
              src="/assets/garments-rack.jpg"
              alt="Rail of ladies garments in warm tones in a boutique"
              width="640"
              height="480"
              loading="lazy"
            />
            <figcaption>
              <strong>Ladies Garments</strong>
              <span>Curated apparel collection</span>
            </figcaption>
          </figure>

          <a
            className="hero-whatsapp-card"
            href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            <span className="hero-whatsapp-icon">
              <Icon name="whatsapp" size={22} />
            </span>
            <span>
              <strong>Get the catalogue on WhatsApp</strong>
              <small>Fast response for bulk &amp; export enquiries</small>
            </span>
          </a>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip-inner">
          <span>
            <Icon name="shield" size={18} /> Quality-focused products
          </span>
          <span>
            <Icon name="tag" size={18} /> Competitive pricing approach
          </span>
          <span>
            <Icon name="globe" size={18} /> Domestic &amp; international buyers
          </span>
          <span>
            <Icon name="users" size={18} /> Importers · Wholesalers · Retailers · Hotels
          </span>
        </div>
      </div>
    </section>
  )
}
