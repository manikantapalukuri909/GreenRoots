export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 79;
export const GST_RATE = 0.05;

/**
 * Formats a numeric amount in Indian Rupees (INR).
 */
export function formatINR(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numeric);
}

/**
 * Computes cart pricing breakdown: subtotal, shipping, GST, and total.
 */
export function calculateOrderTotals(items = []) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const gst = Math.round(subtotal * GST_RATE);
  const total = subtotal + shipping + gst;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return {
    subtotal,
    shipping,
    gst,
    total,
    remainingForFreeShipping,
    freeShippingProgress,
  };
}

/**
 * Formats an ISO date string or Firestore timestamp into a readable Indian date.
 */
export function formatDate(value) {
  if (!value) return 'Just now';
  const date =
    typeof value?.toDate === 'function' ? value.toDate() : new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Generates a unique human-friendly Order ID.
 */
export function generateOrderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `GR-${suffix}`;
}

/**
 * Reliable inline SVG botanical fallback image so cards never show a broken icon.
 */
export const FALLBACK_PLANT_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FAF9F6"/>
          <stop offset="100%" stop-color="#E9EFEA"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#bg)"/>
      <circle cx="300" cy="270" r="145" fill="#CAD2C5" opacity="0.45"/>
      <path d="M300 400 C300 320, 300 250, 300 175" stroke="#1B4332" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M300 295 C240 280, 210 235, 225 190 C268 195, 295 235, 300 295 Z" fill="#52796F"/>
      <path d="M300 255 C360 238, 390 190, 372 148 C330 156, 305 198, 300 255 Z" fill="#1B4332"/>
      <path d="M240 398 L360 398 L342 478 C340 486, 333 492, 325 492 L275 492 C267 492, 260 486, 258 478 Z" fill="#D4A373"/>
      <rect x="228" y="382" width="144" height="22" rx="8" fill="#BC8A5F"/>
      <text x="300" y="546" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#1B4332" opacity="0.75">GreenRoots Nursery</text>
    </svg>`
  );
