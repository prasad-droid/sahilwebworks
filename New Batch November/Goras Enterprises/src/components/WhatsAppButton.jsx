import { waLink } from '../data/content.js';
import { MessageCircle } from 'lucide-react';
import '../styles/WhatsAppButton.css';

export default function WhatsAppButton() {
  const href = waLink(
    "Hello Goras Enterprises, I am interested in your export products. Please share more details."
  );

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Goras Enterprises on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}
