export const CATEGORIES = [
  'All',
  'Vegetable Seeds',
  'Fruit Seeds',
  'Flower Seeds',
  'Herb Seeds',
  'Organic Seeds',
  'Gardening Seeds',
];

export const PACKET_SIZES = ['10g', '25g', '50g', '100g'];

export const SIZE_MULTIPLIERS = {
  '10g': 1,
  '25g': 2.1,
  '50g': 3.8,
  '100g': 6.9,
};

export const products = [
  // Vegetable Seeds
  {
    id: 'veg-tomato',
    name: 'Heirloom Roma Tomato Seeds',
    category: 'Vegetable Seeds',
    description:
      'High-germination determinant tomato variety producing firm, flesh-rich crimson fruits ideal for Indian home gardens and sauces.',
    basePrice: 89,
    rating: 4.8,
    reviews: 214,
    featured: true,
    germinationRate: '92%',
    season: 'All Season',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-chilli',
    name: 'Guntur Hot Chilli Seeds',
    category: 'Vegetable Seeds',
    description:
      'Fiery, aromatic green-to-red chillies with heavy fruiting clusters. Thrives in pots, grow bags, and raised beds.',
    basePrice: 75,
    rating: 4.7,
    reviews: 168,
    featured: true,
    germinationRate: '89%',
    season: 'Summer & Monsoon',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-brinjal',
    name: 'Purple Long Brinjal Seeds',
    category: 'Vegetable Seeds',
    description:
      'Tender, glossy deep-purple eggplants with minimal seeds and sweet flesh. Resistant to common wilt.',
    basePrice: 79,
    rating: 4.6,
    reviews: 132,
    featured: false,
    germinationRate: '90%',
    season: 'All Season',
    sowingDepth: '1 cm',
    image:
      'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-okra',
    name: 'Emerald Bhindi (Okra) Seeds',
    category: 'Vegetable Seeds',
    description:
      'Fast-growing, tender dark-green okra pods that stay crisp. Ready for first harvest in just 45–50 days.',
    basePrice: 69,
    rating: 4.8,
    reviews: 195,
    featured: true,
    germinationRate: '94%',
    season: 'Summer & Rainy',
    sowingDepth: '1.5 cm',
    image:
      'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-spinach',
    name: 'Desi Palak (Spinach) Seeds',
    category: 'Vegetable Seeds',
    description:
      'Iron-rich, broad-leafed desi spinach with rapid regrowth after every cut. Ideal for balcony planters.',
    basePrice: 59,
    rating: 4.9,
    reviews: 276,
    featured: false,
    germinationRate: '95%',
    season: 'Winter & Mild',
    sowingDepth: '1 cm',
    image:
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'veg-cucumber',
    name: 'Crisp Green Cucumber Seeds',
    category: 'Vegetable Seeds',
    description:
      'Refreshing, burpless cucumbers with thin skin and zero bitterness. Great for trellising in small spaces.',
    basePrice: 85,
    rating: 4.7,
    reviews: 141,
    featured: false,
    germinationRate: '91%',
    season: 'Summer & Monsoon',
    sowingDepth: '1.5 cm',
    image:
      'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80',
  },

  // Fruit Seeds
  {
    id: 'fruit-watermelon',
    name: 'Sugar Baby Watermelon Seeds',
    category: 'Fruit Seeds',
    description:
      'Sweet, deep-red, crisp flesh in compact 3–4 kg fruits. Vigorous vines suited for warm sunny terraces.',
    basePrice: 119,
    rating: 4.8,
    reviews: 154,
    featured: true,
    germinationRate: '90%',
    season: 'Summer',
    sowingDepth: '2 cm',
    image:
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fruit-papaya',
    name: 'Red Lady Papaya Seeds',
    category: 'Fruit Seeds',
    description:
      'Early-bearing dwarf papaya producing sweet, aromatic orange-red fruits within 9 months of transplanting.',
    basePrice: 149,
    rating: 4.7,
    reviews: 118,
    featured: false,
    germinationRate: '86%',
    season: 'All Season',
    sowingDepth: '1 cm',
    image:
      'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fruit-muskmelon',
    name: 'Golden Honey Muskmelon Seeds',
    category: 'Fruit Seeds',
    description:
      'Fragrant, netted-skin cantaloupe with juicy honey-sweet orange flesh. High sugar content and reliable yield.',
    basePrice: 109,
    rating: 4.6,
    reviews: 92,
    featured: false,
    germinationRate: '88%',
    season: 'Summer',
    sowingDepth: '1.5 cm',
    image:
      'https://images.unsplash.com/photo-1571575173700-afb9492e6a50?auto=format&fit=crop&w=800&q=80',
  },

  // Flower Seeds
  {
    id: 'flower-sunflower',
    name: 'Giant Golden Sunflower Seeds',
    category: 'Flower Seeds',
    description:
      'Bold, radiant golden-yellow blooms that attract bees and pollinators. Easy to grow from direct sowing.',
    basePrice: 95,
    rating: 4.9,
    reviews: 310,
    featured: true,
    germinationRate: '94%',
    season: 'All Season',
    sowingDepth: '1.5 cm',
    image:
      'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'flower-marigold',
    name: 'African Orange Marigold Seeds',
    category: 'Flower Seeds',
    description:
      'Dense, vibrant marigold pom-poms that naturally repel garden pests while brightening borders and pots.',
    basePrice: 65,
    rating: 4.8,
    reviews: 229,
    featured: false,
    germinationRate: '92%',
    season: 'All Season',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'flower-zinnia',
    name: 'Dahlia-Flowered Zinnia Mix',
    category: 'Flower Seeds',
    description:
      'Long-lasting, multi-colored double blooms in coral, magenta, and gold. Ideal for cut-flower gardens.',
    basePrice: 89,
    rating: 4.7,
    reviews: 105,
    featured: false,
    germinationRate: '90%',
    season: 'Summer & Monsoon',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'flower-rose',
    name: 'Miniature Bush Rose Seeds',
    category: 'Flower Seeds',
    description:
      'Fragrant, compact rose bushes suited for sunny balconies and terracotta pots. Cold-stratified for better sprouting.',
    basePrice: 139,
    rating: 4.5,
    reviews: 87,
    featured: false,
    germinationRate: '80%',
    season: 'Winter & Spring',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=800&q=80',
  },

  // Herb Seeds
  {
    id: 'herb-coriander',
    name: 'Aromatic Desi Coriander Seeds',
    category: 'Herb Seeds',
    description:
      'Slow-bolting, intensely fragrant dhania leaves for daily kitchen harvests. Split-seed processed for fast germination.',
    basePrice: 55,
    rating: 4.9,
    reviews: 342,
    featured: true,
    germinationRate: '93%',
    season: 'All Season',
    sowingDepth: '1 cm',
    image:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'herb-basil',
    name: 'Sweet Italian Basil Seeds',
    category: 'Herb Seeds',
    description:
      'Lush, aromatic broad leaves perfect for pesto, pasta, and herbal teas. Thrives on sunny kitchen windowsills.',
    basePrice: 79,
    rating: 4.8,
    reviews: 186,
    featured: false,
    germinationRate: '91%',
    season: 'Summer & Monsoon',
    sowingDepth: '0.3 cm',
    image:
      'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'herb-mint',
    name: 'Cooling Peppermint (Pudina) Seeds',
    category: 'Herb Seeds',
    description:
      'Refreshing, high-essential-oil mint variety for chutneys, mojitos, and soothing infusions.',
    basePrice: 69,
    rating: 4.7,
    reviews: 164,
    featured: false,
    germinationRate: '85%',
    season: 'All Season',
    sowingDepth: '0.2 cm',
    image:
      'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=800&q=80',
  },

  // Organic Seeds
  {
    id: 'org-beetroot',
    name: 'Certified Organic Beetroot Seeds',
    category: 'Organic Seeds',
    description:
      '100% chemical-free, non-GMO Detroit Dark Red beetroot seeds. Produces sweet, earthy roots and edible greens.',
    basePrice: 99,
    rating: 4.8,
    reviews: 128,
    featured: false,
    germinationRate: '91%',
    season: 'Winter & Mild',
    sowingDepth: '1.5 cm',
    image:
      'https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'org-carrot',
    name: 'Organic Nantes Carrot Seeds',
    category: 'Organic Seeds',
    description:
      'Untreated, heirloom sweet orange carrots with smooth cylindrical roots. Ideal for deep grow bags.',
    basePrice: 95,
    rating: 4.7,
    reviews: 112,
    featured: false,
    germinationRate: '89%',
    season: 'Winter',
    sowingDepth: '0.5 cm',
    image:
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80',
  },

  // Gardening Seeds
  {
    id: 'gar-microgreens',
    name: 'Superfood Microgreens Seed Mix',
    category: 'Gardening Seeds',
    description:
      'Curated blend of radish, mustard, and fenugreek seeds for 7-day indoor tray harvests packed with nutrients.',
    basePrice: 129,
    rating: 4.9,
    reviews: 204,
    featured: true,
    germinationRate: '96%',
    season: 'All Season (Indoor)',
    sowingDepth: 'Surface',
    image:
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gar-starter',
    name: 'Balcony Kitchen Garden Seed Pack',
    category: 'Gardening Seeds',
    description:
      'All-in-one beginner-friendly seed collection for urban terraces: quick-sprouting greens and compact veggies.',
    basePrice: 159,
    rating: 4.9,
    reviews: 248,
    featured: false,
    germinationRate: '93%',
    season: 'All Season',
    sowingDepth: '0.5 - 1 cm',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
  },
];

export function getPriceForSize(basePrice, size) {
  const multiplier = SIZE_MULTIPLIERS[size] || 1;
  return Math.round(basePrice * multiplier);
}
