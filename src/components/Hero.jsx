import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import SafeImage from './SafeImage';

export default function Hero({ featuredPlants = [], onQuickView, onSelectCategory }) {
  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF9F6] via-[#F2EFE9] to-[#E6ECE7] border-b border-sage-soft/40">
      {/* Subtle Decorative Leaf Circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sage-light/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-terracotta/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-sage-soft/70 shadow-sm text-xs font-semibold text-forest">
              <Sparkles className="w-3.5 h-3.5 text-terracotta-dark" />
              <span>Seasonal Harvest &bull; Fresh Nursery Stock</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-forest leading-[1.12] tracking-tight">
              Bring Living Calm{' '}
              <span className="italic font-medium text-sage">
                Into Every Corner
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sage max-w-xl leading-relaxed">
              Hand-nurtured indoor foliage, fragrant Indian blooms, grafted fruit
              saplings, and artisan planters—packed in breathable eco-sleeves and
              delivered safely across India.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest text-white font-semibold text-sm hover:bg-forest-light transition-all shadow-card hover:-translate-y-0.5"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('Indoor Plants');
                  scrollToCatalog();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-forest border border-sage-soft font-semibold text-sm hover:border-forest transition-all"
              >
                <span>Explore Indoor Collection</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-sage-soft/50">
                <div className="w-9 h-9 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest">
                    Live Arrival Guarantee
                  </p>
                  <p className="text-[11px] text-sage">
                    14-day healthy plant cover
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-sage-soft/50">
                <div className="w-9 h-9 rounded-xl bg-terracotta/20 text-forest flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest">
                    Care Guide Included
                  </p>
                  <p className="text-[11px] text-sage">
                    Tailored light &amp; watering tips
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-sage-soft/50">
                <div className="w-9 h-9 rounded-xl bg-sage/15 text-forest flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest">
                    Pan-India Delivery
                  </p>
                  <p className="text-[11px] text-sage">
                    Free shipping above ₹999
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Seasonal Highlights Showcase */}
          <div className="lg:col-span-5">
            <div className="relative bg-forest rounded-3xl p-5 sm:p-6 text-cream shadow-card overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-terracotta font-bold">
                    Seasonal Highlights
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-white">
                    Curator&apos;s Picks
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-medium text-cream">
                  Top Rated
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {featuredPlants.slice(0, 4).map((plant) => (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => onQuickView(plant)}
                    className="group text-left bg-white/10 hover:bg-white/15 backdrop-blur-sm rounded-2xl p-2.5 border border-white/10 transition-all"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-forest-dark mb-2.5">
                      <SafeImage
                        src={plant.image}
                        alt={plant.name}
                        loading="eager"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-xs font-semibold text-white truncate">
                      {plant.name}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs font-bold text-terracotta">
                        ₹{plant.price}
                      </span>
                      <span className="text-[10px] text-sage-soft">
                        {plant.sunlight}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
