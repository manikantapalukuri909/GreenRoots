import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Filter,
  PawPrint,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react';
import { CATEGORIES } from '../data/seedProducts';
import { formatINR } from '../utils/formatters';
import { useProducts } from '../context/ProductContext';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import ProductQuickViewModal from '../components/ProductQuickViewModal';

export default function HomePage({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
}) {
  const { products, productsLoading } = useProducts();

  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [petFriendlyOnly, setPetFriendlyOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const featuredPlants = useMemo(() => {
    return [...products]
      .sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
      .slice(0, 4);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = products.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) {
        return false;
      }
      if (petFriendlyOnly && !item.petFriendly) {
        return false;
      }
      if (Number(item.price) > maxPrice) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'top-rated') {
      return [...filtered].sort(
        (a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount
      );
    }
    return filtered;
  }, [
    products,
    searchQuery,
    selectedCategory,
    difficultyFilter,
    petFriendlyOnly,
    maxPrice,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    difficultyFilter !== 'All' ||
    petFriendlyOnly ||
    maxPrice < 2000 ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    onSelectCategory('All');
    onSearchChange('');
    setDifficultyFilter('All');
    setPetFriendlyOnly(false);
    setMaxPrice(2000);
    setSortBy('featured');
  };

  return (
    <div>
      <Hero
        featuredPlants={featuredPlants}
        onQuickView={setQuickViewProduct}
        onSelectCategory={onSelectCategory}
      />

      <section
        id="catalog"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        {/* Catalog Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-dark">
              Botanical Collection
            </span>
            <h2 className="font-serif text-3xl font-bold text-forest mt-1">
              {selectedCategory === 'All'
                ? 'Explore Our Nursery'
                : selectedCategory}
            </h2>
          </div>
          <p className="text-sm text-sage">
            Showing <strong className="text-forest">{filteredProducts.length}</strong>{' '}
            of {products.length} curated items
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5">
          {['All', ...CATEGORIES].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all ${
                  active
                    ? 'bg-forest text-white border-forest shadow-sm'
                    : 'bg-white text-forest border-sage-soft/70 hover:border-forest/40 hover:bg-cream-dark'
                }`}
              >
                {category === 'All' ? 'All Categories' : category}
              </button>
            );
          })}
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="bg-white rounded-2xl border border-sage-soft/50 shadow-soft p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Difficulty Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-sage shrink-0" />
              <label htmlFor="difficulty-filter" className="sr-only">
                Care Difficulty
              </label>
              <select
                id="difficulty-filter"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="text-xs sm:text-sm font-medium text-forest bg-cream border border-sage-soft/70 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest/20"
              >
                <option value="All">All Care Levels</option>
                <option value="Beginner">Beginner Friendly</option>
                <option value="Intermediate">Intermediate</option>
              </select>
            </div>

            {/* Pet Friendly Toggle */}
            <button
              type="button"
              onClick={() => setPetFriendlyOnly((v) => !v)}
              aria-pressed={petFriendlyOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                petFriendlyOnly
                  ? 'bg-forest text-white border-forest'
                  : 'bg-cream text-forest border-sage-soft/70 hover:bg-cream-dark'
              }`}
            >
              <PawPrint className="w-3.5 h-3.5" />
              <span>Pet-Friendly Only</span>
            </button>

            {/* Max Price Range */}
            <div className="flex items-center gap-3 bg-cream px-3.5 py-2 rounded-xl border border-sage-soft/70">
              <SlidersHorizontal className="w-3.5 h-3.5 text-sage shrink-0" />
              <span className="text-xs font-semibold text-forest whitespace-nowrap">
                Max: {formatINR(maxPrice)}
              </span>
              <input
                type="range"
                min={250}
                max={2000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price filter"
                className="w-24 sm:w-28 accent-forest cursor-pointer"
              />
            </div>
          </div>

          {/* Right Controls: Sort + Reset */}
          <div className="flex items-center justify-between lg:justify-end gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-dark hover:text-forest transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-sage shrink-0" />
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs sm:text-sm font-semibold text-forest bg-cream border border-sage-soft/70 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest/20"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="top-rated">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {productsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-sage-soft/50 p-12 text-center max-w-lg mx-auto shadow-soft">
            <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-7 h-7 text-sage" />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest">
              No matching plants found
            </h3>
            <p className="text-sm text-sage mt-1.5">
              Try widening your price range, clearing your search query, or
              switching categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
            >
              Show All Plants
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </section>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
