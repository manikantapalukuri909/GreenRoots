import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Heart,
  Leaf,
  LogOut,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/seedProducts';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, openAuthModal, logout } = useAuth();
  const { cartCount, openCart } = useCart();
  const { wishlistCount, openWishlist } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document
          .getElementById('catalog')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchInput = (value) => {
    onSearchChange(value);
    if (location.pathname !== '/' && value.trim()) {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-sage-soft/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => onSelectCategory('All')}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-forest text-cream flex items-center justify-center shadow-sm group-hover:bg-forest-light transition-colors">
              <Leaf className="w-5 h-5 text-terracotta" />
            </div>
            <div className="leading-tight">
              <span className="font-serif text-xl font-bold tracking-tight text-forest block">
                GreenRoots
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-sage font-semibold block">
                Botanical Nursery
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Search Monstera, Hibiscus, Ceramic Pots..."
                aria-label="Search plants and accessories"
                className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-sage-soft/80 rounded-full text-forest placeholder:text-sage/70 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sage hover:text-forest"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Admin Quick Route */}
            <Link
              to="/admin"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                location.pathname === '/admin'
                  ? 'bg-forest text-white border-forest'
                  : 'bg-white text-forest border-sage-soft hover:border-forest/40 hover:bg-cream-dark'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
              <span>Admin</span>
            </Link>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={openWishlist}
              className="relative p-2.5 rounded-full text-forest hover:bg-white transition-colors"
              aria-label="Open wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-forest text-[11px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative p-2.5 rounded-full text-forest hover:bg-white transition-colors"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-forest text-white text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Menu */}
            <div className="relative">
              {user ? (
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white border border-sage-soft/80 hover:border-forest/40 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-forest text-cream text-xs font-bold flex items-center justify-center uppercase">
                    {user.name?.charAt(0) || 'G'}
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold text-forest max-w-[96px] truncate">
                    {user.name}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal('signin')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs sm:text-sm font-semibold hover:bg-forest-light transition-colors shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              {accountMenuOpen && user && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setAccountMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-sage-soft/60 shadow-card py-2 z-40 animate-fade-in">
                    <div className="px-4 py-2.5 border-b border-cream-dark">
                      <p className="text-sm font-semibold text-forest truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-sage truncate">{user.email}</p>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-terracotta-light text-forest">
                          Admin Role
                        </span>
                      )}
                    </div>
                    <Link
                      to="/orders"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-forest hover:bg-cream transition-colors"
                    >
                      <Package className="w-4 h-4 text-sage" />
                      <span>My Orders</span>
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-forest hover:bg-cream transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-terracotta-dark" />
                      <span>Admin Panel</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-700 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden p-2 rounded-full text-forest hover:bg-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Category Strip */}
        <nav
          aria-label="Plant categories"
          className="hidden lg:flex items-center justify-between py-2 border-t border-sage-soft/40 text-xs font-medium"
        >
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {['All', ...CATEGORIES].map((cat) => {
              const active =
                location.pathname === '/' && selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-forest text-white font-semibold'
                      : 'text-sage hover:text-forest hover:bg-white'
                  }`}
                >
                  {cat === 'All' ? 'All Plants & Gear' : cat}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-4 text-sage">
            <Link to="/orders" className="hover:text-forest transition-colors">
              Track Orders
            </Link>
            <span className="text-terracotta-dark font-semibold">
              Free Shipping over ₹999
            </span>
          </div>
        </nav>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Search plants, planters, care..."
              className="w-full pl-10 pr-8 py-2 text-sm bg-white border border-sage-soft/80 rounded-full text-forest placeholder:text-sage/70 focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sage"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-sage-soft/50 px-4 py-4 space-y-2 animate-fade-in">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sage px-2">
            Categories
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['All', ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-forest text-white'
                    : 'bg-cream text-forest hover:bg-cream-dark'
                }`}
              >
                {cat === 'All' ? 'All Plants' : cat}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-cream-dark flex items-center gap-3">
            <Link
              to="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-xl bg-cream text-forest text-xs font-semibold"
            >
              My Orders
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-xl bg-forest text-white text-xs font-semibold"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
