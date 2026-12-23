export const IMG = {
  goldChainNecklace:
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
  goldPendant:
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
  goldEarrings:
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
  statementRings:
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
  goldCuff:
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
  luxeJewelrySet:
    'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
  designerHandbag:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
  tanCrossbody:
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  editorialModelGold:
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80',
  curatedCollection:
    'https://images.unsplash.com/photo-1566977744263-79e677f4e7cf?auto=format&fit=crop&w=800&q=80',
  fashionEditorial:
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
  officeStyleLook:
    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
  fineJewelryCloseup:
    'https://images.pexels.com/photos/8182311/pexels-photo-8182311.jpeg?auto=compress&cs=tinysrgb&w=800',
  goldDiamondBracelet:
    'https://images.pexels.com/photos/8891958/pexels-photo-8891958.jpeg?auto=compress&cs=tinysrgb&w=800',
  goldFlatlay:
    'https://images.pexels.com/photos/13040952/pexels-photo-13040952.jpeg?auto=compress&cs=tinysrgb&w=800',
  ringsDuo:
    'https://images.pexels.com/photos/94843/pexels-photo-94843.jpeg?auto=compress&cs=tinysrgb&w=800',
  brownLeatherBag:
    'https://images.pexels.com/photos/157888/pexels-photo-157888.jpeg?auto=compress&cs=tinysrgb&w=800',
  womanGoldEarrings:
    'https://images.pexels.com/photos/7500034/pexels-photo-7500034.jpeg?auto=compress&cs=tinysrgb&w=800',
};

export const ANNOUNCEMENTS = [
  'Buy Any 3 Items & Get Additional 10% OFF',
  '5% Additional OFF On Prepaid Orders',
  'Buy Items Worth ₹1,499 & Get FLAT 15% OFF',
  'Buy Any 5 Items & Get Additional 20% OFF',
  'Buy 3, PAY for 2 — Exclusive Offer for Demi-Fine Jewelry',
];

export const NAV_ITEMS = [
  { label: 'Home', href: '/#top' },
  {
    label: 'Shop',
    href: '/#bestsellers',
    children: ['Best Sellers', 'Under ₹399', 'Under ₹599', 'Under ₹899', 'Evora Bundle'],
  },
  {
    label: 'Jewellery',
    href: '/#demi-fine',
    children: ['Western', 'Ethnic Fusion', 'Traditional', 'Demi Fine', 'Combos'],
  },
  {
    label: 'Bags',
    href: '/#sling-bags',
    children: [
      'Handbags',
      'Sling Bags',
      'Tote Bags',
      'Shoulder Bags',
      'Vegan Leather Bags',
      'Crochet Bags',
    ],
  },
  { label: 'Collections', href: '/#collections' },
  { label: 'About Evora', href: '/#brand-story' },
];

export const QUICK_TABS = [
  { label: 'All', href: '#bestsellers' },
  { label: 'Jewellery', href: '#demi-fine' },
  { label: 'Bags', href: '#sling-bags' },
  { label: 'New Drops', href: '#new-drops' },
  { label: 'Bundles', href: '#style-bundles' },
];

export const TRENDING_SEARCHES = [
  'Jewellery',
  'Bags',
  'Belts',
  'Jackets',
  'Earrings',
  'Necklace',
  'Bangles & Bracelets',
  'Rings',
  'Jewelry Sets',
];

export const HERO_SLIDES = [
  {
    id: 1,
    pill: 'New In',
    title: 'Everyday Luxe Essentials',
    subtitle: 'Discover anti-tarnish demi-fine jewellery & artisan bags crafted for effortless style.',
    cta: 'Shop Now',
    href: '#bestsellers',
    image: IMG.editorialModelGold,
  },
  {
    id: 2,
    pill: 'Buy 2 Get 1 Free',
    title: '18K Gold Demi-Fine Edit',
    subtitle: 'Water-resistant, hypoallergenic pieces designed to stay radiant from desk to dinner.',
    cta: 'Explore Demi-Fine',
    href: '#demi-fine',
    image: IMG.womanGoldEarrings,
  },
  {
    id: 3,
    pill: 'Flat 15% Off',
    title: 'Sling Bags & Carryalls',
    subtitle: 'Structured leather crossbodies and handcrafted slings made for modern wardrobes.',
    cta: 'Shop Bags',
    href: '#sling-bags',
    image: IMG.fashionEditorial,
  },
];

