import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { categories } from '../../data/categories';
import { brands } from '../../data/brands';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  const popularBrands = brands.slice(0, 10);

  return (
    <footer className="bg-charcoal text-white pt-16 pb-12 border-t-2 border-gold/30 relative z-10 overflow-hidden">
      {/* Decorative luxury gradient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-burgundy/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter & Privilege Section */}
        <div className="pb-12 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              The RK Beauty Journal
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Subscribe for Haute Beauté Previews & Private Offers
            </h3>
            <p className="text-xs text-gray-300 max-w-lg leading-relaxed">
              Join over 250,000 international beauty connoisseurs. Receive private invitations to seasonal beauty launches, masterclass invites, and complimentary luxury gifts.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-xl p-4 flex items-center gap-3 text-emerald-200 text-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  Welcome to the RK Privilege Circle. Your first bespoke 15% private invitation code has been dispatched.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    placeholder="Enter your email address..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-gradient-to-r from-gold-dark to-gold hover:from-gold hover:to-gold-light text-charcoal font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 shrink-0"
                >
                  Join Circle
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-gray-300 mt-2">
              We respect your privacy. Unsubscribe at any time with a single click.
            </p>
          </div>
        </div>

        {/* 4 Main Footer Columns */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Introduction */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose to-burgundy flex items-center justify-center text-white shadow-md">
                <span className="font-serif text-xl font-bold">RK</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white group-hover:text-rose transition-colors">
                  RK Beauty
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-semibold -mt-1">
                  Personal Care Marketplace
                </span>
              </div>
            </Link>

            <p className="text-xs text-gray-300 leading-relaxed pr-6">
              RK Beauty & Personal Care Marketplace is a premier international beauty destination uniting 120+ prestigious world-class cosmetic, skincare, haircare, and haute parfumerie houses. Every product is authenticated directly with certified distributors.
            </p>

            <div className="space-y-2 pt-2 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Punr , Maharashtra , India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>Customer Concierge: +1 91 9153832633</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>24/7 Global Client Assistance & Beauty Advisory</span>
              </div>
            </div>

            {/* Social Icons (Clean Inline SVGs) */}
            <div className="flex items-center gap-3 pt-3">
              {[
                {
                  label: 'Instagram',
                  path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
                },
                {
                  label: 'Facebook',
                  path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
                },
                {
                  label: 'Twitter',
                  path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
                },
                {
                  label: 'YouTube',
                  path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
                }
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold hover:text-charcoal flex items-center justify-center text-white transition-all"
                  aria-label={s.label}
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-gold mb-4">
              Beauty Departments
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-rose transition-colors flex items-center justify-between group"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Brands */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-gold mb-4">
              Prestigious Brands
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {popularBrands.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/brand/${b.slug}`}
                    className="hover:text-rose transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate">{b.name}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Customer Support & Policies */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-gold mb-4">
              Client Concierge
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link to="/services" className="hover:text-rose transition-colors">
                  Our 10 Marketplace Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-rose transition-colors">
                  Order Tracking & Support
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-rose transition-colors">
                  Our Story & Brand Standards
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-rose transition-colors">
                  Contact Customer Support
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-rose transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <a href="#policies" onClick={(e) => e.preventDefault()} className="hover:text-rose transition-colors">
                  Return & Refund Policy (30 Days)
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-rose transition-colors">
                  Terms & Conditions of Sale
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-rose transition-colors">
                  Privacy & Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Trust & Copyright Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-300">
          <div className="flex items-center gap-4 text-gray-300 text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              100% Certified Authentic Formulations
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-gold" />
              Encrypted PCI-DSS Level 1 Secure Checkout
            </span>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[11px] text-gray-300">
              © {new Date().getFullYear()} RK Beauty & Personal Care Marketplace. All rights reserved.
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">
              Designed & Engineered as a World-Class International Beauty Marketplace.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
