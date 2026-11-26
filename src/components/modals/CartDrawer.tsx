import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartTax,
    cartTotal,
    freeShippingProgress,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartDrawerOpen,
    setIsCartDrawerOpen
  } = useShop();

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-rose/20 flex items-center justify-between bg-ivory">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-charcoal">Shopping Bag</h2>
                <p className="text-xs text-gray-500">{cartCount} {cartCount === 1 ? 'item' : 'items'} selected</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 text-gray-400 hover:text-charcoal hover:bg-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="p-4 bg-blush/40 border-b border-rose/15 text-xs">
            <div className="flex items-center justify-between font-medium mb-1.5 text-charcoal">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                {cartSubtotal >= 150 ? (
                  <span className="text-emerald-700 font-bold">You unlocked Complimentary Express Delivery!</span>
                ) : (
                  <span>Add <strong className="text-burgundy">${150 - cartSubtotal}</strong> more for Complimentary Delivery</span>
                )}
              </span>
              <span className="font-bold">{freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-rose/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose to-burgundy transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-rose/10">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
                <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center text-burgundy/40 mb-4 border border-rose/20">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal mb-1">Your bag is empty</h3>
                <p className="text-xs text-gray-400 max-w-xs mb-6">
                  Explore our luxury beauty collections to find extraordinary skincare, makeup, and perfumes.
                </p>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="px-6 py-2.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedVariant || ''}-${item.selectedShade || ''}`} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-ivory shrink-0 border border-rose/20"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gold-dark tracking-wider">
                          {item.product.brandName}
                        </p>
                        <Link
                          to={`/product/${item.product.id}`}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="font-serif text-sm font-semibold text-charcoal hover:text-burgundy transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Variant tags */}
                    {(item.selectedVariant || item.selectedShade || item.selectedSize) && (
                      <div className="mt-1 flex flex-wrap gap-1 text-[10px] text-gray-500">
                        {item.selectedVariant && <span className="bg-ivory px-1.5 py-0.5 rounded border border-rose/10">{item.selectedVariant}</span>}
                        {item.selectedShade && <span className="bg-ivory px-1.5 py-0.5 rounded border border-rose/10">{item.selectedShade}</span>}
                        {item.selectedSize && <span className="bg-ivory px-1.5 py-0.5 rounded border border-rose/10">{item.selectedSize}</span>}
                      </div>
                    )}

                    {/* Controls & Price */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-rose/30 rounded-lg overflow-hidden bg-white">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 text-gray-500 hover:bg-ivory hover:text-burgundy transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 text-gray-500 hover:bg-ivory hover:text-burgundy transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-burgundy">
                          ${item.product.discountedPrice * item.quantity}
                        </span>
                        {item.quantity > 1 && (
                          <p className="text-[10px] text-gray-400">
                            ${item.product.discountedPrice} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with Summary and Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-rose/20 bg-ivory space-y-4">
              <div className="space-y-1.5 text-xs text-charcoal">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">${cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Estimated Luxury Tax (8%)</span>
                  <span className="font-semibold">${cartTax}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Express Delivery</span>
                  <span className="font-semibold text-emerald-700">
                    {cartSubtotal >= 150 ? 'FREE' : '$15.00'}
                  </span>
                </div>
                <div className="pt-2 border-t border-rose/20 flex justify-between text-base font-bold text-burgundy">
                  <span>Total Due</span>
                  <span>${cartTotal + (cartSubtotal >= 150 ? 0 : 15)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    alert('Thank you for shopping with RK Beauty & Personal Care Marketplace. Your luxury order has been simulated successfully!');
                    clearCart();
                    setIsCartDrawerOpen(false);
                  }}
                  className="w-full py-3.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Proceed to Secure Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>256-Bit Encrypted High-Security Checkout</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
