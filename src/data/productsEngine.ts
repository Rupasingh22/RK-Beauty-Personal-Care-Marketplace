import type { Product, ProductReview, CategorySlug, FilterState } from '../types';
import { brands } from './brands';
import { categories } from './categories';

// Curated high-resolution imagery for each category and subcategory
const categoryImagePools: Record<CategorySlug, string[]> = {
  skincare: [
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1608248597359-255d496c148e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512290900672-1f413d7e5d8a?q=80&w=800&auto=format&fit=crop'
  ],
  cosmetics: [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503236823255-94609f598e71?q=80&w=800&auto=format&fit=crop'
  ],
  haircare: [
    'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522337094345-a044afc6d0d6?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=800&auto=format&fit=crop'
  ],
  perfumes: [
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop'
  ],
  'salon-products': [
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop'
  ],
  'beauty-tools': [
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop'
  ]
};

// Seeded pseudorandom generator for consistent deterministic data
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Category-specific subcategory title descriptors
const subcategoryProductDescriptors: Record<string, string[]> = {
  // Skincare
  'skincare::Face Cleansers': ['Cellular Gentle Cleansing Milk', 'Purifying Thermal Gel Cleanser', 'Enzyme Foaming Botanical Cleanser', 'Micellar Hydrating Oil Balm', 'Velvet Balancing Cleansing Cream'],
  'skincare::Face Wash': ['Deep Pore Clarifying Foam', 'Hydra-Infusion Amino Acid Face Wash', 'Gentle Soothing Botanical Gel', 'Radiance Micro-Exfoliating Wash', 'Centella Calming Pure Cleanser'],
  'skincare::Moisturisers': ['Intense Barrier Lipid Cream', 'Ultra-Rich Crème Hydratante', 'Hyaluronic Dew Gel Moisturiser', 'Age-Defying Peptide Silk Balm', 'Night Recovery Ceramide Emulsion'],
  'skincare::Serums': ['Cellular Repair Vitamin C Serum', 'Advanced Multi-Peptide Elixir', 'Bio-Placenta Renewal Essence', 'Hyaluronic Acid 2% B5 Complex', 'Niacinamide 10% Glow Concentrate'],
  'skincare::Sunscreens': ['Invisible Silk SPF 50+ Sun Fluid', 'Mineral Broad Spectrum UV Veil', 'Antioxidant Hydra Shield SPF 50', 'Velvet Matte Sun Gel PA++++', 'Ultra-Lightweight Daily UV Defense'],
  'skincare::Toners': ['Hydra-Plump Treatment Essence', 'Clarifying Glycolic Exfoliating Toner', 'Calming Rose Petal Infusion Toner', 'Pore Tightening BHA Balancing Tonic', 'Centella Asiatica Soothing Mist'],
  'skincare::Face Masks': ['Overnight Bio-Ferment Radiance Mask', 'French Kaolin Detoxifying Clay Mask', 'Pure Collagen Sheet Mask System', 'Gold Illuminating Hydrogel Treatment', 'Hydra-Burst Moisture Infusion Mask'],
  'skincare::Exfoliators': ['Micro-Dermabrasion Polishing Scrub', 'AHA 30% + BHA 2% Peeling Solution', 'Gentle Papaya Enzyme Peel', 'Radiance Lactic Acid Resurfacing Liquid', 'Bamboo Silica Face Polish'],
  'skincare::Eye Care': ['Multi-Recovery Eye Contour Concentrate', 'Peptide Dark Circle Brightening Cream', 'Caffeine 5% Depuffing Eye Serum', 'Golden Caviar Firming Eye Balm', 'Retinol Smooth Eye Renewal Fluid'],
  'skincare::Body Care': ['Nourishing Shea & Squalane Body Butter', 'AHA Smoothing Renewal Body Lotion', 'Firming Botanical Dry Body Oil', 'Luxe Satin Shimmering Dry Elixir', 'Exfoliating Coffee & Sugar Body Polish'],

  // Cosmetics
  'cosmetics::Foundation': ['Luminous Silk Weightless Foundation', 'Soft Matte Complete Coverage Liquid', 'Radiant Longwear Fluid Foundation', 'Velvet Skin Tint SPF 20', 'Hydro-Pure Moisture Foundation'],
  'cosmetics::Concealer': ['Radiant Creamy Flawless Concealer', 'Full Coverage Waterproof Camouflage', 'Brightening Serum Under-Eye Concealer', 'Soft Matte Complete Concealer Pot', 'Flex-Cover Multi-Action Concealer'],
  'cosmetics::Lipstick': ['Rouge Couture Velvet Matte Lipstick', 'Hydra-Shiny Satin Lip Color', 'Pure Lustre Moisture Cream Lipstick', 'High-Pigment Weightless Matte Lip', 'Iconic Silk Nude Lipstick'],
  'cosmetics::Lip Gloss': ['High-Shine Glass Lip Oil', 'Plumping Collagen Lip Gloss', 'Prismatic Shimmer Lip Glaze', 'Velvet Sheen Hydrating Gloss', 'Nectar Glow Lip Nourisher'],
  'cosmetics::Mascara': ['Lash Sculpting Volumizing Mascara', 'Panoramic Length & Curl Mascara', 'Extreme Lash Waterproof Formula', 'Dramatic Definition Black Mascara', 'Clean Fiber Lash Extension Mascara'],
  'cosmetics::Eyeliner': ['Precision Liquid Felt-Tip Eyeliner', 'Waterproof Gel Glide Kohl Pencil', 'Satin Smooth Dip-Ink Liquid Liner', 'Smudge-Proof Drama Gel Pot Liner', 'Micro-Fine Precision Brow & Eye Definer'],
  'cosmetics::Eyeshadow': ['Celestial Glow Single Eyeshadow', 'Velvet Silk Liquid Eye Shimmer', 'Chromatic Metallic Foil Eyeshadow', 'Matte Cream-To-Powder Eye Tint', 'Duo-Chrome Prismatic Eye Pigment'],
  'cosmetics::Blush': ['Soft Pinch Liquid Dewy Blush', 'Airbrush Satin Silk Powder Blush', 'Radiant Cheek & Lip Tint Cream', 'Mineral Multi-Tonal Radiant Blush', 'Luminous Marble Baked Blush'],
  'cosmetics::Highlighter': ['Diamond Starlight Liquid Highlighter', 'Ambient Soft Glow Highlighting Powder', 'Glazed Donut Illuminating Balm', 'Golden Champagne Highlighting Drops', 'Prismatic Pearl Glow Stick'],
  'cosmetics::Makeup Palettes': ['Master Artistry Eyeshadow Palette 18-Pan', 'Couture Sculpt & Contour Quad', 'Luminous Face & Cheek Wardrobe', 'Nude Elegance Essential Eye Palette', 'Gilded Sunset Highlighting Palette'],

  // Haircare
  'haircare::Shampoo': ['Bond Maintenance Fortifying Shampoo', 'Hydra-Nourishing Silk Shampoo', 'Scalp Clarifying Detox Shampoo', 'Purple Brass Neutralizing Shampoo', 'Volumizing Botanical Root Shampoo'],
  'haircare::Conditioner': ['Bond Smoothing Hydrating Conditioner', 'Weightless Moisture Silk Conditioner', 'Keratin Deep Repair Conditioner', 'Curl Moisture Defining Conditioner', 'Color Radiance Protecting Rinse'],
  'haircare::Hair Oils': ['Pure Argan Miracle Elixir Oil', 'Golden Lust Intensive Nourishing Oil', 'Weightless Gloss & Heat Protectant Oil', 'Honey Infused Organic Hair Elixir', 'Strengthening Rosemary Scalp & Hair Oil'],
  'haircare::Hair Masks': ['Deep Conditioning Restorative Butter Mask', 'Intensive Moisture Replenish Treatment', 'Molecular Bond Rebuilder Hair Mask', 'Caviar Anti-Aging Luxury Hair Masque', 'Detoxifying Sea Salt Scalp Scrub Mask'],
  'haircare::Hair Serums': ['Anti-Frizz Supernatural Glass Serum', 'Split End Mending Botanical Serum', 'Density Awakening Scalp Growth Serum', 'Nighttime Silk Pillow Hair Serum', 'Heat Defense 450°F Barrier Serum'],
  'haircare::Hair Styling Products': ['Dry Texturizing Finishing Spray', 'Flexible Hold Couture Hairspray', 'Sea Salt Beach Wave Texture Mist', 'Sculpting Smoothing Balm Crème', 'Curl Enhancing Defining Gelée'],
  'haircare::Hair Colour': ['Permanent Gloss Hair Color Creme', 'Demi-Permanent Vibrant Color Glaze', 'Conditioning Root Concealer Touch-Up', 'Tone & Shine Semi-Permanent Tint', 'Platinum Ice Bleaching System'],
  'haircare::Hair Treatments': ['Molecular Leave-In Repair Treatment', 'Acidic Bonding Cuticle Sealer Treatment', 'Peptide Scalp Stimulating Elixir', 'Anti-Breakage Keratin Infusion Fluid', 'Glossing Lamination Hair Glaze'],
  'haircare::Hair Brushes': ['Pneumatic Boar Bristle Paddle Brush', 'Ionic Ceramic Thermal Round Blowout Brush', 'Detangling Ultra-Flex Flexi-Bristle Brush', 'Scalp Massage & Stimulation Brush', 'Styling Wooden Sectioning Tail Comb'],
  'haircare::Hair Accessories': ['Pure Mulberry Silk Scrunchies Trio', 'Luxe Tortoise Acetate French Hair Claw', 'Couture Pearl Embellished Hair Pins', 'Gentle Heatless Silk Curling Ribbon Set', 'Gold-Plated Minimalist Hair Cuff'],

  // Perfumes
  'perfumes::Luxury Perfumes': ['Grand Imperial Extrait de Parfum 100ml', 'Royal Amber Couture Fragrance 75ml', 'Soleil d’Or Prestige Millésime 100ml', 'Midnight Velvet Nectar Pure Parfum', 'Oud Majestueux Sovereign Edition 100ml'],
  'perfumes::Eau de Parfum': ['Sensual Rose & Vanilla Eau de Parfum 50ml', 'Smoky Birch & Blackcurrant EdP 100ml', 'Golden Sandalwood & Cardamom EdP', 'Iris Sublime & Cashmere Eau de Parfum', 'Mediterranean Neroli & Fig EdP 100ml'],
  'perfumes::Eau de Toilette': ['Sparkling Citrus & Sea Salt EdT 100ml', 'Wild Blossom & Green Tea Eau de Toilette', 'Fresh Bergamot & Cedar Eau de Toilette', 'Dewy Peony & White Musk EdT 50ml', 'Vetiver Bloom Crisp Eau de Toilette'],
  'perfumes::Body Mists': ['All-Over Fragrance Refreshing Mist 150ml', 'Shimmering Golden Scented Body Mist', 'Velvet Amber Hair & Body Scent Veil', 'Pure Petal Hydrating Scent Mist', 'Tropical Coconut & Vanilla Body Breeze'],
  "perfumes::Women's Fragrances": ['Empress Blossom Couture EdP 90ml', 'Femme Sublime Floral Gourmand 100ml', 'Velvet Peony & Rich Praline 75ml', 'L’Amour Éternel Romantic EdP', 'Goddess Vanilla & Warm Amber 90ml'],
  "perfumes::Men's Fragrances": ['Noble Cedar & Smoked Vetiver EdP', 'Homme Sauvage Spicy Ambroxan 100ml', 'Bourbon Leather & Dark Spices EdP', 'Blue Cypress & Marine Minerals 100ml', 'Imperial Suede & Black Pepper 100ml'],
  'perfumes::Unisex Fragrances': ['Smoky Incense & White Suede EdP', 'Matcha Meditation & Green Fig 100ml', 'Aged Oak Barrel & Roasted Tonka EdP', 'Pristine Cotton & White Amber 100ml', 'Desert Nomad & Rare Cardamom 100ml'],
  'perfumes::Perfume Gift Sets': ['Prestige 3-Piece Eau de Parfum Discovery Wardrobe', 'Signature Fragrance & Scented Candle Coffret', 'Travel Atomizer & Refills Luxury Gift Set', 'Extrait de Parfum Collector Miniature Vault', 'Body Cream & Eau de Parfum Duo Coffret'],
  'perfumes::Premium Fragrance Collections': ['The Private Reserve Collection Flacon 250ml', 'Artisanal Grasse Blossom Pure Extract', 'Imperial High Jewelry Perfume Flacon', 'Rare Vintage Oud Heritage Decanter', 'The Master Perfumer Special Reserve Flacon'],

  // Salon Products
  'salon-products::Professional Hair Products': ['Metal Detoxifying Professional Salon Protocol', 'Clinical Backbar Chelating System 1000ml', 'Molecular Keratin Bonding Fluid 500ml', 'Salon Moisture Balance Concentrate 750ml', 'Fiber Clinix Tribond Salon System'],
  'salon-products::Salon Shampoos': ['Backbar Clarifying Pro Shampoo 1000ml', 'Color-Lock Sulfate-Free Salon Shampoo 1000ml', 'Intensive Reconstructing Backbar Shampoo 1L', 'Silver Platinum Anti-Yellow Salon Wash 1L', 'Scalp Therapy Balancing Pro Shampoo 1000ml'],
  'salon-products::Hair Styling Products': ['Maximum Hold Professional Hairspray 500ml', 'Backbar Heat Protectant Glaze 750ml', 'High-Definition Matte Pomade 250ml', 'Volumizing Root Lift Mousse 400ml', 'Salon High-Shine Polishing Serum 200ml'],
  'salon-products::Hair Colour Products': ['Professional Permanent Color Creme 60ml', 'Salon Developer Peroxide 20 Vol 1000ml', 'Multi-Technique Dust-Free Lightener Powder 500g', 'Acidic Liquid Demi-Permanent Toner 60ml', 'Pure Vibrant Direct Dye Pro Tube 90ml'],
  'salon-products::Professional Skincare': ['Clinical Glycolic 50% Chemical Peel 120ml', 'Professional Hyaluronic Ion Gel 500ml', 'Post-Treatment Calming Barrier Balm 250ml', 'Enzyme Peeling Backbar Powder 200g', 'Marine Collagen Mask Sheets Pro Pack (20x)'],
  'salon-products::Salon Accessories': ['Salon Silicone Mixing Bowl & Precision Brush Set', 'Professional Sectioning Alligator Clips (12-Pack)', 'Ergonomic Non-Slip Salon Tinting Apron', 'Chemical Resistant Nitrile Pro Gloves (100-Pack)', 'Microfiber Bleach-Safe Salon Towels (12-Pack)'],
  'salon-products::Nail Care': ['Professional UV/LED Gel Base & Top Coat Duo', 'Long-Wear Salon Gel Polish 15ml', 'Cuticle Conditioning Essential Oil 100ml', 'Nail Dehydrator & PH Bond Primer 60ml', 'Professional Acrylic Liquid Monomer 500ml'],
  'salon-products::Professional Beauty Supplies': ['Sterilization Autoclave Pouch Set (200-Count)', 'High-Grade Surgical Stainless Cuticle Nippers', 'Disposable Spa Bed Covers Rolls 100m', 'Salon Barbicide Disinfecting Jar & Solution', 'Professional Tint Weighing Digital Scale'],

  // Beauty Tools
  'beauty-tools::Hair Dryers': ['High-Speed Digital Supersonic Ionic Dryer 1600W', 'Professional Tourmaline Ceramic Salon Blow Dryer', 'Ultralight Compact Travel Hair Dryer 1875W', 'Brushless Motor High-Velocity Acoustic Dryer', 'Smart Heat Intelligent Sensor Blow Dryer'],
  'beauty-tools::Hair Straighteners': ['Flexing Copper Plate Cordless Styler', 'Titanium 1.25" Floating Plate Iron', 'Predictive Motion-Sensor Ceramic Straightener', 'Wet-To-Dry Steam Infusion Straightener', 'Wide Plate Keratin Smoothing Flat Iron 2"'],
  'beauty-tools::Curling Irons': ['Interchangeable Trio Barrel Curling Wand Set', 'Titanium 1.25" Spring Curling Iron', 'Automatic Rotating Deep Wave Styler', 'Tapered Clipless Ceramic Wand 1"', 'Triple Barrel Deep Ceramic Mermaid Waver'],
  'beauty-tools::Facial Cleansing Brushes': ['Smart Sonic Ultra-Hygienic Silicone Brush', 'Thermal Sonic Deep Pore Cleanser Device', 'Micro-Orbital Rotating Facial Brush System', 'Dual-Action Antibacterial Silicone Cleanser', 'Sonic Heated Face Cleansing & Massage Tool'],
  'beauty-tools::Makeup Brushes': ['Master 15-Piece Couture Makeup Brush Set', 'Airbrush Foundation Buffing Kabuki Brush', 'Precision Angled Contour & Sculpting Brush', 'Tapered Blending Eyeshadow Brush Trio', 'Handcrafted Japanese Goat-Hair Powder Brush'],
  'beauty-tools::Beauty Blenders': ['Edgeless Pro Teardrop Makeup Sponge Duo', 'Micro-Mini Precision Concealer Sponge (4-Pack)', 'Velvet Microfiber Blending Sponge Set', 'Ergonomic Beveled Complexion Sponge', 'Antibacterial Infused Marble Blender Sponge'],
  'beauty-tools::Facial Rollers': ['Genuine Nephrite Jade Dual-Sided Roller', 'Rose Quartz Lymphatic Sculpting Facial Roller', 'Cryo Ice Dual Stainless Steel Sculpting Globes', 'Textured Germanium Contouring Face Roller', '24K Gold Vibrating Beauty Bar Massager'],
  'beauty-tools::LED Beauty Devices': ['Medical-Grade Flexible Red & Infrared LED Mask', 'Targeted Blue Light Acne Clearing Pen', 'Contour Neck & Décolleté LED Rejuvenator', 'Full Spectrum 7-Color Photon Therapy Shield', 'Under-Eye LED Dark Circle Brightening Patches'],
  'beauty-tools::Manicure Tools': ['Precision Surgical Cuticle Nipper 1/2 Jaw', 'German Stainless Steel Fingernail Clipper Set', 'Nano Glass High-Shine Natural Nail Buffer', 'Dual-Ended Titanium Cuticle Pusher & Spoon', 'Professional 48W High-Speed UV/LED Nail Lamp'],
  'beauty-tools::Pedicure Tools': ['Rechargeable Electronic Waterproof Foot File', 'Stainless Steel Dual-Sided Callus Rasp', 'Ingrown Toenail Precision Podiatry Nipper', 'Hydrating Paraffin Wax Foot Bath System', 'Spa Pedicure Diamond Foot Buffing Paddle']
};

