export const products = [
  {
    id: 1,
    name: "Coconut-Based Charcoal",
    brand: "COCVANTA",
    slug: "coconut-based-charcoal",
    category: "Industrial and Biomass Products",
    subcategory: "Coconut Shell Charcoal",
    description:
      "Premium coconut-based charcoal products sourced for commercial, industrial, and shisha-related markets. COCVANTA is our dedicated brand identity for coconut-based charcoal products.",
    shortDescription:
      "Explore coconut-based charcoal products sourced for commercial, industrial, and shisha-related markets.",
    images: {
      main: "/src/assets/images/coconut-charcoal.svg",
      gallery: [
        "/src/assets/images/coconut-charcoal.svg",
      ],
    },
    specifications: {
      material: "Coconut shell",
      form: "Briquettes / Cubes / Granules",
      ashContent: "Low ash content",
      burningTime: "Extended burning duration",
      smokeLevel: "Low smoke",
      odor: "Natural coconut aroma",
    },
    grades: ["Premium Grade", "Standard Grade", "Industrial Grade"],
    applications: [
      "Shisha and hookah manufacturing",
      "Charcoal distribution",
      "BBQ product supply",
      "Industrial heating",
      "Wholesale supply",
    ],
    packaging: "Custom packaging available based on order quantity",
    minOrderQuantity: "Contact for MOQ details",
    availableQuantity: "Contact for availability",
    status: "published",
    featured: true,
    inquiryContact: "eximbysj@gmail.com",
    trademark: {
      brandName: "COCVANTA",
      registered: true,
      note:
        "Trademark registration completed for COCVANTA. Registration details and certificate available upon request.",
    },
  },
  {
    id: 2,
    name: "Cotton Yarn",
    slug: "cotton-yarn",
    category: "Textile Products",
    subcategory: "Cotton Yarn",
    description:
      "Quality cotton yarn for textile mills, garment manufacturers, knitting units, fabric producers, and textile importers.",
    shortDescription:
      "Quality cotton yarn for textile mills, garment manufacturers, knitting units, fabric producers, and textile importers.",
    images: {
      main: "/src/assets/images/cotton-yarn.svg",
      gallery: [
        "/src/assets/images/cotton-yarn.svg",
      ],
    },
    specifications: {
      material: "100% Cotton",
      count: "Available in various counts",
      type: "Carded / Combed",
      package: "Cones / Hanks",
    },
    grades: ["First Grade", "Second Grade"],
    applications: [
      "Textile mills",
      "Garment manufacturing",
      "Knitting units",
      "Fabric production",
      "Textile import",
    ],
    packaging: "Standard export packaging available",
    minOrderQuantity: "Contact for MOQ details",
    availableQuantity: "Contact for availability",
    status: "published",
    featured: true,
    inquiryContact: "eximbysj@gmail.com",
  },
  {
    id: 3,
    name: "Jaggery Powder",
    slug: "jaggery-powder",
    category: "Food Products",
    subcategory: "Agricultural Food Product",
    description:
      "Indian jaggery powder for food manufacturers, food brands, supermarkets, wholesalers, and international food distributors.",
    shortDescription:
      "Indian jaggery powder for food manufacturers, food brands, supermarkets, wholesalers, and international food distributors.",
    images: {
      main: "/src/assets/images/jaggery-powder.svg",
      gallery: [
        "/src/assets/images/jaggery-powder.svg",
      ],
    },
    specifications: {
      material: "Sugarcane jaggery",
      form: "Powder",
      color: "Golden brown to dark brown",
      packaging: "Food-grade packaging",
    },
    grades: ["Food Grade", "Premium Grade"],
    applications: [
      "Food manufacturing",
      "Organic food brands",
      "Health-food distribution",
      "Grocery wholesale",
      "Supermarket supply",
      "Food import",
    ],
    packaging: "Food-grade packaging available",
    minOrderQuantity: "Contact for MOQ details",
    availableQuantity: "Contact for availability",
    status: "published",
    featured: true,
    inquiryContact: "eximbysj@gmail.com",
  },
  {
    id: 4,
    name: "Wheat Straw Shaving Rods",
    slug: "wheat-straw-shaving-rods",
    category: "Agricultural Products",
    subcategory: "Biomass Fuel",
    description:
      "Agricultural biomass-based product for biomass fuel distributors, industrial heating operators, boiler operators, and eco-friendly fuel buyers.",
    shortDescription:
      "Agricultural biomass-based product for biomass fuel distributors, industrial heating operators, boiler operators, and eco-friendly fuel buyers.",
    images: {
      main: "/src/assets/images/wheat-straw.svg",
      gallery: [
        "/src/assets/images/wheat-straw.svg",
      ],
    },
    specifications: {
      material: "Wheat straw",
      form: "Shaving rods",
      type: "Agricultural biomass",
      usage: "Biomass fuel / Industrial heating",
    },
    grades: ["Standard Grade", "Premium Grade"],
    applications: [
      "Biomass fuel distribution",
      "Industrial heating",
      "Boiler operation",
      "Biomass briquette manufacturing",
      "Eco-friendly fuel supply",
    ],
    packaging: "Bulk packaging available",
    minOrderQuantity: "Contact for MOQ details",
    availableQuantity: "Contact for availability",
    status: "published",
    featured: false,
    inquiryContact: "eximbysj@gmail.com",
  },
];

export const publishedProducts = products.filter((p) => p.status === "published");
export const featuredProducts = products.filter((p) => p.status === "published" && p.featured);

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);
export const getProductById = (id) => products.find((p) => p.id === id);