import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShoppingBag,
  Palette,
  Wind,
  Feather,
  Scissors,
  Zap,
  CreditCard,
  RotateCcw,
  Headphones,
  ArrowRight
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      id: 'srv-1',
      number: '01',
      title: 'Premium Beauty Shopping',
      icon: ShoppingBag,
      tagline: 'Curated Global Marketplace Experience',
      desc: 'Seamlessly access over 6,000 authenticated beauty products across 120 of the world’s most prestigious cosmetic and skincare houses. Enjoy real-time stock transparency, faceted filters by skin type and shade, and bespoke curation without unauthorized third-party resellers.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Start Shopping Catalog',
      ctaLink: '/category/skincare'
    },
    {
      id: 'srv-2',
      number: '02',
      title: 'Skincare Product Collections',
      icon: Sparkles,
      tagline: 'Cellular Hydration & Barrier Care',
      desc: 'Discover scientifically developed face cleansers, active antioxidant serums, multi-weight hyaluronic moisturisers, and broad-spectrum mineral sunscreens from dermatological pioneers including Estée Lauder, La Mer, and Augustinus Bader.',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Skincare Collection',
      ctaLink: '/category/skincare'
    },
    {
      id: 'srv-3',
      number: '03',
      title: 'Professional Makeup Collections',
      icon: Palette,
      tagline: 'Artistry Pigments & Couture Finishes',
      desc: 'Unleash your creative potential with high-definition foundations, saturated velvet lipsticks, soft-focus setting powders, and runway eye palettes from Charlotte Tilbury, Pat McGrath Labs, Fenty Beauty, and NARS.',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Makeup Collections',
      ctaLink: '/category/cosmetics'
    },
    {
      id: 'srv-4',
      number: '04',
      title: 'Haircare and Hair Styling Products',
      icon: Wind,
      tagline: 'Molecular Bond Repair & Luster',
      desc: 'Elevate your hair health with patented bond-building treatments, argan oil elixirs, anti-humidity glass sprays, and botanical curl creams from Olaplex, Kérastase, Moroccanoil, and Oribe.',
      image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Haircare Systems',
      ctaLink: '/category/haircare'
    },
    {
      id: 'srv-5',
      number: '05',
      title: 'Luxury Perfume Collections',
      icon: Feather,
      tagline: 'Haute Parfumerie & Rare Essences',
      desc: 'Indulge your senses in artisanal extrait de parfum, Eau de Parfum, and collector coffrets featuring rare Grasse flowers, aged amber, and sustainably harvested oud from Chanel Parfums, Tom Ford, Creed, and Maison Francis Kurkdjian.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Fragrance Decanters',
      ctaLink: '/category/perfumes'
    },
    {
      id: 'srv-6',
      number: '06',
      title: 'Professional Salon Products',
      icon: Scissors,
      tagline: 'Master Stylist Backbar Supplies',
      desc: 'Supplying verified salons with 1000ml backbar shampoos, permanent color cremes, chemical developers, and smoothing systems from L’Oréal Professionnel, Wella Professionals, and Schwarzkopf Professional.',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Salon Supplies',
      ctaLink: '/category/salon-products'
    },
    {
      id: 'srv-7',
      number: '07',
      title: 'Beauty Tools and Equipment',
      icon: Zap,
      tagline: 'Precision Engineering & Bio-Aesthetics',
      desc: 'Equip your vanity with high-speed digital ionic hair dryers, flexing plate straighteners, sonic silicone facial brushes, and medical-grade red LED therapy masks from Dyson Beauty Tech, FOREO, NuFace, and ghd.',
      image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Explore Beauty Tech Tools',
      ctaLink: '/category/beauty-tools'
    },
    {
      id: 'srv-8',
      number: '08',
      title: 'Secure Online Payments',
      icon: CreditCard,
      tagline: 'PCI-DSS Level 1 Encrypted Processing',
      desc: 'Transact with total confidence through enterprise-grade 256-bit SSL encryption. We support all major international credit cards, debit cards, digital wallets, and zero-interest split payment solutions with automated fraud screening.',
      image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Review Payment Security',
      ctaLink: '/contact'
    },
    {
      id: 'srv-9',
      number: '09',
      title: 'Order Tracking, Returns & Refund Support',
      icon: RotateCcw,
      tagline: '30-Day Transparent Policy',
      desc: 'Real-time GPS dispatch tracking for every parcel from departure to white-glove arrival. Enjoy our straightforward 30-day return policy with pre-paid return labels and expedited direct refunds credited back to your original payment method.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Check Tracking & Returns',
      ctaLink: '/contact'
    },
    {
      id: 'srv-10',
      number: '10',
      title: 'Customer Support & Beauty Assistance',
      icon: Headphones,
      tagline: '24/7 Dedicated Client Concierge',
      desc: 'Connect anytime with our certified beauty advisors for shade matching assistance, skincare routine consultations, and bespoke fragrance recommendations via live chat, telephone, or detailed email inquiry.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      ctaText: 'Contact Beauty Advisory',
      ctaLink: '/contact'
    }
  ];

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Hero Header */}
      <section className="relative py-24 sm:py-32 bg-charcoal text-white overflow-hidden text-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2000&auto=format&fit=crop"
            alt="Services Banner"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-6">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Marketplace Capabilities
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Comprehensive Services & <br />
            <span className="italic font-normal bg-gradient-to-r from-rose to-gold bg-clip-text text-transparent">
              Enterprise Facilities
            </span>
          </h1>
          <p className="text-sm sm:text-base text-nude/80 max-w-2xl mx-auto leading-relaxed font-light">
            Explore our ten foundational marketplace pillars engineered to deliver an exceptional, authenticated luxury e-commerce experience from discovery to aftercare.
          </p>
        </div>
      </section>

      {/* Services List - Exactly 10 Detailed Sections */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {services.map((service, idx) => {
          const isEven = idx % 2 === 1;
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                isEven ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Visual Card */}
              <div className={isEven ? 'lg:col-start-2' : ''}>
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border border-rose/20 bg-ivory aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  
                  {/* Floating Number Badge */}
                  <span className="absolute top-6 left-6 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur text-burgundy font-serif text-lg font-bold flex items-center justify-center shadow-lg">
                    {service.number}
                  </span>
                </div>
              </div>

              {/* Text Information */}
              <div className={`space-y-6 ${isEven ? 'lg:col-start-1' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                    Service {service.number} • {service.tagline}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                  {service.title}
                </h2>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {service.desc}
                </p>

                <div className="pt-2">
                  <Link
                    to={service.ctaLink}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md group"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-charcoal text-white text-center border-t border-gold/30">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-gold text-xs font-bold uppercase tracking-widest">
            Begin Your Luxury Journey
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Experience the Excellence of RK Beauty
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Browse through 6,000+ luxury beauty formulations from 120 prestigious houses.
          </p>
          <div className="pt-4">
            <Link
              to="/category/skincare"
              className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal text-xs font-bold uppercase tracking-widest rounded-full shadow-lg transition-all"
            >
              Discover All Departments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