const shadeOptions = [
  { name: '01 Fair Porcelain', hex: '#F9EAE1' },
  { name: '02 Light Alabaster', hex: '#F4DFC8' },
  { name: '03 Warm Ivory', hex: '#EFC9A8' },
  { name: '04 Golden Sand', hex: '#DFB087' },
  { name: '05 Honey Beige', hex: '#CE9A6C' },
  { name: '06 Rich Chestnut', hex: '#A3683E' },
  { name: '07 Deep Amber', hex: '#774728' },
  { name: '08 Espresso Bronze', hex: '#482C1A' }
];

const cosmeticsVariants = [
  { id: 'v-1', name: 'Velvet Matte', value: 'Matte' },
  { id: 'v-2', name: 'Dewy Luminous', value: 'Dewy' },
  { id: 'v-3', name: 'Satin Silk', value: 'Satin' }
];

const perfumeSizes = ['30ml', '50ml', '100ml', '200ml Flacon'];
const standardSizes = ['50ml / 1.7 oz', '100ml / 3.4 oz', '200ml / 6.7 oz'];

// Build 50 unique products per brand (120 brands * 50 = 6,000 products)
function generateProducts(): Product[] {
  const products: Product[] = [];
  let globalIndex = 0;

  for (const brand of brands) {
    const category = categories.find((c) => c.slug === brand.categorySlug);
    const subcats = category ? category.subcategories : ['Essentials'];
    const imagePool = categoryImagePools[brand.categorySlug];

    for (let i = 0; i < 50; i++) {
      globalIndex++;
      const seed = globalIndex * 7919;
      const subcategory = subcats[i % subcats.length];
      const descriptorKey = `${brand.categorySlug}::${subcategory}`;
      const descriptorList = subcategoryProductDescriptors[descriptorKey] || ['Luxury Formula'];
      const descriptor = descriptorList[i % descriptorList.length];
      
      const productId = `rk-${brand.slug}-${(i + 1).toString().padStart(3, '0')}`;
      const productSlug = `${brand.slug}-${descriptor.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${i + 1}`;
      const productName = `${brand.name} ${descriptor} N°${(i + 1)}`;

      // Deterministic prices
      const basePrice = Math.floor(25 + pseudoRandom(seed) * 380);
      const discountRate = (i % 3 === 0) ? (10 + (Math.floor(pseudoRandom(seed + 1) * 6) * 5)) : 0;
      const regularPrice = basePrice;
      const discountedPrice = discountRate > 0 ? Math.round(regularPrice * (1 - discountRate / 100)) : regularPrice;
      
      const rating = Number((4.3 + pseudoRandom(seed + 2) * 0.7).toFixed(1));
      const reviewCount = Math.floor(18 + pseudoRandom(seed + 3) * 640);
      const stock = Math.floor(12 + pseudoRandom(seed + 4) * 120);

      const isBestseller = i < 8;
      const isNewArrival = i >= 40;
      const isFeatured = i % 10 === 0;

      // Select 2 images deterministically
      const img1 = imagePool[(i + globalIndex) % imagePool.length];
      const img2 = imagePool[(i + globalIndex + 1) % imagePool.length];

      // Build category-specific specifications
      const specifications: Record<string, string> = {};
      let ingredients = '';
      let usageInstructions = '';

      if (brand.categorySlug === 'skincare') {
        const skinTypes = ['All Skin Types, particularly Sensitive', 'Dry, Dehydrated & Normal Skin', 'Combination to Oily Complexions', 'Mature & Loss of Firmness Skin'];
        specifications['Skin Type'] = skinTypes[i % skinTypes.length];
        specifications['Product Quantity'] = standardSizes[i % standardSizes.length];
        specifications['Product Texture'] = ['Weightless Silky Emulsion', 'Velvety Rich Whipped Creme', 'Hydrating Dewy Fluid Gel', 'Cooling Micro-Essence Water'][i % 4];
        specifications['Target Concerns'] = ['Hydration & Barrier Repair', 'Fine Lines & Collagen Density', 'Uneven Tone & Radiance', 'Redness & Calming'][i % 4];
        specifications['Dermatologically Tested'] = 'Yes, Clinical Hypoallergenic Protocol';
        ingredients = 'Aqua/Water/Eau, Caprylic/Capric Triglyceride, Propanediol, Glycerin, Niacinamide, Sodium Hyaluronate (Multi-Molecular Complex), Squalane, Butyrospermum Parkii (Shea) Butter, Acetyl Hexapeptide-8, Camellia Sinensis (Green Tea) Leaf Extract, Tocopherol (Vitamin E), Phenoxyethanol, Ethylhexylglycerin.';
        usageInstructions = 'Dispense 2 to 3 pumps onto fingertips every morning and evening. Gently warm between palms and press upward onto cleansed face, neck, and décolleté in upward sweeping motions. Follow with daily SPF in the morning.';
      } else if (brand.categorySlug === 'cosmetics') {
        specifications['Finish'] = ['Luminous Velvet Satin', 'Soft Natural Matte', 'Dewy Radiant Glow', 'High-Definition Camouflage'][i % 4];
        specifications['Coverage'] = ['Buildable Medium-to-Full', 'Sheer Natural Glow', 'Full Flawless Coverage', 'Breathable Light-to-Medium'][i % 4];
        specifications['Product Quantity'] = ['30ml / 1.0 fl oz', '15g / 0.52 oz', '3.8g / 0.13 oz', '12g / 0.42 oz'][i % 4];
        specifications['Longevity'] = 'Up to 16 Hours Transfer-Resistant Wear';
        specifications['Formulation'] = 'Non-comedogenic, Paraben-free, Cruelty-free';
        ingredients = 'Dimethicone, Isododecane, Polymethylsilsesquioxane, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499), Silica, Trimethylsiloxysilicate, Polyglyceryl-4 Isostearate, Disteardimonium Hectorite, Propylene Carbonate, Tocopheryl Acetate.';
        usageInstructions = 'Apply starting from the center of the face blending outwards with a damp beauty sponge or dense foundation brush. Build coverage in thin layers for a natural, unclockable veil.';
      } else if (brand.categorySlug === 'haircare') {
        specifications['Hair Type'] = ['Fine to Medium Hair', 'Thick, Coarse & Curly Hair', 'Color-Treated & Bleached Hair', 'Dry, Damaged & Chemically Processed'][i % 4];
        specifications['Haircare Purpose'] = ['Molecular Bond Restoration', 'Deep Thermal & UV Defense', 'Anti-Frizz & 72-Hour Glass Shine', 'Scalp Balancing & Root Density'][i % 4];
        specifications['Product Quantity'] = ['250ml / 8.5 fl oz', '500ml / 16.9 fl oz', '100ml / 3.4 fl oz'][i % 3];
        specifications['Sulfate-Free'] = 'Yes (100% Color Safe)';
        ingredients = 'Water/Aqua, Cetearyl Alcohol, Behentrimonium Chloride, Argania Spinosa (Argan) Kernel Oil, Hydrolyzed Vegetable Protein, Bis-Aminopropyl Diglycol Dimaleate, Panthenol, Keratin Amino Acids, Rosmarinus Officinalis (Rosemary) Leaf Extract, Citric Acid, Fragrance/Parfum.';
        usageInstructions = 'Work through mid-lengths and ends of clean, towel-dried hair. Leave on for 5 to 10 minutes for optimal peptide infusion, then rinse thoroughly with cool water. Style as desired.';
      } else if (brand.categorySlug === 'perfumes') {
        const families = ['Warm Woody Oriental', 'Solar Floral Bouquet', 'Fresh Aromatic Citrus', 'Rich Ambery Gourmand', 'Smoky Leather & Precious Woods'];
        const notes = [
          'Top: Bergamot, Pink Peppercorn; Heart: Bulgarian Damask Rose, Jasmine Sambac; Base: Madagascar Vanilla, White Amber, Agarwood (Oud)',
          'Top: Italian Mandarin, Cardamom; Heart: Lavender de Provence, Iris Pallida; Base: Haitian Vetiver, Tonka Bean, Atlas Cedarwood',
          'Top: Bitter Orange, Neroli; Heart: Orange Blossom, Fig Leaf; Base: Cashmeran, White Musk, Sandalwood',
          'Top: Black Cherry, Cognac Accords; Heart: Turkish Rose, Almond; Base: Roasted Tonka, Roasted Coffee, Sandalwood'
        ];
        specifications['Fragrance Family'] = families[i % families.length];
        specifications['Fragrance Notes'] = notes[i % notes.length];
        specifications['Concentration'] = (i % 2 === 0) ? 'Extrait de Parfum (25% Oil)' : 'Eau de Parfum (18% Oil)';
        specifications['Volume'] = perfumeSizes[i % perfumeSizes.length];
        specifications['Sillage & Longevity'] = 'Intense Sillage / 12+ Hours Wear';
        usageInstructions = 'Spray directly onto pulse points where body warmth amplifies the sillage: the sides of the neck, collarbones, wrists, and inside the elbows. Do not rub wrists together to preserve delicate top note harmonies.';
      } else if (brand.categorySlug === 'salon-products') {
        specifications['Professional Use'] = 'Certified Salon Backbar & Master Stylist Protocol';
        specifications['Product Quantity'] = ['1000ml / 33.8 fl oz Backbar Size', '500ml / 16.9 fl oz', '250ml / 8.5 fl oz'][i % 3];
        specifications['Target Service'] = ['Bond Building & Lightening Services', 'Permanent Salon Color Infusion', 'Keratin Smoothing Smoothing Step', 'Clinical Scalp Detox Service'][i % 4];
        specifications['pH Balanced'] = ['pH 4.5 - 5.5 Optimal Acidic Range', 'pH 6.5 Neutral Care', 'pH 8.5 Color Lift Accelerator'][i % 3];
        ingredients = 'Aqua, Cetyl Alcohol, Quaternium-91, Hydrolyzed Keratin, Dimethiconol, Amino Acid Complex, EDTA, Lactic Acid, Panthenol, Cetrimonium Methosulfate, Professional Salon Parfum Blend.';
        usageInstructions = 'For professional in-salon application only. Follow standard technical manual dosing protocols. Wear protective gloves during chemical processing and development.';
      } else if (brand.categorySlug === 'beauty-tools') {
        specifications['Tool Type'] = subcategory;
        specifications['Material'] = ['High-Grade Anodized Titanium & Tourmaline', 'Medical-Grade Antibacterial Silicone', 'Acoustic Brushless High-Velocity Motor', 'Genuine Grade-A Hand-Carved Nephrite Jade', 'Surgical Stainless Steel (Japanese Standard)'][i % 5];
        specifications['Power Requirements'] = ['Universal Dual Voltage (110V - 240V, 50/60Hz)', 'High-Capacity Lithium-Ion USB-C Rechargeable', 'Magnetic Fast Induction Charging Stand', 'Manual Handcrafted Tool (No Power Required)'][i % 4];
        specifications['Heat Settings'] = ['Smart Predictive Sensor (185°C / 365°F Constant)', '5 Custom Digital LED Levels (140°C - 230°C)', '3 Speed / 4 Heat Cool Shot Settings', 'N/A (Non-thermal Tool)'][i % 4];
        specifications['Warranty Information'] = '2-Year International Manufacturer Replacement Guarantee';
        usageInstructions = 'Connect to power or verify full charge. Section hair or prep skin with conductive serum/oil before gliding tool in steady, controlled motions. Clean with provided soft microfiber cloth after each session.';
      }

      // Generate verified customer reviews
      const sampleReviews: ProductReview[] = [
        {
          id: `rev-${productId}-1`,
          author: 'Eleanor Vance',
          rating: 5,
          date: '2 weeks ago',
          title: 'Transformed my routine completely',
          comment: `I have used luxury ${brand.categorySlug} for over a decade, but this ${productName} by ${brand.name} is unquestionably in a tier of its own. Remarkable sensory finish and visible transformation.`,
          verifiedBuyer: true,
          helpfulCount: 42
        },
        {
          id: `rev-${productId}-2`,
          author: 'Sophia Kensington',
          rating: 5,
          date: '1 month ago',
          title: 'Absolute holy grail status',
          comment: 'The texture is transcendent, deeply satisfying, and performs exactly as advertised. Worth every single penny.',
          verifiedBuyer: true,
          helpfulCount: 29
        },
        {
          id: `rev-${productId}-3`,
          author: 'Camilla Dupont',
          rating: 4,
          date: '2 months ago',
          title: 'Incredible quality, premium packaging',
          comment: 'Arrived in gorgeous signature RK packaging. The results after 3 weeks speak for themselves. Highly recommend!',
          verifiedBuyer: true,
          helpfulCount: 15
        }
      ];

      products.push({
        id: productId,
        slug: productSlug,
        name: productName,
        brandId: brand.id,
        brandName: brand.name,
        categorySlug: brand.categorySlug,
        subcategory,
        regularPrice,
        discountedPrice,
        discountPercentage: discountRate,
        rating,
        reviewCount,
        stock,
        isAvailable: stock > 0,
        isBestseller,
        isNewArrival,
        isFeatured,
        images: [img1, img2],
        description: `Experience the pinnacle of luxury with ${productName}. Meticulously crafted by ${brand.name}, this extraordinary formula is engineered with clinically verified active complexes to deliver radiant, high-performance beauty rituals with unprecedented elegance.`,
        shortDescription: `Ultra-luxurious ${brand.name} formulation featuring active botanical science and exquisite sensory comfort.`,
        specifications,
        ingredients,
        usageInstructions,
        variants: brand.categorySlug === 'cosmetics' ? cosmeticsVariants : undefined,
        shades: brand.categorySlug === 'cosmetics' ? shadeOptions : undefined,
        sizes: brand.categorySlug === 'perfumes' ? perfumeSizes : standardSizes,
        reviews: sampleReviews,
        deliveryEstimate: 'Next-Day Complimentary Express Delivery'
      });
    }
  }

  return products;
}

