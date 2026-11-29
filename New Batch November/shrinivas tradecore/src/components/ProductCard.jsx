import { ArrowUpRight, Check } from 'lucide-react';
import { storeEnquiryProduct } from '../data/site.js';

export default function ProductCard({ category, index }) {
  return (
    <article className="product-card" data-reveal style={{ '--reveal-delay': `${index * 110}ms` }}>
      <div className="product-card__media">
        <img src={category.image} alt={category.alt} loading="lazy" />
        <span className="product-card__number" aria-hidden="true">
          0{index + 1}
        </span>
      </div>

      <div className="product-card__body">
        <h3>{category.title}</h3>
        <p className="product-card__description">{category.description}</p>

        <ul className="product-card__list">
          {category.products.map((product) => (
            <li key={product}>
              <Check size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>{product}</span>
            </li>
          ))}
        </ul>

        <a
          className="btn btn--dark btn--small product-card__cta"
          href="#contact"
          onClick={() => storeEnquiryProduct(category.title)}
        >
          Enquire Now <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}
