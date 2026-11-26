import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'cat-skincare',
    slug: 'skincare',
    name: 'Skincare',
    tagline: 'Pure Radiance & Cellular Nourishment',
    description: 'Elevate your daily ritual with dermatologically perfected formulations, active botanical serums, and deeply restorative moisture complexes for luminous, timeless skin.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Sparkles',
    subcategories: [
      'Face Cleansers',
      'Face Wash',
      'Moisturisers',
      'Serums',
      'Sunscreens',
      'Toners',
      'Face Masks',
      'Exfoliators',
      'Eye Care',
      'Body Care'
    ]
  },
  {
    id: 'cat-cosmetics',
    slug: 'cosmetics',
    name: 'Cosmetics',
    tagline: 'Artistry, Pigment & Couture Finish',
    description: 'Unleash your creative expression with velvety complexion bases, saturated couture lip shades, and masterfully curated palettes formulated with micro-fine pigments.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Palette',
    subcategories: [
      'Foundation',
      'Concealer',
      'Lipstick',
      'Lip Gloss',
      'Mascara',
      'Eyeliner',
      'Eyeshadow',
      'Blush',
      'Highlighter',
      'Makeup Palettes'
    ]
  },
  {
    id: 'cat-haircare',
    slug: 'haircare',
    name: 'Haircare',
    tagline: 'Opulent Silk, Strength & Vitality',
    description: 'Experience salon-grade transformations with peptide-infused repair elixirs, organic botanical oils, and nourishing scalp therapies crafted for sublime luster and strength.',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Wind',
    subcategories: [
      'Shampoo',
      'Conditioner',
      'Hair Oils',
      'Hair Masks',
      'Hair Serums',
      'Hair Styling Products',
      'Hair Colour',
      'Hair Treatments',
      'Hair Brushes',
      'Hair Accessories'
    ]
  },
  {
    id: 'cat-perfumes',
    slug: 'perfumes',
    name: 'Perfumes',
    tagline: 'Haute Parfumerie & Olfactory Poetry',
    description: 'Captivate the senses with rare essences, Grasse blossoms, aged oud, and master blended extrait de parfum designed to evoke unforgettable emotional journeys.',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Feather',
    subcategories: [
      'Luxury Perfumes',
      'Eau de Parfum',
      'Eau de Toilette',
      'Body Mists',
      "Women's Fragrances",
      "Men's Fragrances",
      'Unisex Fragrances',
      'Perfume Gift Sets',
      'Premium Fragrance Collections'
    ]
  },
  {
    id: 'cat-salon-products',
    slug: 'salon-products',
    name: 'Salon Products',
    tagline: 'Master Stylist Formulas & Professional Systems',
    description: 'Equip your craft with backbar-exclusive botanical shampoos, molecular bonding treatments, precision hair color lines, and luxury clinical spa supplies.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Scissors',
    subcategories: [
      'Professional Hair Products',
      'Salon Shampoos',
      'Hair Styling Products',
      'Hair Colour Products',
      'Professional Skincare',
      'Salon Accessories',
      'Nail Care',
      'Professional Beauty Supplies'
    ]
  },
  {
    id: 'cat-beauty-tools',
    slug: 'beauty-tools',
    name: 'Beauty Tools',
    tagline: 'Ergonomic Precision & High-Tech Bio-Aesthetics',
    description: 'Elevate your skincare and styling routine with acoustic micro-vibration devices, ionic ceramic heat stylers, medical-grade LED therapy masks, and hand-finished Japanese steel tools.',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1000&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1800&auto=format&fit=crop',
    iconName: 'Zap',
    subcategories: [
      'Hair Dryers',
      'Hair Straighteners',
      'Curling Irons',
      'Facial Cleansing Brushes',
      'Makeup Brushes',
      'Beauty Blenders',
      'Facial Rollers',
      'LED Beauty Devices',
      'Manicure Tools',
      'Pedicure Tools'
    ]
  }
];
