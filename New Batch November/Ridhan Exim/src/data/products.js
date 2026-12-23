export const WHATSAPP_NUMBER = '91942212654';

export const getWhatsAppLink = (itemName, customMessage) => {
  const message = customMessage || `Hello Ridhan EXIM, I am interested in ${itemName}. Please share more details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const agriProducts = [
  {
    id: 1,
    name: 'Fresh Betel Leaves',
    desc: 'Premium-quality Indian betel leaves (paan) for international wholesale markets.',
    image: 'https://images.unsplash.com/photo-1591706830632-2f4263f2b31b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Corn / Maize',
    desc: 'High-yield Indian corn and maize supplied to global food and feed markets.',
    image: 'https://images.unsplash.com/photo-1623523014641-4c9d99794c3a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Fresh Onions',
    desc: 'Fresh Indian onions exported with careful packaging for long shelf life.',
    image: 'https://images.unsplash.com/photo-1518675111221-3c4713f6e29f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Fresh Grapes',
    desc: 'Sweet, export-grade Indian grapes shipped to international buyers.',
    image: 'https://images.unsplash.com/photo-1582232688913-0e1a5c7ba5cb?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Raisins',
    desc: 'Premium Indian raisins (kishmish) for confectionery and retail markets.',
    image: 'https://images.unsplash.com/photo-1558961336-2ebf43176f0c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Indian Rice',
    desc: 'Basmati and non-basmati Indian rice varieties for global distribution.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e358?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7,
    name: 'Other Agri Commodities',
    desc: 'Additional Indian agricultural produce sourced per buyer requirements.',
    image: 'https://images.unsplash.com/photo-1603498108831-a0e135e085c9?q=80&w=800&auto=format&fit=crop',
  },
];

export const nonAgriculturalProducts = [
  {
    id: 8,
    name: 'Children’s Clothing',
    desc: 'Quality Indian children’s apparel for international retail buyers.',
    image: 'https://images.unsplash.com/photo-1592177666151-c7c4676de272?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Toys',
    desc: 'Safe, engaging Indian-made toys for global distributors and retailers.',
    image: 'https://images.unsplash.com/photo-1559339352-121d78019161?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 10,
    name: 'Garments',
    desc: 'Indian garments and textiles for fashion and apparel markets worldwide.',
    image: 'https://images.unsplash.com/photo-1523381294811-90aa1424885c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 11,
    name: 'Lifestyle Products',
    desc: 'Curated Indian lifestyle products for modern international consumers.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 12,
    name: 'Customized Sourcing Solutions',
    desc: 'Tailored product sourcing from India based on specific buyer requirements.',
    image: 'https://images.unsplash.com/photo-1577518919501-e978958f2e7c?q=80&w=800&auto=format&fit=crop',
  },
];

export const services = [
  {
    id: 'vastu',
    title: 'Vastu Consultancy',
    subtitle: 'Create Spaces That Inspire Harmony.',
    desc: 'Helping individuals, families, and businesses create balanced and harmonious spaces through expert Vastu guidance across India and internationally.',
    provider: 'Sneha Bagade – Vastu Expert',
    features: ['Vastu Consultancy for Homes', 'Vastu Consultancy for Businesses', 'Space Planning Guidance', 'Personalised Vastu Consultations'],
    cta: 'Book a Consultation',
    ctaLink: '#contact',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'midbrain',
    title: 'Mid-Brain Activation',
    subtitle: 'Unlock Potential. Encourage Learning.',
    desc: 'Conducting structured Mid-Brain Activation programs for children, designed to support concentration, creativity, confidence, memory, and cognitive development.',
    benefits: ['Concentration', 'Creativity', 'Confidence', 'Memory Development', 'Learning Engagement'],
    cta: 'Learn More',
    ctaLink: '#contact',
    image: 'https://images.unsplash.com/photo-1544717297-fa653179854d?q=80&w=800&auto=format&fit=crop',
    disclaimer: 'Mid-Brain Activation is presented as a developmental learning approach. No medical, neurological, or guaranteed performance claims are made.',
  },
  {
    id: 'quantum',
    title: 'Quantum Speed Reading',
    subtitle: 'Explore New Approaches to Reading.',
    desc: 'Introducing a popularized rapid-reading approach associated with Japanese educator Yumiko Tobitani, which uses rapid page-turning and visual imagery as an alternative reading practice.',
    cta: 'Enquire Now',
    ctaLink: '#contact',
    image: 'https://images.unsplash.com/photo-1507842217160-6852778719c9?q=80&w=800&auto=format&fit=crop',
    disclaimer: 'Presented as a reading practice and learning approach, not as a scientifically proven method of guaranteed reading comprehension.',
  },
];

export const whyChoosePoints = [
  { id: 1, title: 'Indian Product Sourcing', desc: 'Direct access to quality Indian manufacturers and producers.' },
  { id: 2, title: 'Diverse Product Portfolio', desc: 'Agricultural and non-agricultural exports under one trusted partner.' },
  { id: 3, title: 'Professional Business Approach', desc: 'Transparent processes, ethical practices, and reliable delivery.' },
  { id: 4, title: 'Transparent Communication', desc: 'Clear, timely updates at every stage of the trade process.' },
  { id: 5, title: 'Customized Sourcing Solutions', desc: 'Tailored sourcing to match your specific product and market needs.' },
  { id: 6, title: 'Long-Term Business Relationships', desc: 'Built on trust, consistency, and mutual growth.' },
];

export const founders = [
  {
    name: 'Dhiraj Bagade',
    role: 'Founder & Director',
    bio: 'After over a decade in the IT industry and an MBA in Computer Management, Dhiraj founded Ridhan EXIM to connect India with global trade opportunities.',
    initials: 'DB',
  },
  {
    name: 'Sneha Bagade',
    role: 'Founder & Director',
    bio: 'Sneha leads our consultancy services, including Vastu guidance, Mid-Brain Activation, and Quantum Speed Reading programs.',
    initials: 'SB',
  },
];

export const enquiryTypes = [
  'Agricultural Products',
  'Non-Agricultural Products',
  'Vastu Consultancy',
  'Mid-Brain Activation',
  'Quantum Speed Reading',
  'Business Partnership',
  'Other',
];
