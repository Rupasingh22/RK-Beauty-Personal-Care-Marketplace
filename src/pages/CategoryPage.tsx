import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Filter,
  SlidersHorizontal,
  ChevronRight,
  X,
  Search,
  Check
} from 'lucide-react';
import { categories } from '../data/categories';
import { brands } from '../data/brands';
import { searchAndFilterProducts } from '../data/productsEngine';
import type { FilterState } from '../types';
import { ProductCard } from '../components/common/ProductCard';

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();

  // Find active category
  const activeCategory = useMemo(() => {
    return categories.find((c) => c.slug === categorySlug) || categories[0];
  }, [categorySlug]);

  // Find the 20 brands belonging to this category
  const categoryBrands = useMemo(() => {
    return brands.filter((b) => b.categorySlug === activeCategory.slug);
  }, [activeCategory]);

  // Filter state
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedMinRating, setSelectedMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<FilterState['sortBy']>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Reset page when category changes
  useEffect(() => {
    setSelectedSubcategory('all');
    setSelectedBrandSlug('all');
    setSelectedPriceRange('all');
    setSelectedMinRating(0);
    setInStockOnly(false);
    setSearchQuery('');
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categorySlug]);

  // Parse price ranges
  const priceLimits = useMemo(() => {
    switch (selectedPriceRange) {
      case 'under-50':
        return { minPrice: 0, maxPrice: 50 };
      case '50-150':
        return { minPrice: 50, maxPrice: 150 };
      case '150-300':
        return { minPrice: 150, maxPrice: 300 };
      case 'above-300':
        return { minPrice: 300, maxPrice: 9999 };
      case 'all':
      default:
        return { minPrice: 0, maxPrice: 9999 };
    }
  }, [selectedPriceRange]);

  // Query engine
  const filterResults = useMemo(() => {
    return searchAndFilterProducts(
      {
        categorySlug: activeCategory.slug,
        subcategory: selectedSubcategory,
        brandSlug: selectedBrandSlug,
        minPrice: priceLimits.minPrice,
        maxPrice: priceLimits.maxPrice,
        minRating: selectedMinRating,
        inStockOnly,
        sortBy,
        searchQuery
      },
      currentPage,
      16
    );
  }, [
    activeCategory.slug,
    selectedSubcategory,
    selectedBrandSlug,
    priceLimits,
    selectedMinRating,
    inStockOnly,
    sortBy,
    searchQuery,
    currentPage
  ]);

  const resetFilters = () => {
    setSelectedSubcategory('all');
    setSelectedBrandSlug('all');
    setSelectedPriceRange('all');
    setSelectedMinRating(0);
    setInStockOnly(false);
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Category Hero Banner */}
      <section className="relative py-20 sm:py-28 bg-charcoal text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={activeCategory.bannerImage}
            alt={activeCategory.name}
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-burgundy/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-4">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-nude/70 uppercase tracking-widest font-medium">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <span>Categories</span>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold font-bold">{activeCategory.name}</span>
          </div>

          {/* Heading & Tagline */}
          <div className="max-w-3xl space-y-3">
            <span className="inline-block bg-white/10 backdrop-blur border border-gold/40 text-gold text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-[0.2em]">
              {activeCategory.tagline}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white">
              {activeCategory.name}
            </h1>
            <p className="text-sm sm:text-base text-nude/90 leading-relaxed font-light">
              {activeCategory.description}
            </p>
          </div>

          {/* Subcategory Pills on Banner */}
          <div className="pt-6 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedSubcategory('all');
                setCurrentPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedSubcategory === 'all'
                  ? 'bg-gold text-charcoal shadow-md font-bold'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              All {activeCategory.name} ({activeCategory.subcategories.length} Subcategories)
            </button>
            {activeCategory.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => {
                  setSelectedSubcategory(sub);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedSubcategory === sub
                    ? 'bg-rose text-white shadow-md font-bold'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 20 Brands Collection in this Category */}
      <section className="py-16 bg-white border-b border-rose/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                Verified Maisons & Formulators
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                20 Prestigious {activeCategory.name} Brands
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Each brand offers its own dedicated brand portal featuring 50 unique formulations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categoryBrands.map((b) => (
              <Link
                key={b.id}
                to={`/brand/${b.slug}`}
                className="group p-3 rounded-xl border border-rose/20 bg-ivory/50 hover:bg-white hover:border-burgundy/40 hover:shadow-luxury transition-all text-center flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden mb-2 border border-rose/30 bg-white">
                  <img src={b.logo} alt={b.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-serif text-xs font-bold text-charcoal group-hover:text-burgundy transition-colors truncate max-w-full">
                  {b.name}
                </h4>
                <span className="text-[10px] text-gold-dark font-medium mt-1">
                  50 Products →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog Section: Sidebar Filters + Product Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Control Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-rose/20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-rose/30 text-xs font-bold uppercase text-charcoal shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-burgundy" />
              <span>Filter Formulations</span>
            </button>
            <p className="text-xs text-gray-500">
              Showing <strong className="text-burgundy">{filterResults.products.length}</strong> of{' '}
              <strong className="text-charcoal">{filterResults.totalCount}</strong> authenticated formulations
            </p>
          </div>

          {/* Search within Category & Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Inline search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search in this category..."
                className="w-full bg-white border border-rose/25 rounded-xl pl-9 pr-3 py-2 text-xs text-charcoal focus:outline-none focus:border-burgundy"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-charcoal"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-gray-400 whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as FilterState['sortBy']);
                  setCurrentPage(1);
                }}
                className="bg-white border border-rose/25 rounded-xl px-3 py-2 text-xs font-medium text-charcoal focus:outline-none focus:border-burgundy"
              >
                <option value="featured">Featured Curations</option>
                <option value="bestselling">Bestselling Popularity</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">New Arrivals First</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2-Column Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block bg-white rounded-2xl p-6 border border-rose/20 shadow-luxury space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-rose/10">
              <span className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                <Filter className="w-4 h-4 text-burgundy" />
                Filter Formulations
              </span>
              <button
                onClick={resetFilters}
                className="text-[11px] font-semibold text-rose-dark hover:text-burgundy transition-colors"
              >
                Reset All
              </button>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                Brand ({categoryBrands.length})
              </label>
              <select
                value={selectedBrandSlug}
                onChange={(e) => {
                  setSelectedBrandSlug(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-ivory border border-rose/20 rounded-xl px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-burgundy"
              >
                <option value="all">All Brands</option>
                {categoryBrands.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                Subcategory
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                <button
                  onClick={() => {
                    setSelectedSubcategory('all');
                    setCurrentPage(1);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedSubcategory === 'all'
                      ? 'bg-burgundy text-white font-bold'
                      : 'text-gray-600 hover:bg-ivory'
                  }`}
                >
                  <span>All Subcategories</span>
                  {selectedSubcategory === 'all' && <Check className="w-3.5 h-3.5" />}
                </button>
                {activeCategory.subcategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => {
                      setSelectedSubcategory(sub);
                      setCurrentPage(1);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedSubcategory === sub
                        ? 'bg-burgundy text-white font-bold'
                        : 'text-gray-600 hover:bg-ivory'
                    }`}
                  >
                    <span>{sub}</span>
                    {selectedSubcategory === sub && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Ranges */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                Price Range
              </label>
              <div className="space-y-1.5 text-xs text-gray-600">
                {[
                  { label: 'All Price Ranges', val: 'all' },
                  { label: 'Under $50', val: 'under-50' },
                  { label: '$50 to $150', val: '50-150' },
                  { label: '$150 to $300', val: '150-300' },
                  { label: '$300 and Above', val: 'above-300' }
                ].map((item) => (
                  <label key={item.val} className="flex items-center gap-2 cursor-pointer hover:text-burgundy">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === item.val}
                      onChange={() => {
                        setSelectedPriceRange(item.val);
                        setCurrentPage(1);
                      }}
                      className="text-burgundy focus:ring-burgundy"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="pt-2 border-t border-rose/10 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal">
                In-Stock Only
              </span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => {
                  setInStockOnly(e.target.checked);
                  setCurrentPage(1);
                }}
                className="w-4 h-4 rounded text-burgundy focus:ring-burgundy"
              />
            </div>
          </aside>

          {/* Product Grid & Pagination */}
          <div className="lg:col-span-3 space-y-8">
            {filterResults.products.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-rose/20 shadow-sm space-y-3">
                <span className="text-gold-dark text-xs font-bold uppercase tracking-widest">
                  No Matching Results
                </span>
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  No Formulations Found
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Try broadening your price filters, selecting "All Subcategories", or clearing your search keywords.
                </p>
                <div className="pt-3">
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filterResults.products.map((prod) => (
                    <ProductCard key={prod.id} product={prod} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {filterResults.totalPages > 1 && (
                  <div className="pt-8 flex items-center justify-center gap-2 border-t border-rose/20">
                    <button
                      onClick={() => {
                        setCurrentPage(Math.max(1, currentPage - 1));
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      disabled={currentPage === 1}
                      className="px-4 py-2 rounded-lg border border-rose/30 text-xs font-bold text-charcoal disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white"
                    >
                      ← Previous
                    </button>

                    <span className="px-4 text-xs font-serif font-bold text-charcoal">
                      Page {filterResults.currentPage} of {filterResults.totalPages}
                    </span>

                    <button
                      onClick={() => {
                        setCurrentPage(Math.min(filterResults.totalPages, currentPage + 1));
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      disabled={currentPage === filterResults.totalPages}
                      className="px-4 py-2 rounded-lg border border-rose/30 text-xs font-bold text-charcoal disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white p-6 shadow-2xl flex flex-col space-y-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-rose/20">
                <span className="font-serif text-lg font-bold text-charcoal">Filters</span>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                  Brand ({categoryBrands.length})
                </label>
                <select
                  value={selectedBrandSlug}
                  onChange={(e) => {
                    setSelectedBrandSlug(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-ivory border border-rose/20 rounded-xl px-3 py-2 text-xs text-charcoal"
                >
                  <option value="all">All Brands</option>
                  {categoryBrands.map((b) => (
                    <option key={b.id} value={b.slug}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-rose/20">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3 bg-burgundy text-white font-bold text-xs uppercase rounded-xl"
                >
                  Apply Filters ({filterResults.totalCount} Products)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
