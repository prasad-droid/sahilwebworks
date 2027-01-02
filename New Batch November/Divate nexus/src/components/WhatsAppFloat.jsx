import { IconWhatsApp } from "./Icons.jsx";
import { WA_LINK } from "../data/site.js";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DIVATE NEXUS on WhatsApp"
    >
      <span className="whatsapp-float-ring" aria-hidden="true" />
      <IconWhatsApp size={30} />
      <span className="whatsapp-float-label">Chat with us</span>
    </a>
  );
}
