import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Sparkles, Star } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { searchAndFilterProducts } from '../../data/productsEngine';
import { categories } from '../../data/categories';
import { brands } from '../../data/brands';

export const SearchModal: React.FC = () => {
  const { isSearchModalOpen, setIsSearchModalOpen } = useShop();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchAndFilterProducts({ searchQuery: query }, 1, 8).products;
  }, [query]);

  if (!isSearchModalOpen) return null;

  const handleSelectProduct = (productId: string) => {
    setIsSearchModalOpen(false);
    navigate(`/product/${productId}`);
  };

  const handleSelectCategory = (slug: string) => {
    setIsSearchModalOpen(false);
    navigate(`/category/${slug}`);
  };

  const handleSelectBrand = (slug: string) => {
    setIsSearchModalOpen(false);
    navigate(`/brand/${slug}`);
  };

  const trendingQueries = ['Hyaluronic Acid', 'Velvet Matte Lipstick', 'Argan Oil', 'Baccarat Rouge', 'LED Mask', 'Bond Repair'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={() => setIsSearchModalOpen(false)}
      />

      <div className="min-h-screen px-4 text-center flex items-start justify-center pt-16 sm:pt-24">
        <div className="inline-block w-full max-w-3xl p-6 my-8 text-left align-middle transition-all transform bg-white rounded-2xl shadow-2xl relative z-10 border border-gold/30">
          {/* Search Input Bar */}
          <div className="relative flex items-center border-b-2 border-burgundy pb-3">
            <Search className="w-6 h-6 text-burgundy mr-3 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, luxury brand, category, or beauty concern..."
              className="w-full text-base sm:text-lg bg-transparent border-none focus:outline-none text-charcoal placeholder-gray-400 font-sans"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 text-gray-400 hover:text-charcoal mr-2"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setIsSearchModalOpen(false)}
              className="p-1 text-gray-400 hover:text-charcoal"
            >
              <span className="text-xs font-semibold uppercase tracking-wider bg-ivory px-2 py-1 rounded border border-gray-200">
                ESC
              </span>
            </button>
          </div>

          {/* Trending Searches */}
          {!query && (
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Trending Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {trendingQueries.map((item) => (
                    <button
                      key={item}
                      onClick={() => setQuery(item)}
                      className="px-3.5 py-1.5 bg-ivory hover:bg-blush text-charcoal text-xs rounded-full border border-rose/30 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Categories */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Explore by Category
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.slug)}
                      className="p-2.5 bg-ivory/60 hover:bg-rose/10 border border-rose/20 rounded-xl text-left flex items-center justify-between group transition-colors"
                    >
                      <span className="text-xs font-serif font-semibold text-charcoal group-hover:text-burgundy">
                        {cat.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-burgundy group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Featured Luxury Brands */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Iconic Houses & Brands
                </p>
                <div className="flex flex-wrap gap-2">
                  {brands.slice(0, 8).map((b) => (
                    <button
                      key={b.id}
                      onClick={() => handleSelectBrand(b.slug)}
                      className="px-3 py-1 bg-white hover:bg-ivory text-charcoal text-xs font-medium rounded-lg border border-gray-200 hover:border-gold transition-colors"
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results Grid */}
          {query && (
            <div className="mt-6 max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  <p className="font-serif text-lg text-charcoal mb-1">No products found for "{query}"</p>
                  <p className="text-xs text-gray-400">Try searching for keywords like "Serum", "Lipstick", "Olaplex", or "Chanel".</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b border-gray-100">
                    <span>Found {results.length} relevant results</span>
                    <span className="text-gold-dark font-medium">Click to view product detail</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {results.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product.id)}
                        className="flex gap-3 p-2.5 rounded-xl border border-rose/15 hover:border-burgundy/40 bg-white hover:bg-ivory/50 transition-all cursor-pointer group"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-16 rounded-lg object-cover bg-ivory shrink-0 border border-gray-100"
                        />
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark truncate">
                              {product.brandName}
                            </p>
                            <h4 className="font-serif text-xs font-semibold text-charcoal group-hover:text-burgundy line-clamp-1">
                              {product.name}
                            </h4>
                          </div>

                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs font-bold text-burgundy">
                              ${product.discountedPrice}
                            </span>
                            <div className="flex items-center gap-1 text-[11px] text-amber-500">
                              <Star className="w-3 h-3 fill-current" />
                              <span className="font-semibold">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
