import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/footer.css';

const WhatsAppButton = () => {
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(t('whatsapp.defaultMessage'));
    window.open('https://wa.me/918177974851?text=' + message, '_blank');
  };

  return (
    <button
      className="whatsapp-float"
      onClick={handleWhatsAppClick}
      aria-label={t('whatsapp.ariaLabel')}
    >
      <MessageCircle size={28} />
    </button>
  );
};

export default WhatsAppButton;