// Singleton cache for instant performance
let cachedProducts: Product[] | null = null;
let productsById: Map<string, Product> | null = null;
let productsByBrand: Map<string, Product[]> | null = null;
let productsByCategory: Map<string, Product[]> | null = null;

export function getAllProducts(): Product[] {
  if (!cachedProducts) {
    cachedProducts = generateProducts();
    
    // Build instant lookup maps
    productsById = new Map();
    productsByBrand = new Map();
    productsByCategory = new Map();

    for (const prod of cachedProducts) {
      productsById.set(prod.id, prod);
      productsById.set(prod.slug, prod);

      // By brand
      const brandList = productsByBrand.get(prod.brandId) || [];
      brandList.push(prod);
      productsByBrand.set(prod.brandId, brandList);

      // By category
      const catList = productsByCategory.get(prod.categorySlug) || [];
      catList.push(prod);
      productsByCategory.set(prod.categorySlug, catList);
    }
  }
  return cachedProducts;
}

export function getProductById(idOrSlug: string): Product | undefined {
  getAllProducts(); // ensure init
  return productsById?.get(idOrSlug);
}

export function getProductsByBrand(brandSlug: string): Product[] {
  getAllProducts();
  const brand = brands.find((b) => b.slug === brandSlug || b.id === brandSlug);
  if (!brand) return [];
  return productsByBrand?.get(brand.id) || [];
}

