import { useEffect } from "react";
import { X, Mail, ArrowRight } from "lucide-react";
import "../styles/products.css";

const ProductDetailsModal = ({ product, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(product.whatsAppMessage);
    const url = `https://wa.me/919076397946?text=${message}`;
    window.open(url, "_blank");
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Bulk Inquiry: ${product.name}`);
    const body = encodeURIComponent(
      `Hello Symbio Exportss,\n\nI am interested in your ${product.name} product.\n\nProduct: ${product.name}\nCategory: ${product.category}\n\nPlease share your product details and export quotation for bulk supply.\n\nBest regards`
    );
    window.location.href = `mailto:symbioexportss@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={24} strokeWidth={2.5} />
        </button>
        <div className="modal-grid">
          <div className="modal-image">
            <img
              src={product.image}
              alt={`${product.name} - detailed view`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="modal-details">
            <div className="modal-category">{product.category}</div>
            <h2 className="modal-name">{product.name}</h2>
            <p className="modal-description">{product.description}</p>
            <div className="modal-applications">
              <h3>Applications</h3>
              <ul>
                {product.applications.map((app, idx) => (
                  <li key={idx}>{app}</li>
                ))}
              </ul>
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-whatsapp"
                onClick={handleWhatsApp}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 8 }}>
                  <path d="M22 6c0-1.1-.5-2-1.5-2.7C19.6 2.6 18.3 2 17 2c-1.1 0-2 .5-2.7 1.5l-7 7c-1 1-1.5 2.2-1.5 3.5 0 .4.1.8.2 1.2v7c0 .4.1.8.2 1.2C2.6 23 3.5 24 4.5 24c1 0 2-.1 2.8-.2l7-7c.4-.5.7-1.1.8-1.7h7c.4 0 .8-.1 1.2-.2.8-.8 1.3-2 1.5-3.1.1-1.2-.2-2.5-.7-3.6M2 19c0-.1.1-.3.1-.4l7-7c.2-.2.5-.3.8-.3s.6 0 .8.3l3.5 3.5c.2.2.3.5.3.8s0 .6-.3.8l-7 7c-.1.1-.2.1-.4.1-.2 0-.4-.1-.5-.2-.1-.1-.2-.4-.2-.5v-7c0-.2 0-.5.1-.7z"/>
                </svg>
                Inquiry via WhatsApp
              </button>
              <button
                className="btn btn-outline"
                onClick={handleEmail}
              >
                <Mail size={20} /> Send Email Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;

