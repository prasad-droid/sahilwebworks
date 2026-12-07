import { ASSETS } from './assets.js';

/**
 * Product catalogue - single source of truth for the Product Showcase.
 *
 * Pricing is intentionally not invented: enquiries go through WhatsApp or the
 * contact form until the business confirms landed costs.
 *
 * Specifications shown here come from the sourcing brief and must only be
 * replaced with manufacturer-confirmed details.
 */
export const products = [
  {
    id: 'cotton-grey-fabric',
    name: 'Cotton Grey Fabric',
    category: 'Cotton Grey Fabrics',
    image: ASSETS.cottonGreyFabric,
    imageAlt: 'Rolls of premium cotton grey fabric at an Indian textile mill',
    tagline: 'High-quality unprocessed cotton fabrics for custom dyeing, printing and finishing.',
    description:
      'High-quality unprocessed cotton fabrics suitable for custom dyeing, printing, and finishing applications. Ideal for apparel manufacturers, industrial users and dyeing and printing mills.',
    specs: [
      { label: 'Material', value: '100% Combed / Carded Cotton' },
      { label: 'Weave', value: 'Plain, Twill, Satin, Drill, Canvas, Poplin' },
      { label: 'GSM', value: '80 to 400+ GSM' },
      { label: 'Yarn Count', value: '10s to 80s, Single and Double' },
      { label: 'Width', value: '36" to 120"' },
      { label: 'Applications', value: 'Apparel manufacturing, industrial use, dyeing and printing mills' },
    ],
    enquireOnWhatsApp: true,
  },
  {
    id: 'terry-towels',
    name: 'Terry Towels',
    category: 'Terry Towels',
    image: ASSETS.terryTowels,
    imageAlt: 'Premium soft and absorbent cotton terry towels for hospitality and retail use',
    tagline: 'Premium, soft, and highly absorbent cotton towels for hospitality, retail and commercial applications.',
    description:
      'Premium, soft, and highly absorbent cotton towels for hospitality, retail, and commercial applications. Suitable for bath, hand, face, beach, hotel and spa use.',
    specs: [
      { label: 'Variants', value: 'Bath, Hand, Face, Beach, Hotel and Spa Towels' },
      { label: 'Material', value: '100% Ring-Spun / Combed / Zero-Twist Cotton' },
      { label: 'GSM', value: '350 to 700 GSM' },
      { label: 'Features', value: 'High absorbency, soft feel, double-stitched hems' },
      { label: 'Customization', value: 'Dobby borders, jacquard patterns, custom logo embroidery' },
    ],
    enquireOnWhatsApp: true,
  },
  {
    id: 'bed-sheets',
    name: 'Bed Sheets',
    category: 'Bed Sheets',
    image: ASSETS.bedSheets,
    imageAlt: 'Premium cotton bed sheets with soft white bedding for hospitality and retail',
    tagline: 'Premium cotton bedding designed for comfort, durability, and international hospitality and retail markets.',
    description:
      'Premium cotton bedding designed for comfort, durability, and international hospitality and retail markets. Available as flat sheets, fitted sheets and pillowcase sets.',
    specs: [
      { label: 'Variants', value: 'Flat Sheets, Fitted Sheets, Pillowcase Sets' },
      { label: 'Weave', value: 'Percale and Sateen' },
      { label: 'Thread Count', value: '144 TC to 600+ TC' },
      { label: 'Sizes', value: 'Twin, Full, Queen, King, Super King' },
      { label: 'Finishes', value: 'Mercerized, Sanforized, Peach Finish' },
    ],
    enquireOnWhatsApp: true,
  },
  {
    id: 'bed-covers',
    name: 'Bed Covers & Duvets',
    category: 'Bed Covers & Duvets',
    image: ASSETS.bedCovers,
    imageAlt: 'Elegant quilted duvet covers and bed spreads for hospitality and retail markets',
    tagline: 'Elegant and durable bedding products with customizable materials, designs, and finishes.',
    description:
      'Elegant and durable bedding products with customizable materials, designs, and finishes. Suitable for quilted bedspreads, duvet covers, comforter shells and jacquard throws.',
    specs: [
      { label: 'Variants', value: 'Quilted Bedspreads, Duvet Covers, Comforter Shells, Jacquard Throws' },
      { label: 'Material', value: '100% Cotton and Cotton-Linen Blends' },
      { label: 'Designs', value: 'Solid Dyed, Printed, Yarn-Dyed Stripes, Waffle Weave' },
      { label: 'Closures', value: 'Hidden Zipper, Button Closure, Envelope Style' },
    ],
    enquireOnWhatsApp: true,
  },
];

export const productCategories = products.map((p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  image: p.image,
  imageAlt: p.imageAlt,
  tagline: p.tagline,
  description: p.description,
}));
