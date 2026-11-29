import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import SafeImage from './SafeImage';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cartItems,
    totals,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-dark/45 backdrop-blur-sm animate-fade-in"
      onClick={closeCart}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="w-full max-w-md bg-cream h-full shadow-2xl flex flex-col animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-sage-soft/50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-forest" />
            <h2 className="font-serif text-xl font-bold text-forest">
              Your Nursery Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-2 rounded-full text-sage hover:text-forest hover:bg-cream transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-6 py-3 bg-terracotta-light/45 border-b border-terracotta/25">
          <div className="flex items-center gap-2 text-xs font-semibold text-forest mb-2">
            <Truck className="w-4 h-4 text-terracotta-dark shrink-0" />
            {totals.remainingForFreeShipping > 0 ? (
              <span>
                Add{' '}
                <strong className="text-forest">
                  {formatINR(totals.remainingForFreeShipping)}
                </strong>{' '}
                more for <strong>Free Pan-India Shipping</strong> (over{' '}
                {formatINR(FREE_SHIPPING_THRESHOLD)})
              </span>
            ) : (
              <span className="text-forest">
                Unlocked! Your order qualifies for Free Shipping.
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-forest transition-all duration-300 rounded-full"
              style={{ width: `${totals.freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white border border-sage-soft/50 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-sage" />
              </div>
              <p className="font-serif text-lg font-semibold text-forest">
                Your cart is empty
              </p>
              <p className="text-sm text-sage mt-1 max-w-xs">
                Explore indoor foliage, flowering plants, or handcrafted pots to
                start your collection.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-5 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
              >
                Browse Plants
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-2xl bg-white border border-sage-soft/45 shadow-sm"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 bg-cream-dark"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-forest truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-sage">{item.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-sage hover:text-red-600 transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center rounded-lg border border-sage-soft/70 bg-cream">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 text-forest hover:bg-white rounded-l-lg"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-forest">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= (item.stock || 99)}
                        className="p-1.5 text-forest hover:bg-white rounded-r-lg disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-forest">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-white border-t border-sage-soft/50 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-sage">
                <span>Subtotal</span>
                <span className="font-semibold text-forest">
                  {formatINR(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sage">
                <span>Shipping</span>
                <span className="font-semibold text-forest">
                  {totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sage">
                <span>GST (5%)</span>
                <span className="font-semibold text-forest">
                  {formatINR(totals.gst)}
                </span>
              </div>
              <div className="pt-2 border-t border-cream-dark flex justify-between text-base font-bold text-forest">
                <span>Estimated Total</span>
                <span>{formatINR(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light transition-colors shadow-card"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
