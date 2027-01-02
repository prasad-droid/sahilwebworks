import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

/** Reusable product card — photo when verified imagery exists, otherwise an elegant icon tile. */
export default function ProductCard({ product, category }) {
  return (
    <article className="product-card">
      <div className={`product-media ${product.image ? '' : 'product-media--icon'}`}>
        {product.image ? (
          <img src={product.image} alt={product.alt || product.name} loading="lazy" width="700" height="500" />
        ) : (
          <>
            <span className="product-media-pattern" aria-hidden="true" />
            <Icon name={product.icon || 'globe'} size={52} className="product-media-icon" />
          </>
        )}
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.detail}</p>
        <button
          type="button"
          className="link-arrow link-arrow--gold"
          onClick={() => goToEnquiry(category, product.name)}
        >
          Enquire about this <Icon name="arrow" size={15} />
        </button>
      </div>
    </article>
  );
}
