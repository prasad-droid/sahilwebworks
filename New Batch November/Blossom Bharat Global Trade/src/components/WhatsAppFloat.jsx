import React from 'react';
import Icon from './Icons';
import { whatsappLink } from '../data/content';

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Blossom Bharat Global Trade on WhatsApp"
    >
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
