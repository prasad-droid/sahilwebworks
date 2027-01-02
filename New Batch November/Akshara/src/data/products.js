// ─────────────────────────────────────────────────────────────
// Product catalogue — presentation components read ONLY from
// this file. Add / edit / remove products here without touching
// any component.
//
// IMPORTANT (per business brief): do NOT add invented fabric
// composition, GSM, sizes, colours, prices or certifications.
// Set `specs: []` until the company supplies verified details;
// the detail view then shows "shared on enquiry".
// `imageNote: 'stock'` marks representative catalogue imagery
// that should be replaced with actual product photographs
// when the company supplies them.
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = {
  towels: {
    id: 'towels',
    label: 'Terry Towels',
    heading: 'Terry Towels',
    description:
      'Explore our Terry Towel range, suitable for customers looking for quality textile products for retail, wholesale and commercial requirements. AKSHARA NOVAA EXIM welcomes enquiries from importers, distributors, retailers, hotels and bulk buyers.',
    image: '/assets/terry-striped-folded.jpg',
  },
  garments: {
    id: 'garments',
    label: 'Ladies Garments',
    heading: 'Ladies Garments',
    description:
      'Discover our Ladies Garments range, presented for domestic and international buyers seeking textile and apparel sourcing opportunities. We welcome enquiries from garment stores, wholesalers, distributors, retailers and bulk buyers.',
    image: '/assets/garments-rack.jpg',
  },
}

export const PRODUCTS = [
  {
    id: 'terry-white-hanging',
    name: 'Premium White Terry Towel',
    category: 'towels',
    image: '/assets/terry-white-hanging.jpg',
    imageAlt: 'White terry towel with woven border bands hanging on a brass rail',
    short:
      'An elegant white terry towel presented in a premium bathroom setting — ideal for retail, hospitality and wholesale requirements.',
    description:
      'A clean, premium white terry towel shown draped over a brass rail. Presented for domestic and international buyers seeking quality terry towels for retail shelves, hotels and bulk requirements. Share your quantity and market requirement and our team will respond with catalogue details.',
    specs: [],
    imageNote: 'supplied',
    featured: true,
  },
  {
    id: 'terry-striped-folded',
    name: 'Striped Folded Terry Towels',
    category: 'towels',
    image: '/assets/terry-striped-folded.jpg',
    imageAlt: 'Stack of folded striped terry towels in blue, maroon, grey and brown',
    short:
      'A neatly folded stack of striped terry towels in rich contrast colours, ready for retail and wholesale presentation.',
    description:
      'Folded striped terry towels shown as a stacked set in contrasting colours. A versatile range suited to retailers, wholesalers and commercial buyers looking for visually appealing towel assortments. Enquire with your required quantity to receive full catalogue information.',
    specs: [],
    imageNote: 'supplied',
    featured: true,
  },
  {
    id: 'terry-white-folded',
    name: 'Classic Folded White Terry Towels',
    category: 'towels',
    image: '/assets/terry-white-folded.jpg',
    imageAlt: 'Stack of folded white terry towels with ribbed border detail on a glass shelf',
    short:
      'Classic white terry towels, neatly folded and shelf-ready — a dependable choice for hotels, retailers and bulk buyers.',
    description:
      'A stack of classic white terry towels with fine ribbed border detailing, photographed shelf-ready. Suitable for hotels, hospitality buyers, retailers and distributors. Send your bulk or wholesale requirement through the enquiry form or WhatsApp.',
    specs: [],
    imageNote: 'supplied',
    featured: false,
  },
  {
    id: 'ladies-garment-collection',
    name: 'Ladies Garments Collection',
    category: 'garments',
    image: '/assets/garments-rack.jpg',
    imageAlt: 'Rail of ladies garments in warm neutral tones inside a boutique',
    short:
      'A curated rail of ladies garments in warm, versatile tones — presented for garment stores, wholesalers and distributors.',
    description:
      'Our ladies garments range is presented for domestic and international buyers seeking apparel sourcing opportunities. This collection view shows the overall presentation style of the range. Enquire to receive the current catalogue, available styles and bulk terms.',
    specs: [],
    imageNote: 'stock',
    featured: true,
  },
  {
    id: 'ladies-trousers',
    name: 'Ladies Trousers & Bottom Wear',
    category: 'garments',
    image: '/assets/garments-trousers.jpg',
    imageAlt: 'Model wearing rose-pink ladies trousers with patch pockets against a white background',
    short:
      'Clean product presentation of ladies trousers — a staple category for garment stores, retailers and wholesale buyers.',
    description:
      'Ladies trousers presented in a clean catalogue format. Suitable for garment stores, retailers, wholesalers and distributors building their ladies bottom-wear assortment. Share your buyer type and required quantity for catalogue details and business terms.',
    specs: [],
    imageNote: 'stock',
    featured: false,
  },
  {
    id: 'ladies-knitwear',
    name: 'Ladies Seasonal & Knitwear Range',
    category: 'garments',
    image: '/assets/garments-poncho.jpg',
    imageAlt: 'Cream knitted ladies garment with fringe detail hanging on a wooden hanger',
    short:
      'Seasonal ladies knitwear presented on a hanger against a clean backdrop — ideal for boutique and retail assortments.',
    description:
      'Seasonal ladies garments including knitwear styles, presented for garment stores, boutiques, wholesalers and distributors. Enquire with your market and quantity requirements to receive the current range presentation and business details.',
    specs: [],
    imageNote: 'stock',
    featured: false,
  },
]

export const GALLERY_IMAGES = [
  {
    src: '/assets/terry-white-hanging.jpg',
    alt: 'White terry towel hanging on a brass rail',
    title: 'Premium White Terry Towel',
    category: 'towels',
  },
  {
    src: '/assets/garments-rack.jpg',
    alt: 'Rail of ladies garments in a boutique',
    title: 'Ladies Garments Collection',
    category: 'garments',
  },
  {
    src: '/assets/terry-striped-folded.jpg',
    alt: 'Folded striped terry towels in contrast colours',
    title: 'Striped Folded Towels',
    category: 'towels',
  },
  {
    src: '/assets/garments-trousers.jpg',
    alt: 'Ladies trousers product presentation',
    title: 'Ladies Trousers & Bottom Wear',
    category: 'garments',
  },
  {
    src: '/assets/terry-white-folded.jpg',
    alt: 'Folded white terry towels on a shelf',
    title: 'Classic Folded White Towels',
    category: 'towels',
  },
  {
    src: '/assets/garments-poncho.jpg',
    alt: 'Cream knitted ladies garment on a hanger',
    title: 'Ladies Seasonal Knitwear',
    category: 'garments',
  },
  {
    src: '/assets/towels-bathroom.jpg',
    alt: 'Towels arranged in a bright hospitality bathroom setting',
    title: 'Towels in Hospitality Settings',
    category: 'towels',
  },
  {
    src: '/assets/garments-tops-rack.jpg',
    alt: 'Rail of ladies tops in soft neutral tones',
    title: 'Ladies Tops Assortment',
    category: 'garments',
  },
]
