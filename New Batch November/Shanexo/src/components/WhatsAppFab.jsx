import { WhatsAppIcon } from './icons.jsx';
import './WhatsAppFab.css';

export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href="https://wa.me/919082936747"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SHANEXO on WhatsApp"
      title="Chat with SHANEXO on WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
