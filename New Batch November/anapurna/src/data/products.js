/**
 * Product catalogue.
 * NOTE: No prices, weights, ingredients, nutrition, shelf-life or health
 * claims have been supplied by the business — those fields are intentionally
 * left as placeholders until real data is provided.
 */
export const products = [
  {
    id: 'idli',
    image: '/images/product-idli.jpg',
    alt: {
      mr: 'स्फोटित इडली सांभार आणि चटणीसोबत',
      en: 'Soft steamed idlis served with sambar and chutney',
    },
    name: { mr: 'इडली प्रिमिक्स', en: 'Idli Premix' },
    category: { mr: 'नाश्ता', en: 'Breakfast' },
    description: {
      mr: 'मऊ, लुसलुशीत आणि चविष्ट इडली बनवण्यासाठी सोयीस्कर इडली प्रिमिक्स.',
      en: 'Make soft and delicious idlis conveniently with our instant idli premix.',
    },
  },
  {
    id: 'dosa',
    image: '/images/product-dosa.jpg',
    alt: {
      mr: 'सोनेरी कुरकुरीत डोसा चटणी आणि सांभारसोबत',
      en: 'Golden crispy dosa served with chutney and sambar',
    },
    name: { mr: 'डोसा प्रिमिक्स', en: 'Dosa Premix' },
    category: { mr: 'नाश्ता', en: 'Breakfast' },
    description: {
      mr: 'घरच्या घरी स्वादिष्ट आणि कुरकुरीत डोसा तयार करण्यासाठी सोपे प्रिमिक्स.',
      en: 'Prepare delicious and crispy dosas conveniently at home.',
    },
  },
  {
    id: 'gulab-jamun',
    image: '/images/product-gulabjamun.jpg',
    alt: {
      mr: 'सिरपात भरलेले चमकदार गुलाबजाम',
      en: 'Glossy gulab jamuns soaked in sugar syrup',
    },
    name: { mr: 'गुलाबजाम प्रिमिक्स', en: 'Gulab Jamun Premix' },
    category: { mr: 'गोड पदार्थ', en: 'Sweet Delight' },
    description: {
      mr: 'सण-समारंभ आणि खास प्रसंगांसाठी स्वादिष्ट गुलाबजाम बनवण्याचा सोपा पर्याय.',
      en: 'Enjoy delicious gulab jamuns at home with an easy-to-prepare premix.',
    },
  },
  {
    id: 'upma',
    image: '/images/product-upma.jpg',
    alt: {
      mr: 'मोकळी कोशिशी भरलेली चविष्ट उपमा',
      en: 'Fluffy and flavourful upma served on a plate',
    },
    name: { mr: 'उपमा प्रिमिक्स', en: 'Upma Premix' },
    category: { mr: 'नाश्ता', en: 'Breakfast' },
    description: {
      mr: 'सकाळच्या नाश्त्यासाठी झटपट आणि चविष्ट उपमा तयार करण्यासाठी उत्तम पर्याय.',
      en: 'Prepare a comforting and delicious upma quickly for your breakfast.',
    },
  },
  {
    id: 'jalebi',
    image: '/images/product-jalebi.jpg',
    alt: {
      mr: 'चांदीच्या थाळीत सजवलेली गोड जिलेबी',
      en: 'Crispy sweet jalebis arranged on a plate',
    },
    name: { mr: 'जिलेबी प्रिमिक्स', en: 'Jalebi Premix' },
    category: { mr: 'गोड पदार्थ', en: 'Sweet Delight' },
    description: {
      mr: 'गोड आणि स्वादिष्ट जिलेबी घरच्या घरी सहज तयार करण्यासाठी सोयीस्कर प्रिमिक्स.',
      en: 'Enjoy preparing delicious jalebis at home with our convenient premix.',
    },
  },
  {
    id: 'pasta',
    image: '/images/product-pasta.jpg',
    alt: {
      mr: 'टोमॅटो सॉसमध्ये बनवलेला रंगीबेरंगी पास्ता',
      en: 'Colourful pasta cooked in a rich tomato sauce',
    },
    name: { mr: 'पास्ता प्रिमिक्स', en: 'Pasta Premix' },
    category: { mr: 'झटपट पदार्थ', en: 'Quick Meal' },
    description: {
      mr: 'लहानांपासून मोठ्यांपर्यंत सर्वांना आवडणारा पास्ता बनवण्यासाठी सोपा पर्याय.',
      en: 'Prepare a delicious pasta meal conveniently for the whole family.',
    },
  },
];

/** Options for the inquiry form product dropdown (bilingual labels). */
export const productOptions = [
  ...products.map((p) => ({ value: p.id, label: p.name })),
  { value: 'multiple', label: { mr: 'एकापेक्षा जास्त उत्पादने', en: 'Multiple Products' } },
];