export const HERO_MARQUEE_ITEMS = [
  'Free Shipping Above ₹499',
  'Cash on Delivery Available',
  '7-Day Easy Returns',
  '100% Secure Payments',
  'Anti Tarnish Jewelry',
  'Water Resistant Jewelry',
  'Premium Quality Bags',
  'Trusted by Happy Customers',
];

export const CATEGORY_CIRCLES = [
  { name: 'Most Loved', href: '#bestsellers', image: IMG.goldChainNecklace },
  { name: 'Western', href: '#bestsellers', image: IMG.goldEarrings },
  { name: 'New Drops', href: '#new-drops', image: IMG.luxeJewelrySet },
  { name: 'Earrings', href: '#demi-fine', image: IMG.womanGoldEarrings },
  { name: 'Rings', href: '#new-drops', image: IMG.statementRings },
  { name: 'Necklaces', href: '#demi-fine', image: IMG.goldPendant },
  { name: 'Bracelets', href: '#bestsellers', image: IMG.goldCuff },
  { name: 'Demi Fine', href: '#demi-fine', image: IMG.fineJewelryCloseup },
  { name: 'Bags', href: '#sling-bags', image: IMG.designerHandbag },
  { name: 'Bundles', href: '#style-bundles', image: IMG.curatedCollection },
];

