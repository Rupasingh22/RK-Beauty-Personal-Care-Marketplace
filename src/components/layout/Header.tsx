import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const { cartCount, wishlist, setIsCartDrawerOpen, setIsWishlistDrawerOpen, setIsSearchModalOpen } = useShop();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsCategoryOpen(false);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Category', path: '/category/skincare', hasDropdown: true },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-charcoal text-white text-[11px] py-1.5 px-4 tracking-widest uppercase font-medium border-b border-gold/20 flex items-center justify-between overflow-hidden">
        <div className="hidden sm:flex items-center gap-2 text-gold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Haute Beauté & Global Prestige </span>
        </div>
        <div className="mx-auto sm:mx-0 flex items-center gap-4 text-center">
          <span>Complimentary Express Shipping on Orders Over $150</span>
          <span className="hidden md:inline text-gold">•</span>
          <span className="hidden md:inline">100% Guaranteed Authentic Formulations</span>
        </div>
        <div className="hidden lg:flex items-center gap-3 text-gray-300">
          <span>Tele: 91 9153832633</span>
        </div>
      </div>

      {/* Main Fixed Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-luxury py-3 border-b border-rose/20'
          : 'bg-white py-4 border-b border-rose/15'
          }`}
        style={{ top: isScrolled ? '0' : '29px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Mobile Menu Trigger & Search Trigger */}
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-charcoal hover:text-burgundy transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <button
                onClick={() => setIsSearchModalOpen(true)}
                className="p-2 text-charcoal hover:text-burgundy transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Logo & Name */}
            <Link to="/" onClick={closeAllMenus} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-burgundy to-rose flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="font-serif text-xl font-bold tracking-tighter">RK</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-burgundy group-hover:text-burgundy-dark transition-colors">
                  RK Beauty
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-dark font-semibold -mt-1">
                  Personal Care Marketplace
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - EXACTLY 5 Items */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setIsCategoryOpen(true)}
                      onMouseLeave={() => setIsCategoryOpen(false)}
                    >
                      <button
                        className={`flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold transition-colors py-2 ${location.pathname.startsWith('/category')
                          ? 'text-burgundy border-b-2 border-burgundy pb-1'
                          : 'text-charcoal hover:text-burgundy'
                          }`}
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180 text-burgundy' : 'text-gray-400'
                            }`}
                        />
                      </button>

                      {/* Dropdown Menu - EXACTLY 6 Categories */}
                      {isCategoryOpen && (
                        <div className="absolute top-full -left-20 w-80 bg-white rounded-2xl shadow-2xl border border-rose/25 py-3 z-50 animate-fadeIn overflow-hidden">
                          <div className="px-4 py-2 border-b border-rose/10 bg-ivory/60 flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                              Official Beauty Categories
                            </span>
                            <span className="text-[10px] text-gray-600 font-medium">6 Departments</span>
                          </div>
                          <div className="py-2 divide-y divide-rose/10">
                            {categories.map((cat, idx) => (
                              <Link
                                key={cat.id}
                                to={`/category/${cat.slug}`}
                                onClick={closeAllMenus}
                                className="flex items-center justify-between px-4 py-3 hover:bg-ivory transition-colors group/item"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-serif font-bold text-gold-dark w-4">
                                    0{idx + 1}
                                  </span>
                                  <div>
                                    <h4 className="font-serif text-sm font-bold text-charcoal group-hover/item:text-burgundy transition-colors">
                                      {cat.name}
                                    </h4>
                                    <p className="text-[10px] text-gray-600 truncate max-w-[180px]">
                                      {cat.tagline}
                                    </p>
                                  </div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover/item:text-burgundy group-hover/item:translate-x-1 transition-all" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeAllMenus}
                    className={`text-xs uppercase tracking-widest font-semibold transition-colors py-2 ${isActive
                      ? 'text-burgundy border-b-2 border-burgundy pb-1'
                      : 'text-charcoal hover:text-burgundy'
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search, Account, Wishlist, Cart Bag */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search button (Desktop) */}
              <button
                onClick={() => setIsSearchModalOpen(true)}
                className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-ivory border border-rose/25 text-charcoal hover:border-burgundy hover:text-burgundy text-xs transition-all"
                title="Search Products, Brands & Categories"
              >
                <Search className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-gray-600 pr-4">Search luxury beauty...</span>
                <kbd className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-gray-200 text-gray-600">
                  /
                </kbd>
              </button>

              {/* Account icon */}
              <div className="relative">
                <button
                  onClick={() => setIsAccountModalOpen(!isAccountModalOpen)}
                  className="p-2 text-charcoal hover:text-burgundy hover:bg-ivory rounded-full transition-colors relative"
                  title="My Account"
                  aria-label="My Account"
                >
                  <User className="w-5 h-5" />
                </button>

                {/* Account Popover */}
                {isAccountModalOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-rose/20 py-3 z-50">
                    <div className="px-4 py-2 border-b border-rose/10">
                      <p className="text-xs font-serif font-bold text-charcoal">RK Privilege Member</p>
                      <p className="text-[11px] text-gray-600">guest@rkbeauty.luxury</p>
                    </div>
                    <div className="py-2 text-xs text-charcoal">
                      <button
                        onClick={() => {
                          setIsAccountModalOpen(false);
                          setIsWishlistDrawerOpen(true);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-ivory hover:text-burgundy flex items-center justify-between"
                      >
                        Saved Wishlist ({wishlist.length})
                      </button>
                      <button
                        onClick={() => {
                          setIsAccountModalOpen(false);
                          setIsCartDrawerOpen(true);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-ivory hover:text-burgundy flex items-center justify-between"
                      >
                        Shopping Bag ({cartCount})
                      </button>
                      <Link
                        to="/contact"
                        onClick={() => setIsAccountModalOpen(false)}
                        className="block px-4 py-2 hover:bg-ivory hover:text-burgundy"
                      >
                        Customer Concierge
                      </Link>
                    </div>
                    <div className="pt-2 border-t border-rose/10 px-4">
                      <span className="text-[10px] text-gold-dark font-semibold uppercase tracking-wider flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Complimentary Diamond Tier
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist Icon */}
              <button
                onClick={() => setIsWishlistDrawerOpen(true)}
                className="p-2 text-charcoal hover:text-burgundy hover:bg-ivory rounded-full transition-colors relative"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-dark text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Bag Icon with Dynamic Count */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="p-2 text-charcoal hover:text-burgundy hover:bg-ivory rounded-full transition-colors relative"
                title="Shopping Bag"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-burgundy text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-rose/20 shadow-2xl max-h-[85vh] overflow-y-auto z-40 p-5 divide-y divide-rose/10">
            {/* Search Input for Mobile */}
            <div className="pb-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchModalOpen(true);
                }}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ivory border border-rose/25 text-charcoal text-xs"
              >
                <Search className="w-4 h-4 text-burgundy" />
                <span>Search 6,000+ luxury beauty products...</span>
              </button>
            </div>

            {/* Nav items */}
            <div className="py-3 space-y-2">
              <Link
                to="/"
                onClick={closeAllMenus}
                className="block py-2 text-sm font-semibold uppercase tracking-wider text-charcoal hover:text-burgundy"
              >
                Home
              </Link>
              <Link
                to="/services"
                onClick={closeAllMenus}
                className="block py-2 text-sm font-semibold uppercase tracking-wider text-charcoal hover:text-burgundy"
              >
                Services
              </Link>
              <Link
                to="/contact"
                onClick={closeAllMenus}
                className="block py-2 text-sm font-semibold uppercase tracking-wider text-charcoal hover:text-burgundy"
              >
                Contact
              </Link>
              <Link
                to="/about"
                onClick={closeAllMenus}
                className="block py-2 text-sm font-semibold uppercase tracking-wider text-charcoal hover:text-burgundy"
              >
                About
              </Link>
            </div>

            {/* Mobile Categories - 6 categories */}
            <div className="py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-3">
                Shop by Category (6 Departments)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={closeAllMenus}
                    className="p-3 bg-ivory rounded-xl border border-rose/15 text-charcoal hover:text-burgundy hover:border-burgundy transition-all"
                  >
                    <span className="font-serif text-xs font-bold block">{cat.name}</span>
                    <span className="text-[10px] text-gray-600 block truncate">{cat.tagline}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer so content doesn't get hidden behind fixed header */}
      <div className="h-28 sm:h-24" />
    </>
  );
};
