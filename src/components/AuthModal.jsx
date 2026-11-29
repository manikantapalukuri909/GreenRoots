import { useEffect, useState } from 'react';
import { Leaf, ShieldCheck, Sparkles, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const {
    authModalOpen,
    authModalTab,
    closeAuthModal,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    loginAsDemoUser,
    loginAsDemoAdmin,
    isDemoMode,
  } = useAuth();

  const [tab, setTab] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setTab(authModalTab || 'signin');
    setError('');
  }, [authModalTab, authModalOpen]);

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    if (tab === 'signup' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (tab === 'signup') {
        await signUpWithEmail(name, email, password);
      } else {
        await signInWithEmail(email, password);
      }
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err?.message || 'Google sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/55 backdrop-blur-sm animate-fade-in"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
      aria-label="Account Authentication"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-card overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="bg-forest px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-terracotta" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold leading-tight">
                {tab === 'signin' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-xs text-sage-soft">
                GreenRoots Botanical Studio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-cream">
            <button
              type="button"
              onClick={() => {
                setTab('signin');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${
                tab === 'signin'
                  ? 'bg-white text-forest shadow-sm'
                  : 'text-sage hover:text-forest'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('signup');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${
                tab === 'signup'
                  ? 'bg-white text-forest shadow-sm'
                  : 'text-sage hover:text-forest'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {tab === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Meera Nair"
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/40 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/40 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/40 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors disabled:opacity-50"
            >
              {submitting
                ? 'Please wait...'
                : tab === 'signin'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-cream-dark" />
            <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-sage font-semibold">
              or continue with
            </span>
            <div className="flex-grow border-t border-cream-dark" />
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleGoogle}
            className="w-full py-2.5 px-4 rounded-xl border border-sage-soft bg-white hover:bg-cream text-sm font-semibold text-forest flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Instant Demo Access Panel */}
          {isDemoMode && (
            <div className="p-3.5 rounded-2xl bg-terracotta-light/45 border border-terracotta/30 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-forest">
                <Sparkles className="w-3.5 h-3.5 text-terracotta-dark" />
                <span>Recruiter Quick Demo Access</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={loginAsDemoUser}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white text-forest border border-sage-soft/70 text-xs font-semibold hover:bg-cream transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-sage" />
                  <span>Demo Customer</span>
                </button>
                <button
                  type="button"
                  onClick={loginAsDemoAdmin}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-forest text-white text-xs font-semibold hover:bg-forest-light transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
                  <span>Demo Admin</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