export const BESTSELLERS = [
  {
    id: 'golden-entwined-heart-ring-duo',
    name: 'Pack Of 2 Golden Entwined & Heart Ring Duo Combo',
    category: 'Rings',
    price: 499,
    mrp: 1049,
    rating: 4.9,
    reviewCount: 142,
    badge: 'Best Seller',
    image: IMG.statementRings,
    hoverImage: IMG.ringsDuo,
    gallery: [IMG.statementRings, IMG.ringsDuo, IMG.goldFlatlay],
    options: ['6', '7', '8', 'Free'],
    description:
      'A sleek duo of 18K gold-toned sculptural bands pairing an entwined infinity silhouette with a subtle heart accent. Lightweight, skin-friendly, and effortless to stack.',
  },
  {
    id: 'golden-chain-flower-spinning-necklace',
    name: 'Golden Chain Silver Flower Spinning Necklace',
    category: 'Necklaces',
    price: 1199,
    mrp: 2299,
    rating: 4.8,
    reviewCount: 98,
    badge: 'New In',
    image: IMG.goldChainNecklace,
    hoverImage: IMG.goldPendant,
    gallery: [IMG.goldChainNecklace, IMG.goldPendant, IMG.editorialModelGold],
    options: ['16"', '18"', '20"'],
    description:
      'Delicate gold-tone link chain topped with a kinetic floral medallion that catches the light with every move. Anti-tarnish coated for everyday wear.',
  },
  {
    id: 'colourful-floral-crochet-shoulder-bag',
    name: 'Colourful Floral Crochet Shoulder Bag',
    category: 'Bags',
    price: 949,
    mrp: 1999,
    rating: 4.9,
    reviewCount: 116,
    badge: 'Best Seller',
    image: IMG.designerHandbag,
    hoverImage: IMG.tanCrossbody,
    gallery: [IMG.designerHandbag, IMG.tanCrossbody, IMG.brownLeatherBag],
    options: ['One Size'],
    description:
      'Hand-finished statement shoulder bag with spacious interior lining and reinforced straps. Built to carry your phone, wallet, sunglasses, and daily essentials.',
  },
  {
    id: 'colourful-meenakari-bell-jhumka',
    name: 'Colourful Meenakari Bell Jhumka',
    category: 'Earrings',
    price: 279,
    mrp: 449,
    rating: 4.7,
    reviewCount: 204,
    badge: 'Best Seller',
    image: IMG.goldEarrings,
    hoverImage: IMG.womanGoldEarrings,
    gallery: [IMG.goldEarrings, IMG.womanGoldEarrings, IMG.fineJewelryCloseup],
    options: ['Gold', 'Antique'],
    description:
      'Featherlight bell jhumkas accented with hand-enamelled meenakari details and pearl drops. Comfortable enough for all-day festive celebrations.',
  },
  {
    id: 'woven-statement-cuff',
    name: 'Woven Statement Cuff',
    category: 'Bracelets',
    price: 499,
    mrp: 999,
    rating: 4.8,
    reviewCount: 87,
    badge: 'New In',
    image: IMG.goldCuff,
    hoverImage: IMG.goldDiamondBracelet,
    gallery: [IMG.goldCuff, IMG.goldDiamondBracelet, IMG.goldFlatlay],
    options: ['Gold', 'Silver'],
    description:
      'Open-back architectural woven cuff in high-polish gold plating. Adjustable fit that slips on cleanly over bare wrists or knit sleeves.',
  },
  {
    id: 'shimmery-heart-chain-necklace',
    name: 'Gold Tone Shimmery Heart Chain Necklace',
    category: 'Necklaces',
    price: 349,
    mrp: 699,
    rating: 4.9,
    reviewCount: 165,
    badge: 'Best Seller',
    image: IMG.goldPendant,
    hoverImage: IMG.goldChainNecklace,
    gallery: [IMG.goldPendant, IMG.goldChainNecklace, IMG.luxeJewelrySet],
    options: ['16"', '18"'],
    description:
      'Minimalist heart charm suspended on a fine diamond-cut chain. Designed to wear solo or layered with chunky links.',
  },
  {
    id: 'sunset-blush-crochet-bag',
    name: 'Sunset Blush Structured Bag',
    category: 'Bags',
    price: 899,
    mrp: 1899,
    rating: 4.8,
    reviewCount: 74,
    badge: 'New In',
    image: IMG.tanCrossbody,
    hoverImage: IMG.brownLeatherBag,
    gallery: [IMG.tanCrossbody, IMG.brownLeatherBag, IMG.designerHandbag],
    options: ['Tan', 'Blush'],
    description:
      'Clean-lined everyday crossbody bag with magnetic clasp closure, inner zip pocket, and adjustable shoulder strap.',
  },
  {
    id: 'turquoise-oval-pendant-necklace',
    name: 'Turquoise Oval Pendant Necklace - 18K Gold Plated',
    category: 'Demi-Fine',
    price: 949,
    mrp: 1799,
    rating: 4.9,
    reviewCount: 112,
    badge: '18K Plated',
    image: IMG.luxeJewelrySet,
    hoverImage: IMG.fineJewelryCloseup,
    gallery: [IMG.luxeJewelrySet, IMG.fineJewelryCloseup, IMG.goldPendant],
    options: ['16"', '18"'],
    description:
      '18K gold-plated stainless steel pendant featuring a luminous cabochon stone. Water-resistant, sweat-proof, and hypoallergenic.',
  },
];

export const TRUST_BADGES = [
  { title: 'Free Shipping', subtitle: 'Above ₹499', icon: 'truck' },
  { title: 'COD Available', subtitle: 'Easy payments', icon: 'cash' },
  { title: 'Premium Quality', subtitle: 'Luxury finish', icon: 'gem' },
  { title: 'Secure Checkout', subtitle: '100% secure', icon: 'shield' },
  { title: 'Easy Returns', subtitle: 'Hassle free', icon: 'return' },
];

