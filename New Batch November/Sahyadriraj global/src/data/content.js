import productAgriculture from '../assets/images/product-agriculture.jpg'
import productFood from '../assets/images/product-food.jpg'
import productSpices from '../assets/images/product-spices.jpg'
import productFruits from '../assets/images/product-fruits.jpg'
import productHandicrafts from '../assets/images/product-handicrafts.jpg'
import productRegional from '../assets/images/product-regional.jpg'

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Products', id: 'products' },
  { label: 'Our Services', id: 'services' },
  { label: 'Konkan Heritage', id: 'heritage' },
  { label: 'Contact', id: 'contact' },
]

export const products = [
  {
    id: 'agricultural-products',
    title: 'Agricultural Products',
    image: productAgriculture,
    alt: 'Rice grains and agricultural produce sourced from Indian farms',
    description: 'Field-grown staples and commodities sourced with care from Indian farming regions.',
    items: ['Rice and Pulses', 'Agricultural Commodities', 'Natural Farming Products', 'Millets and Grain Products'],
  },
  {
    id: 'food-products',
    title: 'Food Products',
    image: productFood,
    alt: 'Traditional Indian papad and snack food products',
    description: 'Everyday favourites and regional food traditions, ready for new markets.',
    items: ['Traditional Indian Food', 'Processed Food Products', 'Pickles and Papad', 'Ready-to-Cook Products', 'Regional Specialties'],
  },
  {
    id: 'spices-herbal',
    title: 'Spices & Herbal Products',
    image: productSpices,
    alt: 'Herbal tea and aromatic Indian spices',
    description: 'Aromatic spices and botanical blends that carry the flavour of India.',
    items: ['Turmeric', 'Chilli and Coriander', 'Ginger', 'Herbal Tea Blends', 'Moringa Products'],
  },
  {
    id: 'fruits-dry-fruits',
    title: 'Fruits & Dry Fruits',
    image: productFruits,
    alt: 'Assorted dried fruits and nuts',
    description: 'Orchard-fresh fruits, nuts and regional fruit preparations from India.',
    items: ['Mango and Mango Products', 'Cashew Nuts', 'Kokum Products', 'Dried Fruits', 'Regional Fruit Products'],
  },
  {
    id: 'handicrafts',
    title: 'Handicrafts & Traditional Products',
    image: productHandicrafts,
    alt: 'Traditional Paithani saree and Indian handwoven textile',
    description: 'Handmade creations that carry India’s craft heritage into contemporary homes.',
    items: ['Handmade Products', 'Traditional Handicrafts', 'Bamboo and Wooden Products', 'Regional Art and Craft', 'Handmade Gift Items'],
  },
  {
    id: 'regional-products',
    title: 'Special Regional Products',
    image: productRegional,
    alt: 'Gujarati mukhwas and traditional regional Indian product',
    description: 'Distinctive regional specialties from Konkan, Maharashtra, Gujarat and beyond.',
    items: ['Konkan Specialties', 'Maharashtra Specialties', 'Gujarat Specialties', 'Traditional Products from Across India'],
  },
]

export const services = [
  {
    title: 'Import & Export Trading',
    icon: 'Globe2',
    description: 'Coordinated cross-border trade with clear documentation and communication.',
  },
  {
    title: 'Domestic Product Trading',
    icon: 'Store',
    description: 'Connecting Indian producers with buyers across domestic markets.',
  },
  {
    title: 'International Product Sourcing',
    icon: 'SearchCheck',
    description: 'Locating the right products and suppliers for international requirements.',
  },
  {
    title: 'Agricultural & Food Product Trading',
    icon: 'Wheat',
    description: 'Focused sourcing of farm produce, food products and regional specialties.',
  },
  {
    title: 'Wholesale & Bulk Supply',
    icon: 'Boxes',
    description: 'Volume-ready coordination for distributors, retailers and bulk buyers.',
  },
  {
    title: 'Supplier & Buyer Connections',
    icon: 'Handshake',
    description: 'Bringing credible suppliers and serious buyers into the same conversation.',
  },
  {
    title: 'Customized Product Sourcing',
    icon: 'PackageSearch',
    description: 'Product-specific sourcing built around your market and quality needs.',
  },
  {
    title: 'B2B Business Partnerships',
    icon: 'BriefcaseBusiness',
    description: 'Long-term, relationship-led partnerships for sustainable trade.',
  },
  {
    title: 'Trade Enquiry & Order Coordination',
    icon: 'ClipboardList',
    description: 'Structured follow-through from first enquiry to order coordination.',
  },
]

