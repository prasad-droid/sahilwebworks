import { useEffect } from "react";
import { X, Mail } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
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
                <WhatsAppIcon size={20} />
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

