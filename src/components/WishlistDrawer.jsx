import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SafeImage from './SafeImage';

export default function WishlistDrawer() {
  const { addToCart, openCart } = useCart();
  const {
    wishlistItems,
    isWishlistOpen,
    closeWishlist,
    removeFromWishlist,
  } = useWishlist();

  if (!isWishlistOpen) return null;

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    closeWishlist();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-dark/45 backdrop-blur-sm animate-fade-in"
      onClick={closeWishlist}
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div
        className="w-full max-w-md bg-cream h-full shadow-2xl flex flex-col animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-sage-soft/50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <h2 className="font-serif text-xl font-bold text-forest">
              Saved Wishlist
            </h2>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            className="p-2 rounded-full text-sage hover:text-forest hover:bg-cream transition-colors"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {wishlistItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white border border-sage-soft/50 flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-sage" />
              </div>
              <p className="font-serif text-lg font-semibold text-forest">
                No saved plants yet
              </p>
              <p className="text-sm text-sage mt-1 max-w-xs">
                Tap the heart icon on any plant or planter to curate your dream
                green space.
              </p>
            </div>
          ) : (
            wishlistItems.map((item) => (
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
                      <p className="text-xs font-semibold text-forest mt-0.5">
                        {formatINR(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="p-1 text-sage hover:text-red-600 transition-colors"
                      aria-label={`Remove ${item.name} from wishlist`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-2">
                    <button
                      type="button"
                      disabled={item.stock <= 0}
                      onClick={() => handleMoveToCart(item)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-forest text-white text-xs font-semibold hover:bg-forest-light transition-colors disabled:opacity-45"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>
                        {item.stock <= 0 ? 'Out of Stock' : 'Move to Cart'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