export const DEMI_FINE_PRODUCTS = [
  {
    id: 'golden-star-studs-18k',
    name: 'Golden Star Studs - 18K Gold Plated',
    category: 'Demi-Fine',
    price: 949,
    mrp: 1799,
    rating: 4.9,
    reviewCount: 134,
    badge: '18K Plated',
    image: IMG.womanGoldEarrings,
    hoverImage: IMG.goldEarrings,
    gallery: [IMG.womanGoldEarrings, IMG.goldEarrings, IMG.fineJewelryCloseup],
    options: ['Gold', 'Rose'],
    description:
      'Sculpted star studs crafted in 316L stainless steel with thick 18K gold PVD plating. Shower-safe and featherlight for daily wear.',
  },
  {
    id: 'small-pearl-drop-hoop-earrings',
    name: 'Small Pearl Drop Hoop Earrings - 18K Gold Plated',
    category: 'Demi-Fine',
    price: 799,
    mrp: 1799,
    rating: 4.8,
    reviewCount: 189,
    badge: 'Best Seller',
    image: IMG.fineJewelryCloseup,
    hoverImage: IMG.goldEarrings,
    gallery: [IMG.fineJewelryCloseup, IMG.goldEarrings, IMG.editorialModelGold],
    options: ['Gold', 'Pearl'],
    description:
      'Huggie hoops finished with detachable freshwater-inspired pearl drops — wear them two ways for office or evening.',
  },
  {
    id: 'radiant-rose-vine-hoops',
    name: 'Radiant Rose Vine Hoops - 18K Gold Plated',
    category: 'Demi-Fine',
    price: 1299,
    mrp: 2399,
    rating: 4.9,
    reviewCount: 76,
    badge: 'New In',
    image: IMG.goldEarrings,
    hoverImage: IMG.fineJewelryCloseup,
    gallery: [IMG.goldEarrings, IMG.fineJewelryCloseup, IMG.womanGoldEarrings],
    options: ['Gold', 'Rose'],
    description:
      'Organic vine-textured hoops that frame the face with a soft mirror finish. Anti-tarnish and nickel-free.',
  },
  {
    id: 'silver-heart-beaded-chain-necklace',
    name: 'Silver Heart Beaded Chain Necklace - Rhodium Plated',
    category: 'Demi-Fine',
    price: 899,
    mrp: 1999,
    rating: 4.8,
    reviewCount: 91,
    badge: 'Rhodium',
    image: IMG.curatedCollection,
    hoverImage: IMG.goldPendant,
    gallery: [IMG.curatedCollection, IMG.goldPendant, IMG.goldChainNecklace],
    options: ['Silver', 'Gold'],
    description:
      'Fine satellite-beaded chain with a polished heart pendant in tarnish-resistant rhodium finish.',
  },
];

export const NEW_DROPS = [
  {
    id: 'golden-heritage-ghungroo-ring',
    name: 'Golden Heritage Ghungroo Ring',
    category: 'New Drops',
    price: 529,
    mrp: 999,
    rating: 4.8,
    reviewCount: 54,
    badge: 'New In',
    image: IMG.ringsDuo,
    hoverImage: IMG.statementRings,
    gallery: [IMG.ringsDuo, IMG.statementRings, IMG.goldFlatlay],
    options: ['Adjustable'],
    description:
      'Artisanal ghungroo-edged statement ring with an adjustable open band for effortless festive styling.',
  },
  {
    id: 'emerald-silver-petal-kundan-ring',
    name: 'Emerald & Silver Petal Kundan Ring',
    category: 'New Drops',
    price: 599,
    mrp: 1099,
    rating: 4.9,
    reviewCount: 63,
    badge: 'New In',
    image: IMG.statementRings,
    hoverImage: IMG.fineJewelryCloseup,
    gallery: [IMG.statementRings, IMG.fineJewelryCloseup, IMG.ringsDuo],
    options: ['Adjustable'],
    description:
      'Floral kundan centerpiece framed by emerald-toned enamel petals. Hand-set for festive and wedding wear.',
  },
  {
    id: 'peach-kundan-necklace-set',
    name: 'Peach Kundan Necklace and Earring Set',
    category: 'New Drops',
    price: 849,
    mrp: 1799,
    rating: 4.9,
    reviewCount: 82,
    badge: 'Set',
    image: IMG.luxeJewelrySet,
    hoverImage: IMG.goldChainNecklace,
    gallery: [IMG.luxeJewelrySet, IMG.goldChainNecklace, IMG.editorialModelGold],
    options: ['One Size'],
    description:
      'Coordinated pastel kundan choker and matching drop earrings crafted for effortless ethnic-fusion elegance.',
  },
  {
    id: 'ruby-green-lotus-dangle-earrings',
    name: 'Ruby Green Lotus Dangle Earrings',
    category: 'New Drops',
    price: 599,
    mrp: 1099,
    rating: 4.8,
    reviewCount: 49,
    badge: 'New In',
    image: IMG.goldFlatlay,
    hoverImage: IMG.womanGoldEarrings,
    gallery: [IMG.goldFlatlay, IMG.womanGoldEarrings, IMG.goldEarrings],
    options: ['Gold'],
    description:
      'Sculpted lotus-motif dangles with ruby and emerald highlights. Lightweight post-back closure.',
  },
];

