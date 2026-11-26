import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  ArrowRight,
  Share2,
  CheckCircle2,
  Package
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/productsEngine';
import { brands } from '../data/brands';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart, isInWishlist, toggleWishlist, setIsCartDrawerOpen } = useShop();

  const product = useMemo(() => {
    return productId ? getProductById(productId) : undefined;
  }, [productId]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedShade, setSelectedShade] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'ingredients' | 'usage' | 'reviews'>('specs');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setQuantity(1);
    setSelectedShade(undefined);
    setSelectedSize(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-3xl border border-rose/20 shadow-2xl max-w-md space-y-4">
          <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center text-burgundy mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-charcoal">Product Not Found</h2>
          <p className="text-xs text-gray-500">
            The requested beauty formulation may have moved or been updated in our catalog.
          </p>
          <div className="pt-2">
            <Link
              to="/category/skincare"
              className="px-6 py-3 bg-burgundy text-white rounded-xl text-xs font-bold uppercase tracking-wider inline-block"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const brand = brands.find((b) => b.id === product.brandId);
  const relatedProducts = getRelatedProducts(product, 4);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(
      product,
      quantity,
      product.variants?.[0]?.name,
      selectedShade || product.shades?.[0]?.name,
      selectedSize || product.sizes?.[0]
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCartDrawerOpen(true);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-rose/15 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-burgundy">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link to={`/category/${product.categorySlug}`} className="hover:text-burgundy capitalize">
              {product.categorySlug.replace('-', ' ')}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            {brand && (
              <>
                <Link to={`/brand/${brand.slug}`} className="hover:text-burgundy">
                  {brand.name}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              </>
            )}
            <span className="text-burgundy font-bold truncate max-w-xs">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Product Layout */}
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery Left (7 Cols on LG) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary High-Res Viewer */}
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white border border-rose/20 shadow-luxury group">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Floating Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.discountPercentage > 0 && (
                  <span className="bg-burgundy text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    -{product.discountPercentage}% OFF
                  </span>
                )}
                {product.isBestseller && (
                  <span className="bg-gold-dark text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Share & Wishlist quick actions */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-white/90 backdrop-blur text-charcoal hover:text-burgundy hover:bg-white shadow-md transition-all"
                  title="Share link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded-full shadow-md transition-all ${
                    wishlisted
                      ? 'bg-burgundy text-white'
                      : 'bg-white/90 backdrop-blur text-charcoal hover:text-burgundy hover:bg-white'
                  }`}
                  title={wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {copiedLink && (
                <div className="absolute bottom-4 inset-x-4 bg-charcoal text-white text-xs font-medium py-2 text-center rounded-xl shadow-xl">
                  Product Link Copied to Clipboard!
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-burgundy ring-2 ring-burgundy/20 shadow-md scale-105'
                      : 'border-rose/25 opacity-70 hover:opacity-100 bg-white'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Purchasing Console Right (5 Cols on LG) */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl border border-rose/25 shadow-luxury space-y-6">
            {/* Brand, Subcategory & Title */}
            <div>
              <div className="flex items-center justify-between">
                {brand ? (
                  <Link
                    to={`/brand/${brand.slug}`}
                    className="text-xs font-bold uppercase tracking-widest text-gold-dark hover:text-burgundy transition-colors"
                  >
                    {brand.name}
                  </Link>
                ) : (
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                    {product.brandName}
                  </span>
                )}
                <span className="text-xs text-gray-600 font-medium">{product.subcategory}</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1.5 leading-snug">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-amber-600">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-charcoal">{product.rating}</span>
                <span className="text-xs text-gray-600">({product.reviewCount} verified reviews)</span>
                <span className="text-xs text-gray-600">•</span>
                <span className="text-[11px] text-gray-600">ID: {product.id}</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="p-4 bg-ivory rounded-2xl border border-rose/15 flex items-baseline justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-burgundy">
                    ${product.discountedPrice}
                  </span>
                  {product.discountPercentage > 0 && (
                    <span className="text-sm text-gray-600 line-through">
                      ${product.regularPrice}
                    </span>
                  )}
                </div>
                {product.discountPercentage > 0 && (
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    Save ${product.regularPrice - product.discountedPrice} ({product.discountPercentage}% Off)
                  </p>
                )}
              </div>

              <div className="text-right">
                <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  In Stock ({product.stock} units)
                </span>
                <p className="text-[10px] text-gray-600 mt-0.5">Ready for immediate dispatch</p>
              </div>
            </div>

            {/* Shades selector if cosmetics */}
            {product.shades && product.shades.length > 0 && (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal">
                  Available Shades:{' '}
                  <span className="text-burgundy font-normal">
                    {selectedShade || product.shades[0].name}
                  </span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.shades.map((shade) => (
                    <button
                      key={shade.name}
                      onClick={() => setSelectedShade(shade.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        (selectedShade || product.shades![0].name) === shade.name
                          ? 'border-burgundy ring-2 ring-burgundy/40 scale-110'
                          : 'border-white shadow-sm'
                      }`}
                      style={{ backgroundColor: shade.hex }}
                      title={shade.name}
                    >
                      {(selectedShade || product.shades![0].name) === shade.name && (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector if fragrances or standard */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal">
                  Product Volume / Size:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 text-xs rounded-xl border font-semibold transition-all ${
                        (selectedSize || product.sizes![0]) === size
                          ? 'bg-burgundy text-white border-burgundy shadow-md'
                          : 'bg-ivory text-charcoal border-rose/20 hover:border-gold'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <div className="flex items-center border border-rose/30 rounded-2xl overflow-hidden bg-ivory w-32 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3.5 text-gray-500 hover:text-burgundy hover:bg-white transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-sm text-charcoal">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3.5 text-gray-500 hover:text-burgundy hover:bg-white transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 bg-gradient-to-r from-gold-dark to-gold hover:from-gold hover:to-gold-light text-charcoal rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-md"
              >
                Buy Now with 1-Click
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="pt-4 border-t border-rose/15 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold-dark shrink-0" />
                <span>{product.deliveryEstimate} (Orders over $150)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Guaranteed Authentic Direct from {product.brandName}</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-gold-dark shrink-0" />
                <span>30-Day Complimentary Return Policy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Specifications, Ingredients, Usage Rituals, Customer Reviews */}
        <div className="mt-20 bg-white rounded-3xl p-8 sm:p-12 border border-rose/25 shadow-luxury">
          {/* Tabs bar */}
          <div className="flex flex-wrap gap-2 border-b border-rose/20 pb-4 mb-8">
            {[
              { id: 'specs', label: 'Product Specifications' },
              { id: 'ingredients', label: 'Ingredients & Bio-Actives' },
              { id: 'usage', label: 'Usage Ritual & Application' },
              { id: 'reviews', label: `Customer Reviews (${product.reviews.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-burgundy text-white shadow-md'
                    : 'bg-ivory text-charcoal hover:bg-rose/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Specifications */}
          {activeTab === 'specs' && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="font-serif text-xl font-bold text-charcoal">
                Category-Specific Technical Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="p-4 bg-ivory rounded-xl border border-rose/15 flex justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal">{key}</span>
                    <span className="text-xs text-gray-600 text-right">{val}</span>
                  </div>
                ))}
                <div className="p-4 bg-ivory rounded-xl border border-rose/15 flex justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal">Category Department</span>
                  <span className="text-xs text-gray-600 text-right capitalize">{product.categorySlug.replace('-', ' ')}</span>
                </div>
                <div className="p-4 bg-ivory rounded-xl border border-rose/15 flex justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal">Maison Heritage</span>
                  <span className="text-xs text-gray-600 text-right">{product.brandName}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Ingredients */}
          {activeTab === 'ingredients' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif text-xl font-bold text-charcoal">
                Active Complexes & Complete Formulations
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-ivory p-6 rounded-2xl border border-rose/20 font-mono">
                {product.ingredients || 'Formulated with ultra-purified carrier bases and patented active botanical botanicals.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                <span>Formulated without parabens, sulfates, phthalates, or synthetic microplastics.</span>
              </div>
            </div>
          )}

          {/* Tab 3: Usage Rituals */}
          {activeTab === 'usage' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif text-xl font-bold text-charcoal">
                Recommended Professional Application Ritual
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-ivory p-6 rounded-2xl border border-rose/20">
                {product.usageInstructions}
              </p>
              <div className="p-4 bg-blush/30 rounded-xl border border-rose/15 text-xs text-charcoal">
                <strong>Esthetician Advisory Tip:</strong> For optimal cellular penetration, gently pat rather than rubbing vigorously. Store in a cool, shaded vanity away from direct thermal heat.
              </div>
            </div>
          )}

          {/* Tab 4: Customer Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-rose/20">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal">Verified Customer Ratings</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <span className="font-serif text-xl font-bold text-charcoal">{product.rating} / 5.0</span>
                    <span className="text-xs text-gray-500">Based on {product.reviewCount} verified purchases</span>
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="p-6 bg-ivory rounded-2xl border border-rose/15 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-sm font-bold text-charcoal">{rev.author}</span>
                        {rev.verifiedBuyer && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified Buyer
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">{rev.date}</span>
                    </div>

                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <h4 className="font-serif text-sm font-bold text-charcoal">{rev.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">{rev.comment}</p>
                    <p className="text-[10px] text-gray-400">{rev.helpfulCount} people found this review helpful</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.25em]">
                  Complementary Formulations
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                  You May Also Admire
                </h3>
              </div>
              <Link
                to={`/category/${product.categorySlug}`}
                className="text-xs font-bold uppercase tracking-wider text-burgundy hover:text-gold-dark flex items-center gap-1"
              >
                View Category
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
