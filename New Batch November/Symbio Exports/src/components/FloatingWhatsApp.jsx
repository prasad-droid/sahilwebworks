import WhatsAppIcon from "./WhatsAppIcon";

const productMessages = {
  "Dehydrated Onion Flakes":
    "Hello Symbio Exportss, I am interested in your Dehydrated Onion Flakes. Please share your product details and export quotation for bulk supply.",
  "Dehydrated Onion Powder":
    "Hello Symbio Exportss, I am interested in your Dehydrated Onion Powder. Please share your product details and export quotation for bulk supply.",
  "Dehydrated Garlic Flakes":
    "Hello Symbio Exportss, I am interested in your Dehydrated Garlic Flakes. Please share your product details and export quotation for bulk supply.",
  "Dehydrated Garlic Powder":
    "Hello Symbio Exportss, I am interested in your Dehydrated Garlic Powder. Please share your product details and export quotation for bulk supply.",
};

const defaultMessage =
  "Hello Symbio Exportss, I am interested in your dehydrated onion and garlic products. Please share your product details and export quotation.";

const FloatingWhatsApp = ({ product }) => {
  const message = product ? productMessages[product] || defaultMessage : defaultMessage;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/919076397946?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <div className="whatsapp-pulse" />
      <WhatsAppIcon size={28} />
      <span className="whatsapp-label">WhatsApp</span>
    </a>
  );
};

export default FloatingWhatsApp;

