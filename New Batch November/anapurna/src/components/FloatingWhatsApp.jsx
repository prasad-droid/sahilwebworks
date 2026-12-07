import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { buildWhatsAppUrl } from './ProductCard';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <a
      href={buildWhatsAppUrl(t.whatsapp.default)}
      className="floating-whatsapp"
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t.whatsapp.label}
      title={t.whatsapp.label}
    >
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
