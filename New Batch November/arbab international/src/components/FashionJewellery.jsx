import { CATEGORIES, FASHION_PRODUCTS } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import ProductCard from './ProductCard.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function FashionJewellery() {
  return (
    <section id="fashion" className="section section--grey">
      <div className="container">
        <SectionHeading
          eyebrow="Vertical 02 · Fashion & Jewellery"
          title="Indian Fashion & Jewellery"
          lead="Promoting Indian fashion, craftsmanship and lifestyle products to international markets — from fashion jewellery and sarees to everyday cotton tote bags."
        />

        <div className="products-grid products-grid--fashion">
          {FASHION_PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 80}>
              <ProductCard product={p} category={CATEGORIES[1]} />
            </Reveal>
          ))}

          <Reveal delay={160}>
            <article className="product-card product-card--cta">
              <Icon name="sparkle" size={40} />
              <h3>Looking for a Specific Style?</h3>
              <p>Tell us the design, fabric or product you need — we will coordinate suitable Indian sourcing options.</p>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => goToEnquiry(CATEGORIES[1], '')}
              >
                Explore Fashion &amp; Jewellery
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
