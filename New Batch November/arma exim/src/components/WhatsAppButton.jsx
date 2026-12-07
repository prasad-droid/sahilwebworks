import { DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppLink } from '../data/products.js';
import '../styles/whatsapp-button.css';

/**
 * Floating WhatsApp button, fixed at the bottom-right corner on every screen.
 * Opens WhatsApp with the predefined ARMA EXIM inquiry message.
 */
export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ARMA EXIM on WhatsApp"
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.11.55 4.17 1.6 5.99L4 29l8.14-1.56a12.1 12.1 0 0 0 3.9.64h.01C22.68 28.08 28 22.68 28 16.04 28 8.4 22.68 3 16.04 3Zm0 22.02h-.01c-1.18 0-2.34-.32-3.35-.92l-.24-.14-4.83.93.96-4.7-.16-.25a9.94 9.94 0 0 1-1.52-5.3c0-5.5 4.48-9.97 10-9.97 2.67 0 5.18 1.04 7.07 2.93a9.9 9.9 0 0 1 2.92 7.06c0 5.5-4.48 9.99-9.99 9.99Zm5.48-7.47c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
        />
      </svg>
    </a>
  );
}
