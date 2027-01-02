import { AGRI_PRODUCTS, CATEGORIES, IMAGES } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import ProductCard from './ProductCard.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function AgriculturalProducts() {
  return (
    <section id="agriculture" className="section">
      <div className="container">
        <div className="agri-head">
          <Reveal>
            <p className="eyebrow">Vertical 01 · Agriculture &amp; Food</p>
            <h2>Quality Agricultural Products from India</h2>
            <p className="sec-lead sec-lead--left">
              Connecting international buyers with selected Indian agricultural produce and food
              commodities through responsible sourcing and professional trade coordination.
            </p>
            <button
              type="button"
              className="btn btn-navy"
              onClick={() => goToEnquiry(CATEGORIES[0], '')}
            >
              Enquire About Agricultural Products
            </button>
          </Reveal>

          <Reveal className="agri-collage" delay={120}>
            <figure className="agri-collage-main">
              <img
                src={IMAGES.spiceMarket}
                alt="Bowls of colourful Indian spices and agricultural commodities at a market"
                loading="lazy"
                width="1000"
                height="760"
              />
            </figure>
            <figure className="agri-collage-sub">
              <img
                src={IMAGES.spiceSpoons}
                alt="Ground spices and seasonings presented in vintage spoons"
                loading="lazy"
                width="700"
                height="520"
              />
            </figure>
          </Reveal>
        </div>

        <div className="products-grid products-grid--agri">
          {AGRI_PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 70}>
              <ProductCard product={p} category={CATEGORIES[0]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
