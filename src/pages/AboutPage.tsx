import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Heart,
  Eye,
  Target,
  Compass,
  CheckCircle2,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { categories } from '../data/categories';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* ========================================================
          SECTION 1: INTRODUCTION TO RK BEAUTY & PERSONAL CARE
          ======================================================== */}
      <section className="relative py-24 sm:py-32 bg-charcoal text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2000&auto=format&fit=crop"
            alt="About RK Beauty"
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center space-y-6">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Institutional Introduction
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            An International Sanctuary of <br />
            <span className="italic font-normal bg-gradient-to-r from-rose to-gold bg-clip-text text-transparent">
              Haute Beauté & Scientific Efficacy
            </span>
          </h1>
          <p className="text-sm sm:text-base text-nude/90 max-w-2xl mx-auto font-light leading-relaxed">
            RK Beauty & Personal Care Marketplace is a world-class beauty destination engineered to connect discerning clients and licensed salon professionals with over 120 prestigious global houses and 6,000+ authenticated formulations.
          </p>

          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/15 text-center">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-gold">120+</p>
              <p className="text-[11px] uppercase tracking-wider text-gray-300 mt-1">Prestige Brands</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-gold">6,000+</p>
              <p className="text-[11px] uppercase tracking-wider text-gray-300 mt-1">Authenticated Products</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-gold">45</p>
              <p className="text-[11px] uppercase tracking-wider text-gray-300 mt-1">Countries Served</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-gold">99.8%</p>
              <p className="text-[11px] uppercase tracking-wider text-gray-300 mt-1">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: OUR BRAND STORY
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
              • Heritage & Origin
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Our Brand Story: The Pursuit of Uncompromising Elegance
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
              <p>
                RK Beauty was born from an enduring realization: in an era saturated with transient beauty fads and fragmented retail counters, clients and master stylists lacked a single, trusted international sanctum dedicated strictly to authenticated cosmetic mastery and clinically proven cellular skincare.
              </p>
              <p>
                What began as an exclusive concierge atelier in New York catering to editorial artists and private clientele has blossomed into a global multi-category beauty platform. We hold direct relationships with authorized European, Japanese, and American cosmetic laboratories to ensure every jar, droplet, and palette arrives in immaculate condition.
              </p>
              <p>
                Through relentless dedication to craftsmanship, transparent formulations, and white-glove customer care, RK Beauty stands as a beacon of timeless aesthetic distinction.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy font-serif font-bold text-lg">
                RK
              </div>
              <div>
                <p className="text-xs font-serif font-bold text-charcoal">Founders & Curatorial Board</p>
                <p className="text-[11px] text-gray-400">RK Beauty International Group</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-rose/20 bg-ivory">
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop"
                alt="RK Beauty Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gold/30 max-w-xs hidden sm:block">
              <p className="font-serif text-sm font-bold text-burgundy">"Beauty is not a veneer; it is cellular health, self-expression, and confidence."</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: OUR VISION
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-rose/20 bg-ivory">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000&auto=format&fit=crop"
                  alt="Our Vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em] flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                • Future Horizon
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                Our Vision: Harmonizing Science, Artistry & Sustainable Prestige
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We envision a world where luxury beauty and conscious ethics coexist without compromise. Our long-term vision is to be the undisputed global authority in prestige cosmetic and personal care commerce—fostering direct connections between visionary cosmetic chemists, heritage perfumeries, and discerning patrons globally.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  'Eliminating gray-market counterfeits through 100% cryptographic batch tracking.',
                  'Democratizing access to high-performance clinical bio-actives and salon technologies.',
                  'Championing sustainable luxury packaging and cruelty-free dermatological formulations.'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: OUR MISSION
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            • Core Purpose
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            Our Mission: Empowering Authentic Self-Expression & Well-Being
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Our guiding mission drives every product we onboard, every customer conversation we conduct, and every digital experience we engineer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Curatorial Rigor',
              desc: 'We decline over 60% of brand applicants to ensure only verified, cruelty-free, and clinically effective formulations grace our digital shelves.',
              icon: ShieldCheck
            },
            {
              title: 'Educational Transparency',
              desc: 'We demystify active ingredients, delivery vectors, and cosmetic chemistry so every client makes informed decisions for their unique skin biology.',
              icon: Compass
            },
            {
              title: 'White-Glove Service',
              desc: 'From custom fragrance consultations to refrigerated climate-controlled storage and rapid fulfillment, we treat every order as a bespoke gift.',
              icon: Award
            }
          ].map((m, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-rose/20 shadow-luxury space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center">
                <m.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">{m.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 5: OUR BEAUTY MARKETPLACE CONCEPT
          ======================================================== */}
      <section className="py-20 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.25em]">
              • Architectural Model
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              The Multi-Brand Marketplace Concept: Seamlessly Unifying Luxury & Backbar
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Traditional beauty retail artificially separates retail consumers from salon professionals, or isolates skincare from fine fragrance. RK Beauty breaks these silos through a unified enterprise data architecture where individual clients and licensed stylists access their specialized products side-by-side with equal transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-10">
            <div className="space-y-2">
              <span className="text-gold font-serif text-2xl font-bold">01</span>
              <h4 className="font-serif text-lg font-bold text-white">Integrated Brand Ecosystem</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                120 dedicated brand portals offering 50 products each, creating deep brand immersion without third-party marketplace noise.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-gold font-serif text-2xl font-bold">02</span>
              <h4 className="font-serif text-lg font-bold text-white">Universal Authentication</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Direct integration with brand supply chains prevents product tampering, expired lots, and unauthorized third-party counterfeiting.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-gold font-serif text-2xl font-bold">03</span>
              <h4 className="font-serif text-lg font-bold text-white">Synchronized Fulfillment</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Temperature-monitored distribution centers preserving delicate perfume essences, active vitamin serums, and clinical enzymes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: OUR PRODUCT CATEGORIES
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
            • Six Departments
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            Our Product Categories
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Engineered with deep subcategory classifications to cater to every nuance of personal care and master styling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl p-6 border border-rose/20 shadow-luxury hover:border-burgundy transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-serif font-bold text-gold-dark">Department 0{idx + 1}</span>
                  <span className="text-[10px] bg-ivory px-2 py-0.5 rounded border border-rose/10 font-semibold text-charcoal">
                    {cat.subcategories.length} Specialized Subcategories
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">{cat.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-1">
                  {cat.subcategories.slice(0, 5).map((s) => (
                    <span key={s} className="text-[10px] bg-ivory text-charcoal/70 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to={`/category/${cat.slug}`}
                className="mt-6 pt-3 border-t border-rose/10 text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark flex items-center justify-between"
              >
                <span>Explore Department</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 7: OUR QUALITY STANDARDS
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
              • Certified Integrity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Our Quality Standards: 5-Stage Verification Protocol
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Every batch entered into the RK Beauty inventory undergoes rigorous independent verification before client release.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'Batch Verification', desc: 'Direct digital barcode validation against manufacturer production logs.' },
              { step: '02', title: 'Climate Storage', desc: 'Regulated 18°C - 21°C dark holding bays preventing active ingredient oxidation.' },
              { step: '03', title: 'Tamper-Evident Seals', desc: 'Visual physical inspection ensuring factory seals and outer cartons are intact.' },
              { step: '04', title: 'Freshness Windows', desc: 'Guaranteed minimum 18-month shelf life remaining on all non-perishable stocks.' },
              { step: '05', title: 'Secure Dispatch', desc: 'Triple-cushioned recyclable velvet box packaging protecting glass flacons.' }
            ].map((s) => (
              <div key={s.step} className="bg-white p-5 rounded-xl border border-rose/20 shadow-sm space-y-2">
                <span className="text-gold-dark font-serif text-xl font-bold">{s.step}</span>
                <h4 className="font-serif text-sm font-bold text-charcoal">{s.title}</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: OUR CUSTOMER-FIRST PHILOSOPHY
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em] flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5" />
              • Client-Centric DNA
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Our Customer-First Philosophy: White-Glove Hospitality
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              At RK Beauty, we view e-commerce not as transactional software, but as a digital extension of the finest Fifth Avenue or Place Vendôme personal shopping suites. Our dedicated beauty concierge team consists of licensed aestheticians, certified makeup artists, and fragrance advisors available 24/7.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-rose/15 shadow-sm">
                <h4 className="font-serif text-sm font-bold text-burgundy">30-Day Hassle-Free Returns</h4>
                <p className="text-[11px] text-gray-500 mt-1">Complimentary prepaid return labels included in every outbound parcel.</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-rose/15 shadow-sm">
                <h4 className="font-serif text-sm font-bold text-burgundy">Bespoke Fragrance Layering</h4>
                <p className="text-[11px] text-gray-500 mt-1">Personalized olfactory consultations with certified noses on demand.</p>
              </div>
            </div>
          </div>

          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border border-rose/20 bg-ivory">
            <img
              src="https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=1000&auto=format&fit=crop"
              alt="Customer Care"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9: OUR COMMITMENT TO BEAUTY & PERSONAL CARE
          ======================================================== */}
      <section className="py-20 bg-blush/30 border-y border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
              • Ethical Stewardship
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Our Commitment to Beauty and Personal Care
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              We uphold responsible standards that safeguard skin well-being, animal welfare, and global biodiversity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark block">Environmental Responsibility</span>
              <h3 className="font-serif text-lg font-bold text-charcoal">100% Recyclable Luxury Packaging</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                All shipment boxes, tissue papers, and shipping cushions are crafted from FSC-certified post-consumer recycled pulp printed with non-toxic soy inks.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark block">Animal Welfare</span>
              <h3 className="font-serif text-lg font-bold text-charcoal">Strict Leaping Bunny Alignment</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We strictly partner with brands that refuse animal testing across raw ingredient supply chains, actively funding ethical lab testing alternatives.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-rose/20 shadow-sm space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark block">Dermal Safety</span>
              <h3 className="font-serif text-lg font-bold text-charcoal">Transparent Chemical Screening</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Clear ingredient disclosures for parabens, phthalates, synthetic microplastics, and comedogenic mineral oils across all product specifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10: FUTURE VISION AND BUSINESS EXPANSION
          ======================================================== */}
      <section className="py-24 sm:py-32 bg-charcoal text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            • Strategic Horizons
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide leading-tight">
            Future Vision and Business Expansion
          </h2>
          <p className="text-xs sm:text-sm text-nude/80 max-w-2xl mx-auto leading-relaxed">
            As RK Beauty moves into its next chapter, we are establishing automated climate-controlled fulfillment nodes in London, Dubai, Tokyo, and Singapore. Simultaneously, we are expanding our professional salon backbar licensing division to empower 50,000 independent stylists worldwide.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/category/skincare"
              className="px-8 py-3.5 bg-gradient-to-r from-gold-dark to-gold text-charcoal text-xs font-bold uppercase tracking-widest rounded-full shadow-gold-glow hover:brightness-110 transition-all"
            >
              Explore Our Marketplace
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold uppercase tracking-widest rounded-full transition-all"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
