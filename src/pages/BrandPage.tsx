import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Search,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Calendar,
  Quote
} from 'lucide-react';
import { brands } from '../data/brands';
import { categories } from '../data/categories';
import { getProductsByBrand } from '../data/productsEngine';
import { ProductCard } from '../components/common/ProductCard';

export const BrandPage: React.FC = () => {
  const { brandSlug } = useParams<{ brandSlug: string }>();

  // Lookup brand
  const brand = useMemo(() => {
    return (
      brands.find((b) => b.slug === brandSlug || b.id === brandSlug || b.id === `brand-${brandSlug}`) ||
      brands[0]
    );
  }, [brandSlug]);

  // Lookup parent category
  const category = useMemo(() => {
    return categories.find((c) => c.slug === brand.categorySlug) || categories[0];
  }, [brand.categorySlug]);

  // Fetch all 50 brand-specific products
  const allBrandProducts = useMemo(() => {
    return getProductsByBrand(brand.slug);
  }, [brand.slug]);

  // Tab & Filter states
  const [activeTab, setActiveTab] = useState<'all' | 'bestselling' | 'new-arrivals' | 'featured'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Reset filters when brand changes
  useEffect(() => {
    setActiveTab('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [brandSlug]);

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    let list = [...allBrandProducts];

    // Tab filter
    if (activeTab === 'bestselling') {
      list = list.filter((p) => p.isBestseller);
    } else if (activeTab === 'new-arrivals') {
      list = list.filter((p) => p.isNewArrival);
    } else if (activeTab === 'featured') {
      list = list.filter((p) => p.isFeatured);
    }

    // Subcategory filter
    if (selectedSubcategory !== 'all') {
      list = list.filter((p) => p.subcategory.toLowerCase() === selectedSubcategory.toLowerCase());
    }

    // Brand-specific search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q));
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return list;
  }, [allBrandProducts, activeTab, selectedSubcategory, searchQuery, sortBy]);

  // Pagination (16 per page)
  const pageSize = 16;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, currentPage]);

  // Related brands from same category
  const relatedBrands = useMemo(() => {
    return brands.filter((b) => b.categorySlug === brand.categorySlug && b.id !== brand.id).slice(0, 5);
  }, [brand]);

  // Subcategories present in this brand's catalog
  const availableSubcategories = useMemo(() => {
    const set = new Set(allBrandProducts.map((p) => p.subcategory));
    return Array.from(set);
  }, [allBrandProducts]);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Brand Hero Banner */}
      <section className="relative h-72 sm:h-96 w-full overflow-hidden bg-charcoal text-white">
        <img
          src={brand.banner}
          alt={brand.name}
          className="w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />

        {/* Breadcrumbs */}
        <div className="absolute top-6 left-4 sm:left-8 z-10 flex items-center gap-2 text-xs text-nude/70 uppercase tracking-widest font-medium">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
          <Link to={`/category/${category.slug}`} className="hover:text-white transition-colors">
            {category.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold font-bold">{brand.name}</span>
        </div>
      </section>

      {/* Brand Header Overview Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose/20 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-rose/15">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-white shrink-0">
                <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                    {brand.name}
                  </h1>
                  <span title="Verified Brand House">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  </span>
                </div>
                <p className="text-xs text-gold-dark font-bold uppercase tracking-wider mt-0.5">
                  Prestige {category.name} Maison • {allBrandProducts.length} Authenticated Listings
                </p>
              </div>
            </div>

            {/* Quick Origin & Founded Tags */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5 bg-ivory px-3 py-1.5 rounded-xl border border-rose/15">
                <MapPin className="w-3.5 h-3.5 text-burgundy" />
                <span>Origin: <strong>{brand.origin}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-ivory px-3 py-1.5 rounded-xl border border-rose/15">
                <Calendar className="w-3.5 h-3.5 text-burgundy" />
                <span>Founded: <strong>{brand.foundedYear}</strong></span>
              </div>
            </div>
          </div>

          {/* Introduction & History Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-serif text-xl font-bold text-charcoal">
                Brand Introduction & Overview
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {brand.description}
              </p>
              <h4 className="font-serif text-base font-bold text-charcoal pt-2">
                Heritage & Historical Legacy
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {brand.history}
              </p>
            </div>

            {/* Brand Quote Box */}
            <div className="lg:col-span-4 bg-blush/40 p-6 rounded-2xl border border-rose/20 relative space-y-3">
              <Quote className="w-8 h-8 text-burgundy/20" />
              <p className="font-serif text-sm italic text-charcoal leading-relaxed">
                "{brand.featuredQuote}"
              </p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-gold-dark">
                Official Maison Philosophy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Product Catalog Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Tabs: All Products, Bestselling, New Arrivals, Featured */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-rose/20 pb-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `All Products (${allBrandProducts.length})` },
              { id: 'bestselling', label: 'Bestselling Icons' },
              { id: 'new-arrivals', label: 'New Arrivals' },
              { id: 'featured', label: 'Featured Collections' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as typeof activeTab);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-burgundy text-white shadow-md'
                    : 'bg-white text-charcoal hover:bg-ivory border border-rose/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
            <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">Subcategory:</span>
            <select
              value={selectedSubcategory}
              onChange={(e) => {
                setSelectedSubcategory(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-rose/25 rounded-xl px-3 py-1.5 text-xs text-charcoal focus:outline-none focus:border-burgundy"
            >
              <option value="all">All Subcategories</option>
              {availableSubcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand Search & Sort Tool Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand-Specific Search */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={`Search within ${brand.name}...`}
              className="w-full bg-white border border-rose/25 rounded-xl pl-9 pr-3 py-2 text-xs text-charcoal focus:outline-none focus:border-burgundy"
            />
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-gray-400 whitespace-nowrap">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-white border border-rose/25 rounded-xl px-3 py-2 text-xs font-medium text-charcoal focus:outline-none focus:border-burgundy"
            >
              <option value="featured">Maison Featured</option>
              <option value="rating">Top Customer Ratings</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-rose/20 shadow-sm space-y-3">
            <h3 className="font-serif text-2xl font-bold text-charcoal">
              No matching {brand.name} products found
            </h3>
            <p className="text-xs text-gray-500">
              Clear your search keyword or reset subcategory filters to view the full 50 products.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubcategory('all');
                setActiveTab('all');
              }}
              className="mt-3 px-6 py-2.5 bg-burgundy text-white rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="pt-8 flex items-center justify-center gap-2 border-t border-rose/20">
            <button
              onClick={() => {
                setCurrentPage(Math.max(1, currentPage - 1));
                window.scrollTo({ top: 500, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-rose/30 text-xs font-bold text-charcoal disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white"
            >
              ← Previous
            </button>

            <span className="px-4 text-xs font-serif font-bold text-charcoal">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => {
                setCurrentPage(Math.min(totalPages, currentPage + 1));
                window.scrollTo({ top: 500, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-rose/30 text-xs font-bold text-charcoal disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white"
            >
              Next →
            </button>
          </div>
        )}
      </section>

      {/* Related Brands Section */}
      <section className="py-16 bg-blush/30 border-t border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                Explore More in {category.name}
              </span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-1">
                Related {category.name} Maisons
              </h3>
            </div>
            <Link
              to={`/category/${category.slug}`}
              className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark flex items-center gap-1"
            >
              View All 20 Brands
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {relatedBrands.map((rb) => (
              <Link
                key={rb.id}
                to={`/brand/${rb.slug}`}
                className="bg-white p-4 rounded-2xl border border-rose/20 hover:border-burgundy/40 shadow-sm hover:shadow-luxury transition-all text-center flex flex-col items-center justify-between group"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden mb-2 border border-rose/20 bg-ivory">
                  <img src={rb.logo} alt={rb.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-serif text-xs font-bold text-charcoal group-hover:text-burgundy transition-colors truncate max-w-full">
                  {rb.name}
                </h4>
                <span className="text-[10px] text-gray-400 mt-1">
                  Est. {rb.foundedYear}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
