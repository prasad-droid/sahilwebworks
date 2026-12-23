import { MessageCircle } from 'lucide-react';
import { COMPANY, WA_NUMBER_DISPLAY } from '../data/site';
import '../styles/whatsapp.css';

const WhatsAppButton = () => {
  return (
    <a
      href={COMPANY.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="whatsapp-label">WhatsApp {WA_NUMBER_DISPLAY}</span>
    </a>
  );
};

export default WhatsAppButton;