export const SLING_BAGS = [
  {
    id: 'indigo-azure-crochet-sling-bag',
    name: 'Indigo Azure Crochet Sling Bag',
    category: 'Bags',
    price: 949,
    mrp: 1999,
    rating: 4.9,
    reviewCount: 108,
    badge: 'Best Seller',
    image: IMG.designerHandbag,
    hoverImage: IMG.brownLeatherBag,
    gallery: [IMG.designerHandbag, IMG.brownLeatherBag, IMG.tanCrossbody],
    options: ['One Size'],
    description:
      'Artisan-textured everyday sling bag with lined interior and zip closure. Pairs seamlessly with denim and linen.',
  },
  {
    id: 'tan-hexagonal-crossbody-bag',
    name: 'Tan Hexagonal Crossbody Bag',
    category: 'Bags',
    price: 1249,
    mrp: 2499,
    rating: 4.9,
    reviewCount: 94,
    badge: 'New In',
    image: IMG.tanCrossbody,
    hoverImage: IMG.designerHandbag,
    gallery: [IMG.tanCrossbody, IMG.designerHandbag, IMG.brownLeatherBag],
    options: ['Tan', 'Mocha'],
    description:
      'Structured vegan-leather crossbody featuring crisp brushed-gold hardware and a detachable strap.',
  },
  {
    id: 'burgundy-structured-crossbody-bag',
    name: 'Burgundy Structured Crossbody Bag',
    category: 'Bags',
    price: 1099,
    mrp: 2499,
    rating: 4.8,
    reviewCount: 67,
    badge: 'Trending',
    image: IMG.brownLeatherBag,
    hoverImage: IMG.tanCrossbody,
    gallery: [IMG.brownLeatherBag, IMG.tanCrossbody, IMG.designerHandbag],
    options: ['Espresso', 'Tan'],
    description:
      'Compact yet roomy structured silhouette with twin compartments and smooth magnetic flap.',
  },
  {
    id: 'everyday-minimal-tote-bag',
    name: 'Everyday Minimal Work Tote Bag',
    category: 'Bags',
    price: 1149,
    mrp: 2299,
    rating: 4.9,
    reviewCount: 121,
    badge: 'Best Seller',
    image: IMG.officeStyleLook,
    hoverImage: IMG.designerHandbag,
    gallery: [IMG.officeStyleLook, IMG.designerHandbag, IMG.tanCrossbody],
    options: ['Sage', 'Black'],
    description:
      'Polished commuter tote designed for laptops, notebooks, and daily essentials without losing structure.',
  },
];

export const STYLE_BUNDLES = [
  {
    id: 'out-of-the-blue-bundle',
    name: 'Out Of The Blue Bundle',
    category: 'Bundles',
    price: 449,
    mrp: 899,
    rating: 4.9,
    reviewCount: 156,
    badge: '50% Off',
    image: IMG.curatedCollection,
    hoverImage: IMG.luxeJewelrySet,
    gallery: [IMG.curatedCollection, IMG.luxeJewelrySet, IMG.goldFlatlay],
    options: ['3-Piece Set'],
    description:
      'Stylist-curated 3-piece matching jewellery bundle built for effortless layering and maximum savings.',
  },
  {
    id: 'radiance-redefined-glam-bundle',
    name: 'Radiance Redefined Glam Bundle',
    category: 'Bundles',
    price: 349,
    mrp: 799,
    rating: 4.8,
    reviewCount: 129,
    badge: '56% Off',
    image: IMG.goldDiamondBracelet,
    hoverImage: IMG.goldCuff,
    gallery: [IMG.goldDiamondBracelet, IMG.goldCuff, IMG.goldChainNecklace],
    options: ['3-Piece Set'],
    description:
      'High-shine party-ready combo combining statement earrings, cuff bracelet, and delicate chain.',
  },
  {
    id: 'lilac-pearl-orchid-bundle',
    name: 'Lilac Pearl Orchid Bundle',
    category: 'Bundles',
    price: 449,
    mrp: 899,
    rating: 4.9,
    reviewCount: 88,
    badge: '50% Off',
    image: IMG.fineJewelryCloseup,
    hoverImage: IMG.goldPendant,
    gallery: [IMG.fineJewelryCloseup, IMG.goldPendant, IMG.womanGoldEarrings],
    options: ['3-Piece Set'],
    description:
      'Soft pearl-accented essentials curated for brunch dates, gifting, and minimalist everyday outfits.',
  },
  {
    id: 'enchanted-pearl-elegance-bundle',
    name: 'Enchanted Pearl Elegance Bundle',
    category: 'Bundles',
    price: 429,
    mrp: 849,
    rating: 4.9,
    reviewCount: 103,
    badge: '49% Off',
    image: IMG.goldFlatlay,
    hoverImage: IMG.statementRings,
    gallery: [IMG.goldFlatlay, IMG.statementRings, IMG.curatedCollection],
    options: ['3-Piece Set'],
    description:
      'Timeless pearl and gold stack curated to transition smoothly from workday tailoring to evening dinners.',
  },
];

