/* ========================================
   WhatsApp Button Component
   ======================================== */

import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '917821059742';
const WHATSAPP_MESSAGE =
  'Hello EXIMBYSJ, I am interested in your products and would like to know more about your product catalogue, pricing, and export services.';

const WhatsAppButton = ({ label, className = '', variant = 'primary' }) => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-btn whatsapp-btn-${variant} ${className}`}
    >
      <MessageCircle width={18} height={18} fill="currentColor" />
      <span>{label}</span>
    </a>
  );
};

export default WhatsAppButton;