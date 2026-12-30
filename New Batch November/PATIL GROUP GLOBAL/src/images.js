const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: u("photo-1673896493356-6684ede37a7d", 1800),
  about: u("photo-1686771416282-3888ddaf249b"),
  agriculture: u("photo-1646684662890-a5076aef9010"),
  engineering: u("photo-1496247749665-49cf5b1022e9"),
  handicrafts: u("photo-1595351298020-038700609878"),
  yoga: u("photo-1544367567-0f2fcb009e0b"),
  consulting: u("photo-1542744173-8e7e53415bb0"),
  trade: u("photo-1691591765923-3bd6f12f4209")
};

export const GALLERY = [
  { src: u("photo-1564493031643-4be2c4347a17"), division: "Agricultural Products", divisionKey: "agriculture", caption: "Wheat fields — the foundation of Indian agriculture", alt: "Wheat field under a clear sky" },
  { src: u("photo-1763844599737-be3850c60cea"), division: "Agricultural Products", divisionKey: "agriculture", caption: "Hands planting seeds in rich soil", alt: "Hands planting seeds in dark soil" },
  { src: u("photo-1647427060118-4911c9821b82"), division: "Engineering Products", divisionKey: "engineering", caption: "Modern industrial machinery in production", alt: "Factory filled with industrial machines" },
  { src: u("photo-1772442198624-4fc4d7281e89"), division: "Engineering Products", divisionKey: "engineering", caption: "Engineers reviewing blueprints on site", alt: "Engineer reviewing blueprints at a construction site" },
  { src: u("photo-1609881583302-61548332039c"), division: "Handicrafts", divisionKey: "handicrafts", caption: "Shaping clay into traditional pottery", alt: "Artisan making a clay pot" },
  { src: u("photo-1766585705105-803ea65bce82"), division: "Handicrafts", divisionKey: "handicrafts", caption: "Traditional Indian handcrafted puppets", alt: "Traditional Indian kathputli puppets in colourful attire" },
  { src: u("photo-1506126613408-eca07ce68773"), division: "Yoga & Wellness", divisionKey: "yoga", caption: "Yoga and meditation practice", alt: "Woman doing yoga meditation indoors" },
  { src: u("photo-1741522509438-a120c0bb5e88"), division: "Yoga & Wellness", divisionKey: "yoga", caption: "Therapeutic massage and relaxation", alt: "Massage therapy being administered" },
  { src: u("photo-1517048676732-d65bc937f952"), division: "Professional Consulting", divisionKey: "consulting", caption: "Collaborative business discussions", alt: "People in a business meeting holding pens" },
  { src: u("photo-1454165804606-c3d57bc86b40"), division: "Professional Consulting", divisionKey: "consulting", caption: "Planning and strategy in focus", alt: "Person holding a pencil near a laptop computer" }
];