export function getProductsByCategory(categorySlug: CategorySlug): Product[] {
  getAllProducts();
  return productsByCategory?.get(categorySlug) || [];
}

export function getBestsellers(limit: number = 8): Product[] {
  return getAllProducts().filter((p) => p.isBestseller).slice(0, limit);
}

export function getNewArrivals(limit: number = 8): Product[] {
  return getAllProducts().filter((p) => p.isNewArrival).slice(0, limit);
}

export function getFeaturedProducts(limit: number = 8): Product[] {
  return getAllProducts().filter((p) => p.isFeatured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit: number = 4): Product[] {
  return getAllProducts()
    .filter((p) => p.id !== product.id && (p.brandId === product.brandId || p.categorySlug === product.categorySlug))
    .slice(0, limit);
}

// Advanced search and faceted filter engine with pagination
export interface FilterResult {
  products: Product[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

export function searchAndFilterProducts(
  filters: Partial<FilterState>,
  page: number = 1,
  pageSize: number = 16
): FilterResult {
  let list = getAllProducts();

  // Category filter
  if (filters.categorySlug && filters.categorySlug !== 'all') {
    list = list.filter((p) => p.categorySlug === filters.categorySlug);
  }

  // Brand filter
  if (filters.brandSlug && filters.brandSlug !== 'all') {
    const brand = brands.find((b) => b.slug === filters.brandSlug || b.id === filters.brandSlug);
    if (brand) {
      list = list.filter((p) => p.brandId === brand.id);
    }
  }

  // Subcategory filter
  if (filters.subcategory && filters.subcategory !== 'all') {
    list = list.filter((p) => p.subcategory.toLowerCase() === filters.subcategory?.toLowerCase());
  }

  // Search query (matches title, brand, subcategory, specifications)
  if (filters.searchQuery && filters.searchQuery.trim().length > 0) {
    const query = filters.searchQuery.toLowerCase().trim();
    list = list.filter((p) =>
      p.name.toLowerCase().includes(query) ||
      p.brandName.toLowerCase().includes(query) ||
      p.subcategory.toLowerCase().includes(query) ||
      p.categorySlug.toLowerCase().includes(query)
    );
  }

  // Price range
  if (filters.minPrice !== undefined) {
    list = list.filter((p) => p.discountedPrice >= (filters.minPrice ?? 0));
  }
  if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
    list = list.filter((p) => p.discountedPrice <= filters.maxPrice!);
  }

  // Rating filter
  if (filters.minRating !== undefined && filters.minRating > 0) {
    list = list.filter((p) => p.rating >= filters.minRating!);
  }

  // Stock
  if (filters.inStockOnly) {
    list = list.filter((p) => p.isAvailable);
  }

  // Sorting
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'bestselling':
        list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
      case 'price-asc':
        list.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
  }

  const totalCount = list.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedProducts = list.slice(startIndex, startIndex + pageSize);

  return {
    products: paginatedProducts,
    totalCount,
    totalPages,
    currentPage: safePage
  };
}
