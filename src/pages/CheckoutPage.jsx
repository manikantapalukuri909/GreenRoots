import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  Package,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import SafeImage from '../components/SafeImage';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { cartItems, totals, clearCart } = useCart();
  const { placeOrder } = useProducts();
  const { showToast } = useToast();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('greenroots@okaxis');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!shippingInfo.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!/^[6-9]\d{9}$/.test(shippingInfo.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (shippingInfo.address.trim().length < 6) {
      nextErrors.address = 'Please enter your complete street address.';
    }
    if (!shippingInfo.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (!/^\d{6}$/.test(shippingInfo.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit PIN code.';
    }
    if (paymentMethod === 'UPI' && !upiId.includes('@')) {
      nextErrors.upiId = 'Enter a valid UPI ID (e.g. name@bank).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the highlighted checkout fields', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const order = await placeOrder({
        shippingInfo,
        paymentMethod,
        items: cartItems,
        totals,
      });
      clearCart();
      setConfirmedOrder(order);
      showToast(`Order ${order.id} placed successfully!`);
    } catch (err) {
      showToast(
        err?.message || 'Unable to place order right now. Please try again.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14 animate-slide-up">
        <div className="bg-white rounded-3xl border border-sage-soft/50 shadow-card p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-forest" />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-terracotta-light text-forest text-xs font-bold uppercase tracking-wider">
              Order Confirmed
            </span>
            <h1 className="font-serif text-3xl font-bold text-forest mt-3">
              Thank you, {confirmedOrder.customerName}!
            </h1>
            <p className="text-sm text-sage mt-1">
              Your nursery parcel is being prepared with breathable packaging.
            </p>
          </div>

          <div className="bg-cream rounded-2xl p-5 text-left space-y-3 border border-sage-soft/40">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-sage">Order ID</span>
              <span className="font-bold text-forest font-mono">
                {confirmedOrder.id}
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-sage">Payment Method</span>
              <span className="font-semibold text-forest">
                {confirmedOrder.paymentMethod}
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-sage">Delivery To</span>
              <span className="font-medium text-forest text-right">
                {confirmedOrder.address}, {confirmedOrder.city} -{' '}
                {confirmedOrder.pincode}
              </span>
            </div>
            <div className="pt-2 border-t border-sage-soft/40 flex justify-between text-base font-bold text-forest">
              <span>Total Paid</span>
              <span>{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/orders"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>Track in My Orders</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cream text-forest border border-sage-soft text-sm font-semibold hover:bg-cream-dark transition-colors"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-sage-soft/50 p-10 shadow-soft space-y-4">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8 text-sage" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-forest">
            Your cart is empty
          </h1>
          <p className="text-sm text-sage">
            Add some plants or garden tools to your cart before checking out.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Nursery</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage hover:text-forest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
        <h1 className="font-serif text-3xl font-bold text-forest mt-2">
          Checkout
        </h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-6 bg-white rounded-3xl border border-sage-soft/50 shadow-soft p-6 sm:p-8"
        >
          <div>
            <h2 className="font-serif text-xl font-bold text-forest mb-4">
              1. Delivery Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={shippingInfo.fullName}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, fullName: e.target.value })
                  }
                  placeholder="Meera Nair"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={shippingInfo.phone}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, phone: e.target.value })
                  }
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-forest mb-1">
                  Street Address / Apartment
                </label>
                <input
                  type="text"
                  value={shippingInfo.address}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, address: e.target.value })
                  }
                  placeholder="14 Palm Grove Lane, Indiranagar"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={shippingInfo.city}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, city: e.target.value })
                  }
                  placeholder="Bengaluru"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.city && (
                  <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  PIN Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={shippingInfo.pincode}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, pincode: e.target.value })
                  }
                  placeholder="560038"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-sage-soft bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.pincode && (
                  <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-cream-dark">
            <h2 className="font-serif text-xl font-bold text-forest mb-4">
              2. Payment Method (Simulated)
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'UPI',
                  label: 'UPI Instant',
                  sub: 'GPay, PhonePe, BHIM',
                  icon: Smartphone,
                },
                {
                  id: 'Credit/Debit Card',
                  label: 'Card',
                  sub: 'Visa, Mastercard, RuPay',
                  icon: CreditCard,
                },
                {
                  id: 'Cash on Delivery',
                  label: 'Cash on Delivery',
                  sub: 'Pay on live arrival',
                  icon: Banknote,
                },
              ].map((option) => {
                const Icon = option.icon;
                const active = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-forest text-white border-forest shadow-sm'
                        : 'bg-cream/50 text-forest border-sage-soft hover:bg-cream'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mb-2 ${
                        active ? 'text-terracotta' : 'text-sage'
                      }`}
                    />
                    <p className="text-xs font-bold">{option.label}</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        active ? 'text-sage-soft' : 'text-sage'
                      }`}
                    >
                      {option.sub}
                    </p>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'UPI' && (
              <div className="mt-4 p-4 rounded-2xl bg-cream/60 border border-sage-soft/50">
                <label className="block text-xs font-semibold text-forest mb-1">
                  UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                {errors.upiId && (
                  <p className="text-xs text-red-600 mt-1">{errors.upiId}</p>
                )}
              </div>
            )}

            {paymentMethod === 'Credit/Debit Card' && (
              <div className="mt-4 p-4 rounded-2xl bg-cream/60 border border-sage-soft/50 text-xs text-sage">
                Simulated demo card checkout — no real card details are charged
                or stored.
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light transition-colors shadow-card disabled:opacity-50"
          >
            <Lock className="w-4 h-4 text-terracotta" />
            <span>
              {submitting
                ? 'Confirming Order...'
                : `Place Order • ${formatINR(totals.total)}`}
            </span>
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5 bg-white rounded-3xl border border-sage-soft/50 shadow-soft p-6 space-y-4 lg:sticky lg:top-28">
          <h2 className="font-serif text-xl font-bold text-forest">
            Order Summary ({cartItems.length})
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover bg-cream-dark shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-forest truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-sage">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-bold text-forest">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-cream-dark space-y-2 text-sm">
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
            <div className="pt-2 border-t border-cream-dark flex justify-between text-lg font-bold text-forest">
              <span>Total</span>
              <span>{formatINR(totals.total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
