export interface Product {
  id: string;
  name: string;
  slug: string;
  fabric: string;
  type: "Sarees" | "Kurtis" | "Salwar Kameez" | "Mens Wear" | "Co-ord Set" | "Dress Material";
  price: number;
  originalPrice?: number;
  minQty: number;
  category: string;
  badge: "NEW" | "SALE" | "PREMIUM" | "SAME DAY SHIP" | "";
  image: string;
  gallery: string[];
  codAvailable: boolean;
  description: string;
  workType: string;
  stitchType: string;
  sizeOptions: string[];
  inStock: boolean;
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Chinon Silk Saree With Heavy Zari Embroidery",
    slug: "chinon-silk-saree",
    fabric: "Chinon Silk",
    type: "Sarees",
    price: 650,
    originalPrice: 950,
    minQty: 4,
    category: "sarees",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Exquisite Chinon Silk saree featuring rich golden zari embroidery along borders and elaborate pallu. Comes with matching running unstitched blouse piece. High demand wholesale item.",
    workType: "Zari Thread & Sequins Work",
    stitchType: "Unstitched (Blouse Piece Included)",
    sizeOptions: ["Free Size (6.3 Meters with Blouse)"],
    inStock: true,
    rating: 4.8,
    reviewsCount: 42
  },
  {
    id: "prod-2",
    name: "Rangoli Crush Embroidered Designer Saree",
    slug: "rangoli-crush-embroidered-saree",
    fabric: "Rangoli Silk Crush",
    type: "Sarees",
    price: 943,
    originalPrice: 1299,
    minQty: 6,
    category: "sarees",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Premium Rangoli silk with subtle crush texture, mirror work highlights, and embroidered lace borders. Includes heavy contrast raw silk blouse.",
    workType: "Embroidered Cutwork & Foliage Border",
    stitchType: "Unstitched",
    sizeOptions: ["Set of 6 Colors"],
    inStock: true,
    rating: 4.9,
    reviewsCount: 38
  },
  {
    id: "prod-3",
    name: "Star Georgette Printed Casual Designer Saree",
    slug: "star-georgette-designer-saree",
    fabric: "Pure Star Georgette",
    type: "Sarees",
    price: 609,
    originalPrice: 850,
    minQty: 5,
    category: "sarees",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Lightweight and flowy star georgette saree featuring floral digital print and satin border finish. Ideal for daily wear and boutique resale.",
    workType: "Digital Floral Print with Satin Border",
    stitchType: "Unstitched",
    sizeOptions: ["Free Size (5.5m Saree + 0.8m Blouse)"],
    inStock: true,
    rating: 4.7,
    reviewsCount: 29
  },
  {
    id: "prod-4",
    name: "Jaipuri Cotton Kurti With Pant & Malmal Dupatta",
    slug: "jaipuri-cotton-kurti-pant-dupatta",
    fabric: "100% Pure Jaipuri Cotton",
    type: "Kurtis",
    price: 1099,
    originalPrice: 1499,
    minQty: 4,
    category: "kurtis",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Authentic Sanganeri hand block printed straight kurti paired with matching cotton pants and full length 2.25 meter malmal dupatta.",
    workType: "Hand Block Print & Gota Patti Yoke",
    stitchType: "Fully Stitched (Sizes: M, L, XL, XXL)",
    sizeOptions: ["M (38)", "L (40)", "XL (42)", "XXL (44)"],
    inStock: true,
    rating: 4.9,
    reviewsCount: 56
  },
  {
    id: "prod-5",
    name: "Mul Chanderi Foil Printed Straight Kurti",
    slug: "mul-chanderi-foil-printed-kurti",
    fabric: "Mul Chanderi Silk",
    type: "Kurtis",
    price: 899,
    originalPrice: 1199,
    minQty: 4,
    category: "kurtis",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Lustrous Mul Chanderi kurti embellished with metallic foil printing and neck embroidery button details.",
    workType: "Foil Print & Thread Embroidery Yoke",
    stitchType: "Fully Stitched",
    sizeOptions: ["Set of 4 Sizes (M-XXL)"],
    inStock: true,
    rating: 4.6,
    reviewsCount: 19
  },
  {
    id: "prod-6",
    name: "Denim Embroidered Short Tunic Top",
    slug: "denim-embroidered-short-top",
    fabric: "Soft Washed Denim Cotton",
    type: "Kurtis",
    price: 450,
    originalPrice: 650,
    minQty: 6,
    category: "kurtis",
    badge: "SAME DAY SHIP",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Trendy western-fusion short denim top featuring floral Resham thread neck embroidery and 3/4th sleeves.",
    workType: "Resham Thread Embroidery",
    stitchType: "Fully Stitched",
    sizeOptions: ["M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.5,
    reviewsCount: 31
  },
  {
    id: "prod-7",
    name: "Heavy Cotton Embroidery Kurti Pant Dupatta Set",
    slug: "cotton-embroidery-kurti-set",
    fabric: "Heavy Premium Cotton 60x60",
    type: "Kurtis",
    price: 1355,
    originalPrice: 1799,
    minQty: 4,
    category: "kurtis",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Opulent 3-piece festive suite with heavy Chikankari pattern embroidery on kurti neck and sleeve hem with organza lace dupatta.",
    workType: "Heavy Lucknowi & Chikankari Embroidery",
    stitchType: "Fully Stitched",
    sizeOptions: ["M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.9,
    reviewsCount: 64
  },
  {
    id: "prod-8",
    name: "Viscose Muslin Digital Printed Salwar Kameez Suit",
    slug: "viscose-muslin-digital-printed-salwar-kameez",
    fabric: "Pure Viscose Muslin",
    type: "Salwar Kameez",
    price: 1200,
    originalPrice: 1650,
    minQty: 4,
    category: "salwar-kameez",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Ultra-soft Viscose Muslin unstitched suit material with vibrant digital floral landscape prints and embroidered neck patch.",
    workType: "Digital Print & Hand Sequence Neck Line",
    stitchType: "Unstitched Suit Material",
    sizeOptions: ["Top: 2.5m, Bottom: 2.5m, Dupatta: 2.25m"],
    inStock: true,
    rating: 4.8,
    reviewsCount: 22
  },
  {
    id: "prod-9",
    name: "Jamawar Silk Jacquard Weaved Salwar Kameez",
    slug: "jamawar-silk-jacquard-salwar-kameez",
    fabric: "Pure Banarasi Jamawar Silk",
    type: "Salwar Kameez",
    price: 2350,
    originalPrice: 3200,
    minQty: 3,
    category: "salwar-kameez",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Royal bridal & festive collection. Jamawar silk kameez woven with gold & silver metallic threads, paired with heavy Jacquard dupatta.",
    workType: "Pure Banarasi Woven Jacquard",
    stitchType: "Unstitched Dress Material",
    sizeOptions: ["Full 3-Piece Material Set"],
    inStock: true,
    rating: 5.0,
    reviewsCount: 15
  },
  {
    id: "prod-10",
    name: "Star Burberry Printed Salwar Kameez Suit",
    slug: "star-burberry-printed-salwar-kameez",
    fabric: "Pashmina Silk Cotton",
    type: "Salwar Kameez",
    price: 1795,
    originalPrice: 2400,
    minQty: 4,
    category: "salwar-kameez",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Warm pashmina feel fabric featuring designer plaid geometric weave patterns with soft viscose shawl dupatta.",
    workType: "Weaved Pattern & Printed Border",
    stitchType: "Unstitched Material",
    sizeOptions: ["Standard Wholesale Cut"],
    inStock: true,
    rating: 4.7,
    reviewsCount: 27
  },
  {
    id: "prod-11",
    name: "Natural Crepe Designer Blazer Co-ord Set",
    slug: "natural-crepe-co-ord-set",
    fabric: "Heavy Italian Natural Crepe",
    type: "Co-ord Set",
    price: 1595,
    originalPrice: 2100,
    minQty: 4,
    category: "co-ord-sets",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Chic modern Indo-western 2-piece co-ord set with lapel neck tunic top and matching ankle length trousers.",
    workType: "Fabric Buttons & Pleated Cuffs",
    stitchType: "Fully Stitched (M, L, XL, XXL)",
    sizeOptions: ["M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.8,
    reviewsCount: 18
  },
  {
    id: "prod-12",
    name: "Cotton Hand Block Printed Mens Ethnic Kurta",
    slug: "cotton-printed-mens-kurta",
    fabric: "100% Cotton",
    type: "Mens Wear",
    price: 395,
    originalPrice: 599,
    minQty: 6,
    category: "mens-wear",
    badge: "SAME DAY SHIP",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Breathable pure cotton knee-length mens short/long ethnic kurta featuring classic mandarn collar and side pockets.",
    workType: "Traditional Indigo Hand Block Print",
    stitchType: "Stitched Kurta Only",
    sizeOptions: ["38 (M)", "40 (L)", "42 (XL)", "44 (XXL)"],
    inStock: true,
    rating: 4.7,
    reviewsCount: 35
  },
  {
    id: "prod-13",
    name: "Heavy Bridal Bandhani Silk Saree",
    slug: "heavy-bridal-bandhani-silk-saree",
    fabric: "Katan Silk Bandhej",
    type: "Sarees",
    price: 1850,
    originalPrice: 2500,
    minQty: 2,
    category: "sarees",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Traditional Gujarati Bandhani silk saree handcrafted with tie-dye patterns and heavy Gota Patti border.",
    workType: "Authentic Bandhej & Heavy Gota Border",
    stitchType: "Unstitched Blouse Included",
    sizeOptions: ["Free Size"],
    inStock: true,
    rating: 5.0,
    reviewsCount: 48
  },
  {
    id: "prod-14",
    name: "Organza Zari Work Designer Suit Set",
    slug: "organza-zari-work-designer-suit",
    fabric: "Tissue Organza Silk",
    type: "Salwar Kameez",
    price: 1450,
    originalPrice: 1999,
    minQty: 4,
    category: "salwar-kameez",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Lightweight shimmering tissue organza suit material with delicate floral zari embroidery and cutwork scallop dupatta.",
    workType: "Zari Thread & Scallop Cutwork",
    stitchType: "Unstitched",
    sizeOptions: ["Set of 4 Colors"],
    inStock: true,
    rating: 4.8,
    reviewsCount: 14
  },
  {
    id: "prod-15",
    name: "Rayon Printed Flare Anarkali Kurti Set",
    slug: "rayon-printed-anarkali-kurti-set",
    fabric: "14KG Heavy Rayon",
    type: "Kurtis",
    price: 799,
    originalPrice: 1150,
    minQty: 4,
    category: "kurtis",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Full flare 4-meter volume Anarkali kurti with foil printed border, pants, and chiffon dupatta.",
    workType: "Foil Print & Mirror Work Yoke",
    stitchType: "Stitched Set",
    sizeOptions: ["M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.6,
    reviewsCount: 52
  },
  {
    id: "prod-16",
    name: "Chanderi Dupatta Fancy Unstitched Dress Material",
    slug: "chanderi-dupatta-fancy-dress-material",
    fabric: "Slub Cotton & Chanderi",
    type: "Dress Material",
    price: 680,
    originalPrice: 990,
    minQty: 8,
    category: "dress-material",
    badge: "SAME DAY SHIP",
    image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Top-rated bulk wholesale dress material set with cotton slub top, cotton bottom, and woven Chanderi zari dupatta.",
    workType: "Neck Thread Embroidery & Woven Dupatta",
    stitchType: "Unstitched 3 Pcs Material",
    sizeOptions: ["Catalog of 8 Colors"],
    inStock: true,
    rating: 4.7,
    reviewsCount: 67
  },
  {
    id: "prod-17",
    name: "Silk Jacquard Mens Nehru Jacket Set",
    slug: "silk-jacquard-mens-nehru-jacket-set",
    fabric: "Raw Silk & Banarasi Jacquard",
    type: "Mens Wear",
    price: 1150,
    originalPrice: 1690,
    minQty: 4,
    category: "mens-wear",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Designer 3-piece mens festive set: Jacquard Nehru jacket, solid silk kurta, and churidar pyjama.",
    workType: "Woven Jacquard Motif",
    stitchType: "Stitched (Sizes 38-44)",
    sizeOptions: ["38", "40", "42", "44"],
    inStock: true,
    rating: 4.9,
    reviewsCount: 23
  },
  {
    id: "prod-18",
    name: "Linen Cotton Hand Block Printed Saree",
    slug: "linen-cotton-hand-block-printed-saree",
    fabric: "Organic Linen Cotton",
    type: "Sarees",
    price: 820,
    originalPrice: 1150,
    minQty: 5,
    category: "sarees",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Handcrafted Linen Cotton saree with tassels on pallu and vegetable dye hand block printing.",
    workType: "Hand Block Ajrakh Print with Tassels",
    stitchType: "Unstitched Blouse Included",
    sizeOptions: ["Free Size"],
    inStock: true,
    rating: 4.8,
    reviewsCount: 40
  },
  {
    id: "prod-19",
    name: "Georgette Heavy Sequins Sharara Suit Set",
    slug: "georgette-sharara-suit-set",
    fabric: "Fox Georgette with Santoon Lining",
    type: "Salwar Kameez",
    price: 1650,
    originalPrice: 2250,
    minQty: 3,
    category: "salwar-kameez",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "Glamorous partywear Sharara set featuring 9mm sequence thread embroidery on kameez and double flare sharara.",
    workType: "Heavy 9mm Sequins & Thread Embroidery",
    stitchType: "Semi-Stitched / Stitched",
    sizeOptions: ["Free Size (Up to 44 Bust)"],
    inStock: true,
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: "prod-20",
    name: "Indo-Western Silk Blazer & Dhoti Co-ord Set",
    slug: "indo-western-silk-co-ord-set",
    fabric: "Dupion Silk Blend",
    type: "Co-ord Set",
    price: 1290,
    originalPrice: 1790,
    minQty: 4,
    category: "co-ord-sets",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
    ],
    codAvailable: true,
    description: "High fashion Indo-Western fusion set comprising asymmetric high-low tunic and pleated dhoti pants.",
    workType: "Zari Highlights & Draped Silhouette",
    stitchType: "Fully Stitched",
    sizeOptions: ["M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.7,
    reviewsCount: 16
  }
];

export const CATEGORIES = [
  { name: "Sarees", slug: "sarees", count: "1200+ Designs", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600" },
  { name: "Kurtis", slug: "kurtis", count: "850+ Designs", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600" },
  { name: "Salwar Kameez", slug: "salwar-kameez", count: "950+ Designs", image: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=600" },
  { name: "Mens Wear", slug: "mens-wear", count: "400+ Designs", image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=600" },
  { name: "Co-ord Sets", slug: "co-ord-sets", count: "300+ Designs", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600" },
  { name: "Dress Material", slug: "dress-material", count: "650+ Designs", image: "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=600" },
];

export const BUSINESS_DETAILS = {
  name: "Ankur Priya Textile",
  tagline: "India's Trusted Wholesale Ethnic Wear Destination",
  location: "Textile Market Hub, Surat & Jaipur, India",
  phone: "+91 98765 43210",
  email: "ankurpriya@textile.com",
  whatsapp: "+919876543210",
  whatsappGroupUrl: "https://chat.whatsapp.com/demo-group-link",
  address: "Plot No. 42-45, Ring Road Wholesale Textile Complex, Surat, Gujarat - 395002, India",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    pinterest: "https://pinterest.com",
    twitter: "https://twitter.com",
  }
};
