import { useEffect, useState } from 'react';
import {
  Droplets,
  Heart,
  Minus,
  PawPrint,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SafeImage from './SafeImage';

export default function ProductQuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/55 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-card overflow-hidden grid md:grid-cols-2 max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-forest hover:bg-cream-dark flex items-center justify-center shadow-sm transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <div className="relative bg-cream-dark aspect-square md:aspect-auto md:h-full">
          <SafeImage
            src={product.image}
            alt={product.name}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                outOfStock
                  ? 'bg-red-700 text-white'
                  : product.stock <= 5
                  ? 'bg-terracotta text-forest'
                  : 'bg-forest text-white'
              }`}
            >
              {outOfStock
                ? 'Out of Stock'
                : product.stock <= 5
                ? `Low Stock (${product.stock} left)`
                : `In Stock (${product.stock})`}
            </span>
          </div>
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pr-8">
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
                <Star className="w-4 h-4 fill-terracotta text-terracotta" />
                {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest leading-tight">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-forest">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-sage line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-sage leading-relaxed">
              {product.description}
            </p>

            {/* Visual Care Guide */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2.5">
                Botanical Care Guide
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream border border-sage-soft/40">
                  <Sun className="w-4 h-4 text-terracotta-dark shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase text-sage font-semibold">
                      Sunlight
                    </p>
                    <p className="text-xs font-bold text-forest">
                      {product.sunlight}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream border border-sage-soft/40">
                  <Droplets className="w-4 h-4 text-sage shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase text-sage font-semibold">
                      Watering
                    </p>
                    <p className="text-xs font-bold text-forest">
                      {product.watering}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream border border-sage-soft/40">
                  <Sparkles className="w-4 h-4 text-forest shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase text-sage font-semibold">
                      Difficulty
                    </p>
                    <p className="text-xs font-bold text-forest">
                      {product.difficulty}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream border border-sage-soft/40">
                  <PawPrint className="w-4 h-4 text-terracotta-dark shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase text-sage font-semibold">
                      Pet Safe
                    </p>
                    <p className="text-xs font-bold text-forest">
                      {product.petFriendly ? 'Yes, Pet Friendly' : 'Keep Out of Reach'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="pt-3 border-t border-cream-dark space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-sage">Quantity</span>
              <div className="inline-flex items-center rounded-xl border border-sage-soft bg-cream">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-forest hover:bg-white rounded-l-xl transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-forest">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock || 1, q + 1))
                  }
                  disabled={outOfStock || quantity >= product.stock}
                  className="p-2 text-forest hover:bg-white rounded-r-xl transition-colors disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={outOfStock}
                onClick={() => {
                  addToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                  wishlisted
                    ? 'bg-red-50 border-red-200 text-red-600'
                    : 'bg-cream border-sage-soft text-forest hover:bg-cream-dark'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart
                  className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`}
                />
                <span className="hidden sm:inline">
                  {wishlisted ? 'Saved' : 'Save'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
