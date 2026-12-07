import { Send } from "lucide-react";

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
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 6c0-1.1-.5-2-1.5-2.7C19.6 2.6 18.3 2 17 2c-1.1 0-2 .5-2.7 1.5l-7 7c-1 1-1.5 2.2-1.5 3.5 0 .4.1.8.2 1.2v7c0 .4.1.8.2 1.2C2.6 23 3.5 24 4.5 24c1 0 2-.1 2.8-.2l7-7c.4-.5.7-1.1.8-1.7h7c.4 0 .8-.1 1.2-.2.8-.8 1.3-2 1.5-3.1.1-1.2-.2-2.5-.7-3.6M2 19c0-.1.1-.3.1-.4l7-7c.2-.2.5-.3.8-.3s.6 0 .8.3l3.5 3.5c.2.2.3.5.3.8s0 .6-.3.8l-7 7c-.1.1-.2.1-.4.1-.2 0-.4-.1-.5-.2-.1-.1-.2-.4-.2-.5v-7c0-.2 0-.5.1-.7z"/>
      </svg>
      <span className="whatsapp-label">WhatsApp</span>
    </a>
  );
};

export default FloatingWhatsApp;