export const reasons = [
  { title: 'Products from Diverse Indian Regions', icon: 'MapPinned' },
  { title: 'Quality-Focused Sourcing', icon: 'BadgeCheck' },
  { title: 'Reliable Supplier Relationships', icon: 'Handshake' },
  { title: 'Transparent Business Practices', icon: 'Eye' },
  { title: 'Customer-Oriented Approach', icon: 'UsersRound' },
  { title: 'Domestic & International Trading Vision', icon: 'Globe2' },
  { title: 'Support for Local Producers', icon: 'Sprout' },
  { title: 'Long-Term Business Partnerships', icon: 'GitCommit' },
]

export const approach = [
  {
    title: 'Product & Supplier Identification',
    description: 'We identify suitable products and dependable producers across Indian regions.',
    icon: 'Search',
  },
  {
    title: 'Understanding Buyer Requirements',
    description: 'We listen closely to specifications, quantities, packaging and destination needs.',
    icon: 'MessagesSquare',
  },
  {
    title: 'Product Details & Quotations',
    description: 'We share clear product information and commercial quotations for review.',
    icon: 'FileText',
  },
  {
    title: 'Sourcing, Packaging & Logistics Coordination',
    description: 'We coordinate sourcing, packing and movement with the involved partners.',
    icon: 'PackageCheck',
  },
  {
    title: 'Order Coordination & Long-Term Partnerships',
    description: 'We support order follow-through and build relationships beyond one transaction.',
    icon: 'Handshake',
  },
]

export const faqs = [
  {
    question: 'What does SAHYADRIRAJ GLOBAL do?',
    answer:
      'We are an Indian import-export and trading company that sources and connects quality regional products from Konkan, Maharashtra, Gujarat and across India with domestic and international buyers.',
  },
  {
    question: 'Which products do you deal in?',
    answer:
      'Our focus categories are agricultural products, food products, spices and herbal products, fruits and dry fruits, handicrafts and special regional products from different parts of India.',
  },
  {
    question: 'Do you accept bulk orders?',
    answer:
      'Yes. We welcome wholesale and bulk supply enquiries. Please share the product, required quantity and destination so we can understand your requirement and respond appropriately.',
  },
  {
    question: 'Do you work with international buyers?',
    answer:
      'Yes. We welcome enquiries from international importers, distributors, grocery stores, hospitality businesses and trading companies interested in Indian products.',
  },
  {
    question: 'Can farmers and manufacturers connect with you?',
    answer:
      'Absolutely. Farmers, producers, manufacturers and artisans interested in supplying products are welcome to connect with us through the enquiry form.',
  },
  {
    question: 'Do you provide domestic trading services?',
    answer:
      'Yes. Along with our international trading vision, we facilitate domestic product trading between Indian suppliers and buyers.',
  },
  {
    question: 'Can I become a supplier or business partner?',
    answer:
      'Yes. We are interested in building long-term partnerships with reliable suppliers and businesses. Tell us about your products, capacity and location in your enquiry.',
  },
  {
    question: 'Can I request customized product sourcing?',
    answer:
      'Yes. Share your specific product, quality, packaging and quantity requirements, and we will work to identify suitable sourcing options.',
  },
  {
    question: 'How can I enquire about products?',
    answer:
      'Use the enquiry form on this page, email sahyadrirajglobal06@gmail.com, or send a WhatsApp message to +91 8055533796 with your product and quantity details.',
  },
  {
    question: 'How can international buyers connect with SAHYADRIRAJ GLOBAL?',
    answer:
      'International buyers can send an enquiry with their country, destination and product requirements through the form, email us, or message us on WhatsApp. We respond to each enquiry individually.',
  },
]