export const ALL_PRODUCTS = [
  ...BESTSELLERS,
  ...DEMI_FINE_PRODUCTS,
  ...NEW_DROPS,
  ...SLING_BAGS,
  ...STYLE_BUNDLES,
];

export function getProductById(id) {
  return ALL_PRODUCTS.find((p) => p.id === id) || ALL_PRODUCTS[0];
}

export const SHOP_BY_VIBE = [
  {
    id: 'vibe-1',
    title: 'SLEEK & MINIMAL',
    subtitle: 'Effortless gold & pearl layers',
    image: IMG.editorialModelGold,
    productIds: ['small-pearl-drop-hoop-earrings', 'woven-statement-cuff', 'shimmery-heart-chain-necklace'],
  },
  {
    id: 'vibe-2',
    title: 'PARTY MODE ON',
    subtitle: 'Statement shine after dark',
    image: IMG.fashionEditorial,
    productIds: ['golden-chain-flower-spinning-necklace', 'radiant-rose-vine-hoops', 'golden-entwined-heart-ring-duo'],
  },
  {
    id: 'vibe-3',
    title: 'YOUR 9 TO 5 EDIT',
    subtitle: 'Polished bags & everyday luxe',
    image: IMG.officeStyleLook,
    productIds: ['tan-hexagonal-crossbody-bag', 'golden-star-studs-18k', 'everyday-minimal-tote-bag'],
  },
  {
    id: 'vibe-4',
    title: 'DESI WITH DRAMA',
    subtitle: 'Festive kundan & heritage silhouettes',
    image: IMG.womanGoldEarrings,
    productIds: ['peach-kundan-necklace-set', 'golden-heritage-ghungroo-ring', 'colourful-meenakari-bell-jhumka'],
  },
];

export const TRENDING_REELS = [
  { id: 'reel-1', productId: 'indigo-azure-crochet-sling-bag', image: IMG.designerHandbag },
  { id: 'reel-2', productId: 'colourful-meenakari-bell-jhumka', image: IMG.womanGoldEarrings },
  { id: 'reel-3', productId: 'golden-chain-flower-spinning-necklace', image: IMG.editorialModelGold },
  { id: 'reel-4', productId: 'radiant-rose-vine-hoops', image: IMG.goldEarrings },
  { id: 'reel-5', productId: 'tan-hexagonal-crossbody-bag', image: IMG.tanCrossbody },
  { id: 'reel-6', productId: 'woven-statement-cuff', image: IMG.goldDiamondBracelet },
];

export const PRICE_DROP_TIERS = [
  { label: 'Under', price: '₹399', href: '#bestsellers' },
  { label: 'Under', price: '₹599', href: '#new-drops' },
  { label: 'Under', price: '₹699', href: '#sling-bags' },
  { label: 'Under', price: '₹899', href: '#demi-fine' },
];

