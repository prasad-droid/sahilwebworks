import { useState } from "react";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import "../styles/products.css";

const ProductCard = ({ product, onViewDetails }) => {
  const [quoteRequested, setQuoteRequested] = useState(false);

  const handleBulkQuote = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      product.whatsAppMessage ||
        `Hello Symbio Exportss, I am interested in your ${product.name}. Please share your product details and export quotation for bulk supply.`
    );
    window.open(
      `https://wa.me/919076397946?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
    setQuoteRequested(true);
    setTimeout(() => setQuoteRequested(false), 2500);
  };

  return (
    <article className="product-card reveal">
      <div className="product-image-wrapper">
        <img
          className="product-image"
          src={product.image}
          alt={`${product.name} - premium dehydrated product`}
          loading="lazy"
          decoding="async"
        />
        <div className="product-image-overlay" />
      </div>
      <div className="product-content">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-actions">
          <button
            className="btn btn-outline"
            onClick={() => onViewDetails(product)}
          >
            View Details <ArrowRight size={16} />
          </button>
          <button
            className="btn btn-whatsapp"
            onClick={handleBulkQuote}
          >
            <WhatsAppIcon size={16} />
            {quoteRequested ? "Opening WhatsApp…" : "Request Bulk Quote"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
