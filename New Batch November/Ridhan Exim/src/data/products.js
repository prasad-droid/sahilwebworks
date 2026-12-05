import agriBetelLeaves from '../assets/images/agri-betel-leaves.jpg';
import agriCorn from '../assets/images/agri-corn.jpg';
import agriOnions from '../assets/images/agri-onions.jpg';
import agriGrapes from '../assets/images/agri-grapes.jpg';
import agriRaisins from '../assets/images/agri-raisins.jpg';
import agriRice from '../assets/images/agri-rice.jpg';
import agriOther from '../assets/images/agri-other.jpg';
import vastuInterior from '../assets/images/vastu-interior.jpg';
import lifestyleProducts from '../assets/images/lifestyle-products.jpg';
import quantumReading from '../assets/images/quantum-reading.jpg';
import aboutStory from '../assets/images/about-story.jpg';
import midbrainNeural from '../assets/images/midbrain-neural.jpg';
import toys from '../assets/images/toys.jpg';
import childrenClothing from '../assets/images/children-clothing.jpg';
import garments from '../assets/images/garments.jpg';
import custom from '../assets/images/custom.jpg';

export const WHATSAPP_NUMBER = '91942212654';

export const getWhatsAppLink = (itemName, customMessage) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    customMessage ||
      `Hello Ridhan EXIM, I am interested in ${itemName}. Please share more details.`
  )}`;

export const enquiryTypes = [
  'Agricultural Products',
  'Non-Agricultural Products',
  'Vastu Consultancy',
  'Mid-Brain Activation',
  'Quantum Speed Reading',
  'Business Partnership',
  'Other',
];

export const agriProducts = [
  {
    id: 'fresh-betel-leaves',
    name: 'Fresh Betel Leaves',
    description: 'Handpicked betel leaves from premium farms for wholesale and retail export markets.',
    image: agriBetelLeaves,
    interestedIn: 'Fresh Betel Leaves',
  },
  {
    id: 'corn-maize',
    name: 'Corn / Maize',
    description: 'High-quality Indian corn supplied in bulk for feed, starch and industrial markets.',
    image: agriCorn,
    interestedIn: 'Corn / Maize',
  },
  {
    id: 'fresh-onions',
    name: 'Fresh Onions',
    description: 'Farm-fresh onions, sorted and packed to specification for international buyers.',
    image: agriOnions,
    interestedIn: 'Fresh Onions',
  },
  {
    id: 'fresh-grapes',
    name: 'Fresh Grapes',
    description: 'Premium quality fresh grapes for international table and juice markets.',
    image: agriGrapes,
    interestedIn: 'Fresh Grapes',
  },
  {
    id: 'raisins',
    name: 'Raisins',
    description: 'Sun-dried premium quality raisins sourced from Indian farms for global markets.',
    image: agriRaisins,
    interestedIn: 'Raisins',
  },
  {
    id: 'indian-rice',
    name: 'Indian Rice',
    description: 'Traditional and basmati rice varieties prepared for global distribution.',
    image: agriRice,
    interestedIn: 'Indian Rice',
  },
  {
    id: 'other-agricultural',
    name: 'Other Agricultural Commodities',
    description: 'A wide range of agricultural commodities sourced as per buyer requirements.',
    image: agriOther,
    interestedIn: 'Other Agricultural Commodities',
  },
];

export const nonAgriculturalProducts = [
  {
    id: 'childrens-clothing',
    name: "Children's Clothing",
    description: "Ethically manufactured clothing for children supplied to international stores and retailers.",
    image: childrenClothing,
    interestedIn: "Children's Clothing",
  },
  {
    id: 'toys',
    name: 'Toys',
    description: 'Safe and durable toys sourced from trusted Indian manufacturers for global markets.',
    image: toys,
    interestedIn: 'Toys',
  },
  {
    id: 'garments',
    name: 'Garments',
    description: 'Men’s, women’s and unisex garments for wholesale distribution and private label sourcing.',
    image: garments,
    interestedIn: 'Garments',
  },
  {
    id: 'lifestyle-products',
    name: 'Lifestyle Products',
    description: 'Curated home and lifestyle products for international retail buyers and distributors.',
    image: lifestyleProducts,
    interestedIn: 'Lifestyle Products',
  },
  {
    id: 'customized-sourcing',
    name: 'Customized Sourcing Solutions',
    description: 'End-to-end sourcing for brands building their own product lines with Indian manufacturers.',
    image: custom,
    interestedIn: 'Customized Sourcing Solutions',
  },
];

export const services = [
  {
    id: 'vastu-consultancy',
    name: 'Vastu Consultancy',
    tagline: 'Create Spaces That Inspire Harmony.',
    shortDescription:
      'Vastu guidance for homes, businesses and personalised consultations across India and internationally.',
    image: vastuInterior,
    interestedIn: 'Vastu Consultancy',
  },
  {
    id: 'mid-brain-activation',
    name: 'Mid-Brain Activation Sessions',
    tagline: 'Unlock Potential. Encourage Learning.',
    shortDescription:
      'Structured Mid-Brain Activation programs supporting concentration, creativity, confidence and memory development.',
    image: midbrainNeural,
    interestedIn: 'Mid-Brain Activation',
  },
  {
    id: 'quantum-speed-reading',
    name: 'Quantum Speed Reading',
    tagline: 'Explore New Approaches to Reading.',
    shortDescription:
      'A popularised rapid-reading approach using rapid page-turning and visual imagery as an alternative reading practice.',
    image: quantumReading,
    interestedIn: 'Quantum Speed Reading',
  },
];

export const whyChoosePoints = [
  {
    id: 'sourcing',
    title: 'Indian Product Sourcing',
    description: 'Direct sourcing from trusted Indian manufacturers and suppliers.',
  },
  {
    id: 'portfolio',
    title: 'Diverse Product Portfolio',
    description: 'Agricultural and non-agricultural products under one roof.',
  },
  {
    id: 'approach',
    title: 'Professional Business Approach',
    description: 'Structured, professional handling of every trade.',
  },
  {
    id: 'communication',
    title: 'Transparent Communication',
    description: 'Clear and timely updates at every stage.',
  },
  {
    id: 'custom',
    title: 'Customized Sourcing Solutions',
    description: 'Tailored sourcing for unique buyer requirements.',
  },
  {
    id: 'relationships',
    title: 'Long-Term Business Relationships',
    description: 'Building trust-based partnerships across borders.',
  },
];

export const founders = [
  {
    id: 'dhiraj-bagade',
    name: 'Dhiraj Bagade',
    role: 'Founder & Director',
    initials: 'DB',
    bio: 'Founder & Director with a background in the IT industry and an MBA in Computer Management.',
  },
  {
    id: 'sneha-bagade',
    name: 'Sneha Bagade',
    role: 'Founder & Director',
    initials: 'SB',
    bio: 'Founder & Director and Vastu Expert delivering balanced, harmonious guidance.',
  },
];
