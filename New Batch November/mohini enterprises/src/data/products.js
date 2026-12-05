import gheeImage from '../assets/images/ghee-product.jpg';
import honeyImage from '../assets/images/honey.jpg';

const PRODUCTS = [
  {
    id: 'desi-cow-ghee',
    name: 'Premium Desi Cow Ghee',
    tagline: 'Traditional Indian Food Product',
    description:
      'Discover the traditional richness of Desi Cow Ghee, presented by Mohini Enterprises with a focus on quality and customer satisfaction.',
    image: gheeImage,
    imageAlt: 'Premium golden Desi Cow Ghee in a traditional bowl',
    highlights: [
      'Traditional Indian food product',
      'Rich golden appearance',
      'Suitable for everyday culinary use',
      'Premium product presentation',
    ],
    whatsappMessage: (productName) =>
      `Hello Mohini Enterprises, I am interested in your ${productName}. Please share the product details, pricing, and availability.`,
  },
  {
    id: 'organic-honey',
    name: 'Natural Organic Honey',
    tagline: 'Pure Organic Goodness',
    description:
      'Experience the natural sweetness of Organic Honey from Mohini Enterprises, carefully presented for customers who appreciate quality and natural food products.',
    image: honeyImage,
    imageAlt: 'Premium Organic Honey in a glass jar with honey dripping from a wooden dipper',
    highlights: [
      'Natural sweetness',
      'Versatile everyday use',
      'Premium product presentation',
      'Quality-focused offering',
    ],
    whatsappMessage: (productName) =>
      `Hello Mohini Enterprises, I am interested in your ${productName}. Please share the product details, pricing, and availability.`,
  },
];

export default PRODUCTS;
