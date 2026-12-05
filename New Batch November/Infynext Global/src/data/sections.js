/**
 * ---------------------------------------------------------------------------
 * SECTION CONTENT (editable)
 * ---------------------------------------------------------------------------
 * Copy used by the About, Why Choose Us, Product Information and Testimonials
 * sections. Unverified product details are intentionally left as clearly
 * marked placeholders — replace them only with confirmed information.
 * ---------------------------------------------------------------------------
 */

export const aboutContent = {
  eyebrow: 'About Us',
  title: 'Everyday pet care, made simpler.',
  body: "Infynext Global Solutions aims to make everyday pet care easier by bringing useful pet products to customers. With Kitty-fy Cat Litter as our featured product, we focus on providing cat owners with a convenient shopping experience.",
  imageAlt: 'A relaxed cat resting comfortably at home',
  highlights: [
    {
      title: 'Pet-focused products',
      text: 'A carefully chosen range built around the everyday needs of cats and pets.',
    },
    {
      title: 'Customer-friendly shopping',
      text: 'A simple, clear online shopping experience with easy product enquiries.',
    },
    {
      title: 'Online across India',
      text: 'Order online and reach us from anywhere in India.',
    },
  ],
};

export const whyChooseUs = [
  {
    id: 'pet-focused',
    title: 'Pet-Focused Products',
    text: 'A pet-first range of products selected for everyday care at home.',
    icon: 'paw',
  },
  {
    id: 'online-shopping',
    title: 'Convenient Online Shopping',
    text: 'Browse, choose and enquire about products from the comfort of your home.',
    icon: 'bag',
  },
  {
    id: 'support',
    title: 'Customer Support',
    text: 'Questions about a product? Reach our team by phone, email or WhatsApp.',
    icon: 'chat',
  },
  {
    id: 'pan-india',
    title: 'Pan-India Ordering',
    text: 'Place orders and send enquiries from anywhere across India.',
    icon: 'map',
  },
];

/**
 * Product information panels. Every `body` is an editable placeholder until the
 * business supplies verified product documentation.
 */
export const productInformation = [
  {
    id: 'overview',
    title: 'Product Overview',
    placeholder: 'Add the verified product overview for Kitty-fy Cat Litter here.',
  },
  {
    id: 'usage',
    title: 'Usage Instructions',
    placeholder: 'Add the manufacturer-approved usage instructions here.',
  },
  {
    id: 'details',
    title: 'Product Details',
    placeholder: 'Add verified product details (composition, weight, form) here.',
  },
  {
    id: 'pack-sizes',
    title: 'Available Pack Sizes',
    placeholder: 'Add the confirmed pack sizes and their availability here.',
  },
  {
    id: 'care',
    title: 'Care & Storage',
    placeholder: 'Add verified storage and handling guidance here.',
  },
];

/**
 * Testimonials are intentionally empty — no fake reviews are published.
 * To publish a real review, add an object shaped like:
 * { name: 'Customer name', rating: 5, photo: '', review: 'Verified review text' }
 */
export const testimonials = [];

export const testimonialsEmptyState = {
  title: 'Customer reviews coming soon.',
  text: 'Verified reviews from pet owners across India will appear here as soon as they are shared with us.',
};
