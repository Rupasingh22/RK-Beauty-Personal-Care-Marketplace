import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  Gift,
  Flame,
  Award
} from 'lucide-react';
import { categories } from '../data/categories';
import { brands } from '../data/brands';
import { getBestsellers, getNewArrivals } from '../data/productsEngine';
import { ProductCard } from '../components/common/ProductCard';
import { CategoryCard } from '../components/common/CategoryCard';
import { BrandCard } from '../components/common/BrandCard';

export const HomePage: React.FC = () => {
  const bestsellers = getBestsellers(8);
  const newArrivals = getNewArrivals(8);
  const featuredBrands = brands.filter((b) => b.isFeatured).slice(0, 8);

  const testimonials = [
    {
      id: 1,
      name: 'Victoria Sterling',
      role: 'Private Client, London',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      quote:
        'RK Beauty Marketplace delivers the authentic prestige department store experience straight to my doorstep. The curation of haute fragrances and clinical skincare is simply unmatched in elegance and authenticity.',
      product: 'Estée Lauder Advanced Cellular Repair'
    },
    {
      id: 2,
      name: 'Jean-Luc Moreau',
      role: 'Master Hair Stylist & Salon Director, Paris',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      quote:
        'Finding genuine professional salon backbar systems and luxury styling tools in one unified, seamlessly functional catalog has made sourcing for my salon effortless. Their white-glove packaging is immaculate.',
      product: 'Olaplex & Kérastase Professional System'
    },
    {
      id: 3,
      name: 'Aurelia Chen',
      role: 'Editorial Makeup Artist, New York',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      quote:
        'From rare extrait de parfum flacons to high-pigment couture cosmetic quads, RK Beauty is my indispensable secret. Next-day delivery with authenticated batch codes provides complete peace of mind.',
      product: 'Pat McGrath Labs Mothership Palette'
    }
  ];

  return (
    <div className="min-h-screen bg-ivory">
      {/* ========================================================
          SECTION 1: LUXURY HERO BANNER
          ======================================================== */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-charcoal text-white">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2000&auto=format&fit=crop"
            alt="RK Beauty Haute Campaign"
            className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-burgundy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 z-10">
          <div className="max-w-3xl space-y-6">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>International Luxury Beauty Marketplace</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
              Where Science Meets <br />
              <span className="italic font-normal bg-gradient-to-r from-rose to-gold bg-clip-text text-transparent">
                Haute Aesthetic Luxury
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-nude/90 max-w-2xl font-light leading-relaxed">
              Immerse yourself in a masterfully curated sanctuary of 120 prestigious global beauty houses. Discover clinical cellular skincare, couture cosmetic pigments, and rare haute parfumerie.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/category/skincare"
                className="px-8 py-4 bg-gradient-to-r from-burgundy to-burgundy-light hover:from-burgundy-dark hover:to-burgundy text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 hover:border-gold text-xs font-bold uppercase tracking-[0.2em] rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Collections
              </Link>
            </div>

            {/* Key Trust Pillars */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-white/15 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">100% Certified Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">Complimentary Express Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">120 Prestigious Brands</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: EXPLORE BEAUTY CATEGORIES (ALL 6)
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            Curation of Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            Explore Beauty Categories
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Delve into six dedicated luxury departments designed to fulfill every skincare, artistic makeup, salon, and fragrance desire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 3: FEATURED LUXURY BRANDS
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                World-Renowned Maisons
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1">
                Featured Luxury Brands
              </h2>
            </div>
            <Link
              to="/category/cosmetics"
              className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark transition-colors flex items-center gap-1.5 self-start md:self-auto"
            >
              View All 120 Dedicated Brand Portals
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBrands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: BESTSELLING PRODUCTS
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-burgundy text-xs font-bold uppercase tracking-[0.25em]">
              <Flame className="w-4 h-4" />
              <span>Beloved by Beauty Connoisseurs</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1">
              Bestselling Products
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Trending skincare miracles, high-pigment lipsticks, peptide bond rebuilders, and iconic fragrances.
            </p>
          </div>
          <Link
            to="/category/skincare"
            className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark transition-colors flex items-center gap-1.5 self-start md:self-auto"
          >
            Explore Full Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 5: NEW ARRIVALS
          ======================================================== */}
      <section className="py-20 bg-white border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                <Sparkles className="w-4 h-4" />
                <span>Just Landed in the Salon & Boutique</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1">
                New Arrivals
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Newly debuted formulations, seasonal color collections, and revolutionary high-tech beauty tools.
              </p>
            </div>
            <Link
              to="/category/perfumes"
              className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark transition-colors flex items-center gap-1.5 self-start md:self-auto"
            >
              Shop New In
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: PREMIUM BEAUTY COLLECTIONS
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            Editorial Curations
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            Premium Beauty Collections
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Themed wardrobes curated by our international beauty directors, designed to elevate your morning and evening rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Collection 1: The Cellular Glow Wardrobe */}
          <div className="group relative rounded-2xl overflow-hidden bg-charcoal text-white h-[420px] shadow-luxury flex flex-col justify-end p-8">
            <img
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop"
              alt="Cellular Glow Collection"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
            
            <div className="relative z-10 space-y-2">
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.25em]">
                Skincare Innovation
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                The Cellular Radiance Ritual
              </h3>
              <p className="text-xs text-gray-300 line-clamp-2">
                Active bio-ferments, clinical vitamin C, and triple-molecular hyaluronic serums for lit-from-within glow.
              </p>
              <Link
                to="/category/skincare"
                className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-rose hover:text-gold transition-colors"
              >
                Explore Skincare Rituals
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Collection 2: The Haute Parfumerie Vault */}
          <div className="group relative rounded-2xl overflow-hidden bg-charcoal text-white h-[420px] shadow-luxury flex flex-col justify-end p-8">
            <img
              src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop"
              alt="Haute Parfumerie Vault"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
            
            <div className="relative z-10 space-y-2">
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.25em]">
                Rare Extrait de Parfum
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Haute Parfumerie Vault
              </h3>
              <p className="text-xs text-gray-300 line-clamp-2">
                Hand-poured Grasse blossoms, aged royal oud, and smoky incense decanters of enduring sillage.
              </p>
              <Link
                to="/category/perfumes"
                className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-rose hover:text-gold transition-colors"
              >
                Discover Rare Scent Decanters
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Collection 3: The Master Stylist Backbar */}
          <div className="group relative rounded-2xl overflow-hidden bg-charcoal text-white h-[420px] shadow-luxury flex flex-col justify-end p-8">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1000&auto=format&fit=crop"
              alt="Salon Backbar Collection"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
            
            <div className="relative z-10 space-y-2">
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.25em]">
                Salon Professional
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Master Stylist Backbar
              </h3>
              <p className="text-xs text-gray-300 line-clamp-2">
                Certified salon bonding systems, acoustic ultrasonic dryers, and mirror-shine glass hair laminations.
              </p>
              <Link
                to="/category/salon-products"
                className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-rose hover:text-gold transition-colors"
              >
                Equip Professional Backbar
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: BEAUTY OFFERS & EXCLUSIVE DEALS
          ======================================================== */}
      <section className="py-16 bg-gradient-to-r from-burgundy via-burgundy-dark to-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" />
                <span>Seasonal Private Invitation Sale</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                Up to 35% Off Selected <br />
                <span className="text-rose">Luxury Formulations</span>
              </h2>
              <p className="text-xs sm:text-sm text-nude/90 max-w-xl leading-relaxed">
                Enjoy privileged pricing across curated Estée Lauder cellular serums, Charlotte Tilbury Hollywood lip kits, and Kérastase backbar bond rebuilders. Complimentary deluxe gift coffret included with orders over $200.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/category/cosmetics"
                  className="px-6 py-3 bg-gold hover:bg-gold-light text-charcoal text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md"
                >
                  Shop Exclusive Deals
                </Link>
                <Link
                  to="/services"
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-widest rounded-xl border border-white/20 transition-all"
                >
                  View Membership Perks
                </Link>
              </div>
            </div>

            {/* Visual Promo Display Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-4 shadow-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-gold block">
                  Limited Time Coffret Special
                </span>
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/20 shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=300&auto=format&fit=crop"
                      alt="Deluxe Gift Set"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-white">
                      Complimentary Haute Beauté 5-Piece Vault
                    </h4>
                    <p className="text-xs text-gray-300 mt-0.5">
                      Includes miniature Miracle Broth cream, velvet lip tint, and travel perfume atomiser.
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-gray-300">
                  <span>Promo Code: <strong className="text-gold tracking-wider">RKLUXE35</strong></span>
                  <span className="text-emerald-400 font-semibold">Auto-Applied at Bag</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: BEAUTY & PERSONAL CARE ESSENTIALS
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            Daily Foundations
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            Beauty & Personal Care Essentials
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Understand the vital benefits and proper applications of our four cornerstone beauty regimes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Barrier Lipid Restoratives',
              category: 'Skincare',
              benefit: 'Strengthens dermal stratum corneum by 78%, sealing moisture and deflecting environmental toxins.',
              howToUse: 'Apply 2-3 drops after cleansing before heavy creams morning and evening.',
              image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=500&auto=format&fit=crop'
            },
            {
              title: 'Airbrush Complexion Veils',
              category: 'Cosmetics',
              benefit: 'Diffuses optical light, smoothing fine pores and delivering 16-hour transfer-resistant velvet coverage.',
              howToUse: 'Buff onto skin in outward circular motions with a high-density foundation brush.',
              image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=500&auto=format&fit=crop'
            },
            {
              title: 'Disulfide Bond Fortifiers',
              category: 'Haircare',
              benefit: 'Reconnects shattered keratin bonds from thermal heat styling and chemical bleach lifting.',
              howToUse: 'Distribute through towel-dried mid-lengths. Leave for 10 minutes before rinsing.',
              image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=500&auto=format&fit=crop'
            },
            {
              title: 'Microcurrent Bio-Aesthetics',
              category: 'Beauty Tools',
              benefit: 'Sends low-level electrical currents mimicking the body’s natural impulses to lift and tone facial muscles.',
              howToUse: 'Glide 5 minutes daily over conductive priming gel along jawline and cheek contours.',
              image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=500&auto=format&fit=crop'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-rose/20 overflow-hidden shadow-luxury p-6 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-ivory">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                  {item.category} Essential
                </span>
                <h4 className="font-serif text-lg font-bold text-charcoal mt-1 mb-2">
                  {item.title}
                </h4>
                <div className="space-y-2 text-xs text-gray-500">
                  <p>
                    <strong className="text-charcoal font-semibold">Dermal Benefit:</strong> {item.benefit}
                  </p>
                  <p>
                    <strong className="text-charcoal font-semibold">How to Apply:</strong> {item.howToUse}
                  </p>
                </div>
              </div>
              <Link
                to="/services"
                className="mt-4 pt-3 border-t border-rose/10 text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark flex items-center justify-between"
              >
                <span>Read Full Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 9: CUSTOMER REVIEWS & TESTIMONIALS
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
              Verified Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
              Customer Reviews & Testimonials
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              Read what discerning collectors, licensed salon artists, and clients worldwide share about their RK Beauty experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-8 shadow-luxury border border-rose/20 flex flex-col justify-between"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex text-amber-500 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xs text-charcoal leading-relaxed italic mb-6">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-rose/15 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border border-gold"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-charcoal flex items-center gap-1.5">
                      {t.name}
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </h4>
                    <p className="text-[11px] text-gray-400">{t.role}</p>
                    <p className="text-[10px] text-gold-dark font-medium mt-0.5">Purchased: {t.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10: FINAL SHOPPING CTA
          ======================================================== */}
      <section className="py-24 sm:py-32 relative bg-charcoal text-white overflow-hidden text-center">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-burgundy/30 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-6">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.25em]">
            Step Into Extraordinary Splendor
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-wide leading-tight">
            Elevate Your Everyday Ritual Into an <br />
            <span className="italic font-normal bg-gradient-to-r from-rose to-gold bg-clip-text text-transparent">
              Art Form
            </span>
          </h2>
          <p className="text-sm sm:text-base text-nude/80 max-w-2xl mx-auto leading-relaxed">
            Join the RK Beauty & Personal Care Marketplace community today. Experience personalized beauty concierge assistance, verified formulation purity, and white-glove international shipping.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/category/skincare"
              className="px-8 py-4 bg-gradient-to-r from-gold-dark to-gold hover:from-gold hover:to-gold-light text-charcoal text-xs font-bold uppercase tracking-[0.2em] rounded-full shadow-gold-glow transition-all duration-300"
            >
              Explore All 6 Departments
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold uppercase tracking-[0.2em] rounded-full transition-all duration-300"
            >
              Speak with Beauty Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
