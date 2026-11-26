import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { addToCart, isInWishlist, toggleWishlist, setQuickViewProduct } = useShop();
  const wishlisted = isInWishlist(product.id);

  return (
    <div
      className={`group relative flex flex-col bg-white rounded-xl border border-rose/20 overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-300 transform hover:-translate-y-1 ${className}`}
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-ivory/50">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.discountPercentage > 0 && (
            <span className="inline-block bg-burgundy text-white text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              -{product.discountPercentage}% OFF
            </span>
          )}
          {product.isBestseller && (
            <span className="inline-block bg-gold-dark text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              Bestseller
            </span>
          )}
          {product.isNewArrival && (
            <span className="inline-block bg-rose-dark text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 z-10 ${
            wishlisted
              ? 'bg-burgundy text-white shadow-md'
              : 'bg-white/80 backdrop-blur-md text-charcoal hover:bg-white hover:text-burgundy shadow-sm'
          }`}
          title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current text-white' : ''}`} />
        </button>

        {/* Floating Quick Action Bar */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-center gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-white/95 backdrop-blur text-charcoal hover:text-burgundy text-xs font-medium rounded-lg shadow-md hover:bg-white transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className="flex items-center justify-center p-2 bg-burgundy hover:bg-burgundy-dark text-white rounded-lg shadow-md transition-colors"
            title="Add to Shopping Bag"
            aria-label="Add to Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-1">
        {/* Brand & Subcategory */}
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider mb-1">
          <Link
            to={`/brand/${product.brandId.replace('brand-', '')}`}
            className="font-medium text-gold-dark hover:text-burgundy transition-colors truncate max-w-[65%]"
          >
            {product.brandName}
          </Link>
          <span className="text-gray-600 truncate max-w-[35%]">{product.subcategory}</span>
        </div>

        {/* Product Title */}
        <Link
          to={`/product/${product.id}`}
          className="font-serif text-sm font-semibold text-charcoal hover:text-burgundy transition-colors line-clamp-2 min-h-[2.5rem] mb-2"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex text-amber-600">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-charcoal">{product.rating}</span>
          <span className="text-[11px] text-gray-600">({product.reviewCount})</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto pt-2 border-t border-rose/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-burgundy">${product.discountedPrice}</span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-gray-600 line-through">${product.regularPrice}</span>
            )}
          </div>
          
          <button
            onClick={() => addToCart(product, 1)}
            className="text-xs font-semibold uppercase tracking-wider text-burgundy hover:text-gold-dark transition-colors flex items-center gap-1"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
};
