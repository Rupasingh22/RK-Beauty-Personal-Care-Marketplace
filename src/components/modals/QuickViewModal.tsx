import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Star, Heart, ShoppingBag, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, isInWishlist, toggleWishlist } = useShop();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedShade, setSelectedShade] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  if (!quickViewProduct) return null;

  const wishlisted = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(
      quickViewProduct,
      quantity,
      quickViewProduct.variants?.[0]?.name,
      selectedShade || quickViewProduct.shades?.[0]?.name,
      selectedSize || quickViewProduct.sizes?.[0]
    );
    setQuickViewProduct(null);
  };

  const handleBuyNow = () => {
    addToCart(
      quickViewProduct,
      quantity,
      quickViewProduct.variants?.[0]?.name,
      selectedShade || quickViewProduct.shades?.[0]?.name,
      selectedSize || quickViewProduct.sizes?.[0]
    );
    setQuickViewProduct(null);
    navigate(`/product/${quickViewProduct.id}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="min-h-screen px-4 text-center flex items-center justify-center py-8">
        <div className="inline-block w-full max-w-4xl p-6 sm:p-8 my-8 text-left align-middle transition-all transform bg-white rounded-2xl shadow-2xl relative z-10 border border-gold/30">
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-charcoal hover:bg-ivory rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Gallery Left */}
            <div className="space-y-4">
              <div className="aspect-square rounded-xl overflow-hidden bg-ivory border border-rose/20 relative">
                <img
                  src={quickViewProduct.images[selectedImageIndex] || quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                {quickViewProduct.discountPercentage > 0 && (
                  <span className="absolute top-3 left-3 bg-burgundy text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    -{quickViewProduct.discountPercentage}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {quickViewProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === idx ? 'border-burgundy shadow-md scale-105' : 'border-gray-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info Right */}
            <div className="flex flex-col space-y-4">
              {/* Brand and category */}
              <div>
                <Link
                  to={`/brand/${quickViewProduct.brandId.replace('brand-', '')}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="text-xs uppercase font-bold text-gold-dark tracking-widest hover:text-burgundy transition-colors"
                >
                  {quickViewProduct.brandName}
                </Link>
                <h2 className="font-serif text-2xl font-bold text-charcoal mt-1">
                  {quickViewProduct.name}
                </h2>
                <p className="text-xs text-gray-400 capitalize mt-0.5">
                  Category: {quickViewProduct.categorySlug.replace('-', ' ')} • {quickViewProduct.subcategory}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(quickViewProduct.rating) ? 'fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-charcoal">{quickViewProduct.rating}</span>
                <span className="text-xs text-gray-400">({quickViewProduct.reviewCount} customer reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl font-bold text-burgundy">
                  ${quickViewProduct.discountedPrice}
                </span>
                {quickViewProduct.discountPercentage > 0 && (
                  <span className="text-sm text-gray-400 line-through">
                    ${quickViewProduct.regularPrice}
                  </span>
                )}
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  In Stock ({quickViewProduct.stock} units)
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 leading-relaxed border-t border-b border-rose/15 py-3">
                {quickViewProduct.shortDescription || quickViewProduct.description}
              </p>

              {/* Shades selector if cosmetics */}
              {quickViewProduct.shades && quickViewProduct.shades.length > 0 && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Select Shade: <span className="text-burgundy font-normal">{selectedShade || quickViewProduct.shades[0].name}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.shades.map((shade) => (
                      <button
                        key={shade.name}
                        onClick={() => setSelectedShade(shade.name)}
                        className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                          (selectedShade || quickViewProduct.shades![0].name) === shade.name
                            ? 'border-burgundy ring-2 ring-burgundy/30 scale-110'
                            : 'border-white shadow-sm'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                        title={shade.name}
                      >
                        {(selectedShade || quickViewProduct.shades![0].name) === shade.name && (
                          <Check className="w-3 h-3 text-white drop-shadow" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector if perfumes */}
              {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Volume / Size:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 text-xs rounded-lg border font-medium transition-all ${
                          (selectedSize || quickViewProduct.sizes![0]) === size
                            ? 'bg-burgundy text-white border-burgundy shadow-sm'
                            : 'bg-ivory text-charcoal border-gray-200 hover:border-gold'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <div className="flex items-center border border-rose/30 rounded-xl overflow-hidden bg-white w-32 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-gray-500 hover:bg-ivory hover:text-burgundy transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center text-sm font-semibold text-charcoal">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-500 hover:bg-ivory hover:text-burgundy transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-5 bg-burgundy hover:bg-burgundy-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>

                <button
                  onClick={handleBuyNow}
                  className="py-3 px-5 bg-gold-dark hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  Buy Now
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`p-3 rounded-xl border transition-colors flex items-center justify-center ${
                    wishlisted
                      ? 'bg-rose/20 border-rose text-rose-dark'
                      : 'border-gray-200 hover:bg-ivory text-gray-400 hover:text-rose-dark'
                  }`}
                  title={wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* View Full Product Link */}
              <div className="pt-2 flex items-center justify-between border-t border-rose/10 text-xs text-gray-500">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Authentic Guaranteed</span>
                </div>
                <Link
                  to={`/product/${quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="text-burgundy font-bold hover:text-gold-dark transition-colors flex items-center gap-1"
                >
                  View Complete Specifications & Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
