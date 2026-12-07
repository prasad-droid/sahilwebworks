import { MessageCircle } from 'lucide-react';
import { waLink } from '../data/site';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Soham Global Traders on WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
      <span className="whatsapp-fab-label">WhatsApp</span>
    </a>
  );
}
