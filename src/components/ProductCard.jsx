import { Eye, Heart, PawPrint, ShoppingBag, Star, Sun } from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SafeImage from './SafeImage';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  return (
    <article className="group bg-white rounded-2xl border border-sage-soft/45 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Media Area */}
      <div className="relative aspect-[4/3] bg-cream-dark overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="w-full h-full block text-left"
          aria-label={`Quick view ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {discountPct > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-forest text-white text-[11px] font-bold shadow-sm">
              {discountPct}% OFF
            </span>
          )}
          {product.petFriendly && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-forest text-[11px] font-semibold shadow-sm">
              <PawPrint className="w-3 h-3 text-sage" />
              Pet Safe
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all ${
            wishlisted
              ? 'bg-red-50 text-red-600 scale-105'
              : 'bg-white/90 text-forest hover:bg-white hover:scale-105'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Stock Status Pill */}
        {(outOfStock || lowStock) && (
          <div className="absolute bottom-3 left-3">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${
                outOfStock
                  ? 'bg-red-700 text-white'
                  : 'bg-terracotta-light text-forest'
              }`}
            >
              {outOfStock ? 'Out of Stock' : `Only ${product.stock} left`}
            </span>
          </div>
        )}

        {/* Quick View Hover Pill */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-forest text-xs font-semibold shadow-sm absolute bottom-3 right-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-forest hover:text-white"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-sage mb-1">
          <span className="uppercase tracking-wider truncate">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-forest shrink-0">
            <Star className="w-3.5 h-3.5 fill-terracotta text-terracotta" />
            {product.rating}
            <span className="text-sage font-normal">
              ({product.reviewsCount})
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left font-serif text-lg font-semibold text-forest hover:text-forest-light transition-colors line-clamp-1"
        >
          {product.name}
        </button>

        <p className="text-xs text-sage line-clamp-2 mt-1 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Care Badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-cream text-[11px] font-medium text-forest">
            <Sun className="w-3 h-3 text-terracotta-dark" />
            {product.sunlight}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-cream text-[11px] font-medium text-sage">
            {product.difficulty}
          </span>
        </div>

        {/* Price + Action */}
        <div className="mt-auto pt-3 border-t border-cream-dark flex items-center justify-between gap-2">
          <div>
            <span className="text-lg font-bold text-forest">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="ml-1.5 text-xs text-sage line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest text-white text-xs font-semibold hover:bg-forest-light transition-colors disabled:opacity-45 disabled:cursor-not-allowed shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{outOfStock ? 'Sold Out' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
