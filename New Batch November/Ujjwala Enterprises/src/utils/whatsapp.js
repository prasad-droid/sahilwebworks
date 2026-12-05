import { BUSINESS } from '../data/site.js'

export const whatsappLink = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`