export const BRAND_PILLARS = [
  { title: 'Styling Made Easy', description: 'Simple outfits elevated instantly with premium accessories.', icon: 'sparkle' },
  { title: 'Loved Across India', description: 'Trusted by customers nationwide with seamless delivery.', icon: 'heart' },
  { title: 'Premium Feel', description: 'Luxe-inspired designs crafted for everyday affordability.', icon: 'gem' },
  { title: 'Style Your Mood', description: 'Minimal, classy, bold or edgy — made for every vibe.', icon: 'star' },
  { title: 'Easy & Secure Checkout', description: 'Smooth, fast and secure shopping experience every time.', icon: 'shield' },
];

export const CUSTOMER_REVIEWS = [
  {
    name: 'Shreeja Datta',
    item: 'Woven Statement Cuff',
    rating: 5,
    photo: IMG.goldCuff,
    quote:
      'Really liked this bracelet set. It looks simple but very pretty, comfortable to wear and goes well with almost everything.',
  },
  {
    name: 'Isha Kapoor',
    item: 'Golden Star Studs',
    rating: 5,
    photo: IMG.goldEarrings,
    quote:
      'The delivery was smooth and the product looked exactly like the pictures. That rarely happens these days. Very satisfied.',
  },
  {
    name: 'Reetu Jha',
    item: 'Gold Diamond Bracelet',
    rating: 5,
    photo: IMG.goldDiamondBracelet,
    quote:
      'Looks even better in person. Comfortable to wear and perfect for both casual and traditional outfits.',
  },
  {
    name: 'Tanvi Singh',
    item: 'Pearl Drop Hoops',
    rating: 5,
    photo: IMG.fineJewelryCloseup,
    quote:
      "The accessories don't look cheap or overdone. Classy and modern—perfect for both everyday wear and special occasions.",
  },
  {
    name: 'Aishwarya K',
    item: 'Tan Crossbody Bag',
    rating: 5,
    photo: IMG.tanCrossbody,
    quote:
      "Stylish and super practical. I've been using it daily for office and it still looks brand new.",
  },
];

export const COLLECTIONS_CAROUSEL = [
  { name: 'Meenakari Collection', tagline: 'Handcrafted festive charm', image: IMG.luxeJewelrySet },
  { name: 'Oxidised Classics', tagline: 'Timeless statement silhouettes', image: IMG.womanGoldEarrings },
  { name: 'Gold Hoops', tagline: 'Everyday 18K gold-plated icons', image: IMG.goldEarrings },
  { name: 'Statement Rings', tagline: 'Stackable bands & solitaires', image: IMG.statementRings },
];

export const MEDIA_COVERAGE = [
  { outlet: 'KaroStartup', headline: 'ELITE FASHION BRANDS OF INDIA' },
  { outlet: 'Business Upturn', headline: 'AFFORDABLE LUXURY EMERGES AS FASTEST GROWING TREND' },
  { outlet: 'The Eastern Herald', headline: "GROWING TRENDS IN INDIA'S FASHION ACCESSORIES" },
  { outlet: 'India Shorts', headline: 'WONDER WOMEN ENTREPRENEURS OF INDIA' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'QUICK LINKS',
    links: ['New Arrivals', 'Bestsellers', 'Bags', 'Earrings', 'Necklaces', 'Bracelets', 'Rings', 'Gift Card'],
  },
  {
    title: 'CUSTOMER SUPPORT',
    links: ['Terms & Conditions', 'Privacy Policy', 'Shipping Policy', 'Return & Refund Policy', "FAQ's", 'Track Order', 'Contact Us'],
  },
  {
    title: 'ABOUT EVORA',
    links: ['Our Story', 'Join Us', 'Influencer Collab', 'Affiliate Program', 'Careers', 'Blogs', 'Press'],
  },
];

export const FOOTER_ACCORDIONS = [
  {
    title: 'SHOP BY CATEGORY',
    links: ['Statement Pearl Earrings', 'Crochet Bags', 'Vegan Leather Bags', 'Hoops', 'Anti Tarnish Jewelry', 'Western Jewelry'],
  },
  {
    title: 'SHOP BY STYLE',
    links: ['Minimal Jewelry', 'Party Accessories', 'Everyday Jewelry', 'Office Wear Accessories', 'Layering Necklaces'],
  },
];
