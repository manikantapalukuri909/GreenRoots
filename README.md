# GreenRoots Nursery

A full-stack botanical e-commerce web application built with **React (Vite)**, **Tailwind CSS**, and **Firebase (Authentication + Cloud Firestore)** — engineered with an automatic `localStorage` **Demo Mode fallback** so recruiters and visitors can test every feature (auth, checkout, order tracking, and admin inventory management) out of the box without configuring API keys.

---

## Key Features

- **Botanical Storefront & Hero Showcase:** Warm cream & deep forest green aesthetic with seasonal curator highlights, trust guarantees, and responsive mobile-first design.
- **Live Search, Multi-Filter & Sort:** Instant search across plant names/descriptions, 5 category tabs (*Flowering Plants, Indoor Plants, Outdoor Plants, Fruit Plants, Garden Accessories*), care-difficulty filter, pet-friendly toggle, max-price slider (INR), and sorting (*Featured, Price Low–High, Price High–Low, Top Rated*).
- **Quick-View Care Modal:** High-res photography with automatic SVG fallback, stock status badge, ratings, visual care guide (Sunlight, Watering, Difficulty, Pet-Safety), quantity picker, and cart/wishlist actions.
- **Slide-Over Cart & Wishlist Drawers:** Real-time quantity controls, free-shipping progress bar (free pan-India shipping over ₹999), GST (5%) & shipping breakdown, and 1-click "Move to Cart" from Wishlist.
- **Firebase Auth + Automatic Demo Mode:** Email/Password Sign Up, Sign In, and Google Sign-In via Firebase v10+ modular SDK. Automatically switches to a local `localStorage` Demo Mode (with 1-click *Demo Customer* and *Demo Admin* login) when `VITE_FIREBASE_*` environment variables are absent.
- **Checkout & Order History (`/orders`):** Validated Indian shipping form (10-digit mobile & 6-digit PIN), simulated UPI / Card / COD payment options, generated Order IDs (`GR-XXXXXX`), and live order status badges (*Processing → Shipped → Delivered*).
- **Admin Operations Studio (`/admin`):** Real-time revenue, order, product, and low-stock alert cards; add/edit/delete inventory; and update customer order fulfillment status.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide React |
| **Routing & State** | React Router DOM v6, React Context API |
| **Backend & Database** | Firebase v10 Modular SDK (Auth + Cloud Firestore) |
| **Offline / Demo Fallback** | `localStorage`-backed Auth, Catalog & Orders |
| **Deployment** | Vercel (with SPA rewrite rules in `vercel.json`) |

---

## Folder Structure

```text
greenroots-nursery/
├── public/
├── src/
│   ├── components/       # Navbar, Hero, ProductCard, Drawers, Modals, SafeImage, Footer
│   ├── context/          # AuthContext, CartContext, WishlistContext, ProductContext, ToastContext
│   ├── data/             # seedProducts.js (20 realistic nursery products across 5 categories)
│   ├── firebase/         # Modular Firebase initialization with Demo Mode detection
│   ├── pages/            # HomePage, CheckoutPage, OrdersPage, AdminPage
│   ├── utils/            # INR currency formatting, order totals, date & fallback image helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── README.md
```

---

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/greenroots-nursery.git
   cd greenroots-nursery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server** (works immediately in Demo Mode!)
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Connecting Firebase (Optional)

If you want to connect your own Firebase project instead of using Demo Mode:

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** → *Email/Password* and *Google* providers.
3. Create a **Cloud Firestore** database (collections used: `products`, `orders`, `users`).
4. Copy `.env.example` to `.env.local` and fill in your Firebase web app credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_ADMIN_EMAILS=admin@greenroots.in
   ```
5. On first load with Firestore connected, if the `products` collection is empty, the app automatically seeds it with the 20 starter nursery items.

---

## Deploying to Vercel

This repository is ready for zero-config deployment on Vercel:

1. Push the project to GitHub.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Framework Preset is automatically detected as **Vite** (`npm run build`, output directory `dist`).
4. *(Optional)* Add your `VITE_FIREBASE_*` keys in Vercel **Project Settings → Environment Variables** (or leave them unset to deploy in Demo Mode).
5. `vercel.json` is pre-configured with SPA rewrites so routes like `/admin`, `/orders`, and `/checkout` never return a 404 on refresh.
