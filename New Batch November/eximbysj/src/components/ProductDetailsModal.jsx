/* ========================================
   Product Details Modal Component
   ======================================== */

import { X, Mail, Send, MapPin, Package, Shapes } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const ProductDetailsModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  const handleClose = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const whatsappMessage = `Hello EXIMBYSJ, I am interested in ${product.name} (${product.slug}). Please share product specifications, pricing, and MOQ details.`;

  return (
    <div className="modal-overlay" onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">{product.name}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={24} />
          </button>
        </div>

        <div className="modal-content">
          <div className="modal-image">
            {product.trademark && product.trademark.registered && (
              <span className="trademark-badge">
                <span role="img" aria-label="registered trademark">®</span> COCVANTA
              </span>
            )}
            <img
              src={product.images.main}
              alt={`${product.name} detailed view`}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="modal-details">
            {product.brand && (
              <span className="modal-brand">{product.brand}</span>
            )}
            <p className="modal-description">{product.description}</p>

            <div className="modal-section">
              <h4>
                <Shapes size={18} /> Specifications
              </h4>
              {product.specifications ? (
                <ul>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key}>
                      <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Specifications will be shared upon inquiry.</p>
              )}
            </div>

            <div className="modal-section">
              <h4>
                <Package size={18} /> Packaging
              </h4>
              <p>{product.packaging || 'Packaging details available upon request.'}</p>
            </div>

            <div className="modal-section">
              <h4>
                <Shapes size={18} /> Grades &amp; Varieties
              </h4>
              {product.grades && product.grades.length > 0 ? (
                <ul>
                  {product.grades.map((grade) => (
                    <li key={grade}>{grade}</li>
                  ))}
                </ul>
              ) : (
                <p>Grade information available upon inquiry.</p>
              )}
            </div>

            <div className="modal-section">
              <h4>
                <MapPin size={18} /> Applications
              </h4>
              {product.applications && product.applications.length > 0 ? (
                <ul>
                  {product.applications.map((app) => (
                    <li key={app}>{app}</li>
                  ))}
                </ul>
              ) : (
                <p>Application details available upon inquiry.</p>
              )}
            </div>

            <div className="modal-section">
              <h4>Order Information</h4>
              <ul>
                <li>
                  <strong>Minimum Order Quantity:</strong> {product.minOrderQuantity}
                </li>
                <li>
                  <strong>Available Quantity:</strong> {product.availableQuantity}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button
            className="btn btn-primary"
            onClick={() => {
              window.location.href = `https://wa.me/917821059742?text=${encodeURIComponent(whatsappMessage)}`;
            }}
          >
            <Send size={18} /> Request via WhatsApp
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              window.location.href = `mailto:${product.inquiryContact}?subject=Quotation Request - ${product.name}&body=Hello EXIMBYSJ, I am interested in ${product.name}. Please share quotation details.`;
            }}
          >
            <Mail size={18} /> Request via Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;