import { ArrowRight } from './icons.jsx';
import './Products.css';

const PRODUCTS = [
  {
    name: 'Tote Bags',
    image: 'assets/tote-bag.jpg',
    alt: 'Tote bag from SHANEXO — tote bag wholesale and export supply',
    width: 1000,
    height: 1000,
    description:
      'Explore our tote bag collection, suitable for customers looking for practical and versatile bag options. SHANEXO offers tote bags for domestic and international sourcing requirements.',
    position: 'center center',
  },
  {
    name: 'Agarbatti (Incense Sticks)',
    image: 'assets/agarbatti.jpg',
    alt: 'Agarbatti incense sticks offered by SHANEXO for wholesale and export buyers',
    width: 880,
    height: 1320,
    description:
      'SHANEXO offers agarbatti (incense sticks) for domestic and international buyers. We aim to connect with businesses and customers interested in sourcing incense products.',
    position: 'center 35%',
  },
];

export default function Products({ onEnquire }) {
  return (
    <section
      className="section products"
      id="products"
      aria-labelledby="products-title"
    >
      <span className="products__blob products__blob--one" aria-hidden="true" />
      <span className="products__blob products__blob--two" aria-hidden="true" />

      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">What We Offer</p>
          <h2 className="section-title" id="products-title">
            Our Products
          </h2>
          <p className="section-lead">
            Two focused product categories for buyers across markets — tote bag
            wholesale requirements and incense sticks wholesale supply, backed by
            an Indian product export approach.
          </p>
        </div>

        <div className="products__grid">
          {PRODUCTS.map((product, index) => (
            <article
              className="product-card"
              key={product.name}
              data-reveal
              style={{ '--delay': `${index * 0.12}s` }}
            >
              <figure className="product-card__media">
                <img
                  src={product.image}
                  alt={product.alt}
                  width={product.width}
                  height={product.height}
                  loading="lazy"
                  style={{ objectPosition: product.position }}
                />
                <figcaption className="product-card__index">
                  {String(index + 1).padStart(2, '0')}
                </figcaption>
              </figure>

              <div className="product-card__body">
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__text">{product.description}</p>
                <a
                  className="btn btn--primary product-card__cta"
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    onEnquire(product.name);
                  }}
                >
                  Enquire About This Product
                  <ArrowRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
