import { useEffect, useState } from 'react';
import './ProductModal.css';

export default function ProductModal({ product, onClose, onEnquire, onAddToEnquiry, isInEnquiry }) {
  const [qty, setQty] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToEnquiry(product, qty);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={product.name} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <p className="modal-label">Product Details</p>
            <h3 className="modal-title">{product.name}</h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close product details">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-media">
            <img src={product.image} alt={product.imageAlt || product.name} className="modal-image" />
            <span className="modal-category">{product.category}</span>
          </div>

          <div className="modal-content">
            <div className="modal-block">
              <h4>Product Description</h4>
              <p>{product.description || product.shortDescription}</p>
            </div>

            <div className="modal-block">
              <h4>Specifications</h4>
              {product.specifications && product.specifications.length > 0 ? (
                <ul className="modal-specs">
                  {product.specifications.map((spec, i) => (
                    <li key={i}>
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="modal-muted">Specifications will be provided by RMU EXIM LLP.</p>
              )}
            </div>

            <div className="modal-two-col">
              <div className="modal-block">
                <h4>Application / Usage</h4>
                <p className={product.usage ? '' : 'modal-muted'}>
                  {product.usage || 'Usage information will be provided on request.'}
                </p>
              </div>
              <div className="modal-block">
                <h4>Packaging Details</h4>
                <p className={product.packaging ? '' : 'modal-muted'}>
                  {product.packaging || 'Packaging details will be provided on request.'}
                </p>
              </div>
            </div>

            <div className="modal-block">
              <h4>Product Brochure</h4>
              {product.brochure ? (
                <div className="modal-brochure">
                  <span className="modal-brochure-name">{product.brochure.title || 'Product Brochure'}</span>
                  <div className="modal-brochure-actions">
                    <a className="btn btn-outline-navy btn-sm" href={product.brochure.url} target="_blank" rel="noopener noreferrer">View Brochure</a>
                    <a className="btn btn-primary btn-sm" href={product.brochure.url} download>Download</a>
                  </div>
                </div>
              ) : (
                <p className="modal-muted">No brochure is attached to this product yet. Contact RMU EXIM LLP for available product information.</p>
              )}
            </div>

            <div className="modal-enquiry-box">
              <div className="modal-enquiry-top">
                <div>
                  <h4>Interested in this product?</h4>
                  <p>Add it to your enquiry list or send a direct enquiry to RMU EXIM LLP.</p>
                </div>
              </div>
              <div className="modal-qty-row">
                <label className="modal-qty-label" htmlFor="modalQty">Required quantity (optional)</label>
                <input
                  id="modalQty"
                  type="text"
                  className="form-control modal-qty-input"
                  placeholder="e.g. 500 units / 2 MT"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
                <p className="modal-qty-hint">You can confirm quantity details in the enquiry form.</p>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline-navy" onClick={handleAdd}>
                  {isInEnquiry ? 'Added to Enquiry List' : 'Add to Enquiry List'}
                </button>
                <button type="button" className="btn btn-primary" onClick={() => onEnquire(product)}>
                  Enquire About This Product
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
