import React from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
    isWishlistDrawerOpen,
    setIsWishlistDrawerOpen
  } = useShop();

  if (!isWishlistDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsWishlistDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-rose/20 flex items-center justify-between bg-ivory">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-rose/20 flex items-center justify-center text-rose-dark">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-charcoal">My Wishlist</h2>
                <p className="text-xs text-gray-500">{wishlist.length} saved beauty treasures</p>
              </div>
            </div>
            <button
              onClick={() => setIsWishlistDrawerOpen(false)}
              className="p-2 text-gray-400 hover:text-charcoal hover:bg-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-rose/10">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
                <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center text-rose-dark/40 mb-4 border border-rose/20">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal mb-1">Your wishlist is empty</h3>
                <p className="text-xs text-gray-400 max-w-xs mb-6">
                  Save your desired skincare creams, couture lipstick shades, and bespoke fragrances for later.
                </p>
                <button
                  onClick={() => setIsWishlistDrawerOpen(false)}
                  className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              wishlist.map((product) => (
                <div key={product.id} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setIsWishlistDrawerOpen(false)}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-ivory shrink-0 border border-rose/20"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] uppercase font-bold text-gold-dark tracking-wider">
                          {product.brandName}
                        </span>
                        <button
                          onClick={() => removeFromWishlist(product.id)}
                          className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => setIsWishlistDrawerOpen(false)}
                        className="font-serif text-sm font-semibold text-charcoal hover:text-burgundy transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>

                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-sm font-bold text-burgundy">${product.discountedPrice}</span>
                        {product.discountPercentage > 0 && (
                          <span className="text-xs text-gray-400 line-through">${product.regularPrice}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        removeFromWishlist(product.id);
                      }}
                      className="mt-2.5 py-1.5 px-3 bg-burgundy hover:bg-burgundy-dark text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors self-start"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Move to Bag
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlist.length > 0 && (
            <div className="p-5 border-t border-rose/20 bg-ivory">
              <Link
                to="/category/skincare"
                onClick={() => setIsWishlistDrawerOpen(false)}
                className="w-full py-3 bg-white border border-rose/40 hover:border-burgundy text-burgundy rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                Continue Browsing
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
