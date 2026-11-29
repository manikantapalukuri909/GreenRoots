import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Footer() {
  const { isDemoMode } = useAuth();

  return (
    <footer className="bg-forest text-cream mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-terracotta" />
              </div>
              <span className="font-serif text-xl font-bold text-white">
                GreenRoots Nursery
              </span>
            </div>
            <p className="text-sm text-sage-soft max-w-md leading-relaxed">
              Curated botanical studio bringing healthy indoor plants, blooming
              perennials, grafted fruit saplings, and handcrafted garden essentials
              to homes across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-terracotta mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-sage-soft">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Shop All Plants
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-white transition-colors"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/checkout"
                  className="hover:text-white transition-colors"
                >
                  Checkout
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="hover:text-white transition-colors"
                >
                  Admin Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Care Promise */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-terracotta mb-3">
              Nursery Promise
            </h3>
            <ul className="space-y-2 text-sm text-sage-soft">
              <li>14-Day Live Arrival Cover</li>
              <li>Eco-Friendly Coco Packaging</li>
              <li>Free Delivery Above ₹999</li>
              <li>support@greenroots.in</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-soft">
          <p>
            &copy; {new Date().getFullYear()} GreenRoots Nursery. Built with
            React, Tailwind CSS &amp; Firebase.
          </p>

          <div className="flex items-center gap-3">
            {isDemoMode ? (
              <span
                title="Firebase environment variables not configured; running with localStorage Demo Mode."
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-terracotta border border-white/15 font-medium"
              >
                <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
                Demo Mode (localStorage)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sage-soft border border-white/15 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
                Firebase Connected
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
