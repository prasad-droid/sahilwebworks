import { MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/site';
import '../styles/whatsapp.css';

const WhatsAppButton = () => (
  <a
    href={COMPANY.whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="whatsapp-float"
    aria-label="Chat with Ridhan EXIM on WhatsApp"
  >
    <MessageCircle size={26} />
    <span className="whatsapp-label">WhatsApp</span>
  </a>
);

export default WhatsAppButton;


