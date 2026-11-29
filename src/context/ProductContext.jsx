import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import { seedProducts } from '../data/seedProducts';
import { generateOrderId } from '../utils/formatters';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const ProductContext = createContext(null);

const PRODUCTS_STORAGE_KEY = 'greenroots_products_v1';
const ORDERS_STORAGE_KEY = 'greenroots_orders_v1';

const initialDemoOrders = [
  {
    id: 'GR-84K2M9',
    userId: 'demo-customer-01',
    customerName: 'Meera Nair',
    customerEmail: 'meera@greenroots.demo',
    phone: '9876543210',
    address: '14 Palm Grove Lane, Indiranagar',
    city: 'Bengaluru',
    pincode: '560038',
    paymentMethod: 'UPI',
    items: [
      {
        id: 'gr-ind-01',
        name: 'Monstera Deliciosa',
        price: 899,
        quantity: 1,
        image: seedProducts.find((p) => p.id === 'gr-ind-01')?.image,
      },
      {
        id: 'gr-acc-01',
        name: 'Handcrafted Ceramic Planter (8")',
        price: 699,
        quantity: 1,
        image: seedProducts.find((p) => p.id === 'gr-acc-01')?.image,
      },
    ],
    subtotal: 1598,
    shipping: 0,
    gst: 80,
    total: 1678,
    status: 'Delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
  },
  {
    id: 'GR-39P7L2',
    userId: 'demo-customer-01',
    customerName: 'Meera Nair',
    customerEmail: 'meera@greenroots.demo',
    phone: '9876543210',
    address: '14 Palm Grove Lane, Indiranagar',
    city: 'Bengaluru',
    pincode: '560038',
    paymentMethod: 'Credit/Debit Card',
    items: [
      {
        id: 'gr-flw-01',
        name: 'Red Hibiscus (Gudhal)',
        price: 349,
        quantity: 2,
        image: seedProducts.find((p) => p.id === 'gr-flw-01')?.image,
      },
    ],
    subtotal: 698,
    shipping: 79,
    gst: 35,
    total: 812,
    status: 'Shipped',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
];

function readLocalJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

export function ProductProvider({ children }) {
  const { user, isDemoMode } = useAuth();
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Load products (Firestore when configured, localStorage in Demo Mode)
  const loadProducts = useCallback(async () => {
    setProductsLoading(true);
    if (isDemoMode || !db) {
      const stored = readLocalJson(PRODUCTS_STORAGE_KEY, null);
      if (Array.isArray(stored) && stored.length > 0) {
        setProducts(stored);
      } else {
        writeLocalJson(PRODUCTS_STORAGE_KEY, seedProducts);
        setProducts(seedProducts);
      }
      // Subtle delay so loading skeleton is smooth and visible on initial mount
      setTimeout(() => setProductsLoading(false), 260);
      return;
    }

    try {
      const snap = await getDocs(collection(db, 'products'));
      if (snap.empty) {
        // Auto-seed Firestore collection if empty
        await Promise.all(
          seedProducts.map((item) => setDoc(doc(db, 'products', item.id), item))
        );
        setProducts(seedProducts);
      } else {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setProducts(list);
      }
    } catch (err) {
      console.warn('Firestore products fetch failed, using seed data:', err);
      setProducts(seedProducts);
    } finally {
      setProductsLoading(false);
    }
  }, [isDemoMode]);

  // Load orders
  const loadOrders = useCallback(async () => {
    setOrdersLoading(true);
    if (isDemoMode || !db) {
      const stored = readLocalJson(ORDERS_STORAGE_KEY, null);
      if (Array.isArray(stored)) {
        setOrders(stored);
      } else {
        writeLocalJson(ORDERS_STORAGE_KEY, initialDemoOrders);
        setOrders(initialDemoOrders);
      }
      setOrdersLoading(false);
      return;
    }

    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setOrders(list);
    } catch (err) {
      console.warn('Could not load Firestore orders:', err);
      const localOrders = readLocalJson(ORDERS_STORAGE_KEY, []);
      setOrders(localOrders);
    } finally {
      setOrdersLoading(false);
    }
  }, [isDemoMode]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders, user?.uid]);

  // Add product (Admin)
  const addProduct = async (productData) => {
    const newProduct = {
      ...productData,
      id: `gr-custom-${Date.now()}`,
      price: Number(productData.price),
      originalPrice: Number(productData.originalPrice || productData.price),
      stock: Number(productData.stock),
      rating: Number(productData.rating || 4.8),
      reviewsCount: Number(productData.reviewsCount || 1),
    };

    if (isFirebaseConfigured && db && !isDemoMode) {
      await setDoc(doc(db, 'products', newProduct.id), newProduct);
    }

    setProducts((prev) => {
      const next = [newProduct, ...prev];
      if (isDemoMode) writeLocalJson(PRODUCTS_STORAGE_KEY, next);
      return next;
    });

    showToast(`Added "${newProduct.name}" to inventory`);
    return newProduct;
  };

  // Update product (Admin)
  const updateProduct = async (productId, updates) => {
    const cleanUpdates = {
      ...updates,
      ...(updates.price !== undefined ? { price: Number(updates.price) } : {}),
      ...(updates.originalPrice !== undefined
        ? { originalPrice: Number(updates.originalPrice) }
        : {}),
      ...(updates.stock !== undefined ? { stock: Number(updates.stock) } : {}),
    };

    if (isFirebaseConfigured && db && !isDemoMode) {
      await updateDoc(doc(db, 'products', productId), cleanUpdates);
    }

    setProducts((prev) => {
      const next = prev.map((p) =>
        p.id === productId ? { ...p, ...cleanUpdates } : p
      );
      if (isDemoMode) writeLocalJson(PRODUCTS_STORAGE_KEY, next);
      return next;
    });

    showToast('Product inventory updated');
  };

  // Delete product (Admin)
  const deleteProduct = async (productId) => {
    if (isFirebaseConfigured && db && !isDemoMode) {
      await deleteDoc(doc(db, 'products', productId));
    }

    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      if (isDemoMode) writeLocalJson(PRODUCTS_STORAGE_KEY, next);
      return next;
    });

    showToast('Product removed from catalog', 'info');
  };

  // Place a new order
  const placeOrder = async ({ shippingInfo, paymentMethod, items, totals }) => {
    const orderId = generateOrderId();
    const newOrder = {
      id: orderId,
      userId: user?.uid || 'guest',
      customerName: shippingInfo.fullName,
      customerEmail: user?.email || 'guest@greenroots.in',
      phone: shippingInfo.phone,
      address: shippingInfo.address,
      city: shippingInfo.city,
      pincode: shippingInfo.pincode,
      paymentMethod,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      gst: totals.gst,
      total: totals.total,
      status: 'Processing',
      createdAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured && db && !isDemoMode) {
      await setDoc(doc(db, 'orders', orderId), newOrder);
    }

    // Decrement stock levels
    const updatedProducts = products.map((product) => {
      const purchased = items.find((i) => i.id === product.id);
      if (!purchased) return product;
      const nextStock = Math.max(0, Number(product.stock) - purchased.quantity);
      if (isFirebaseConfigured && db && !isDemoMode) {
        updateDoc(doc(db, 'products', product.id), { stock: nextStock }).catch(
          () => {}
        );
      }
      return { ...product, stock: nextStock };
    });

    setProducts(updatedProducts);
    if (isDemoMode) {
      writeLocalJson(PRODUCTS_STORAGE_KEY, updatedProducts);
    }

    setOrders((prev) => {
      const next = [newOrder, ...prev];
      if (isDemoMode) writeLocalJson(ORDERS_STORAGE_KEY, next);
      return next;
    });

    return newOrder;
  };

  // Update order status (Admin)
  const updateOrderStatus = async (orderId, nextStatus) => {
    if (isFirebaseConfigured && db && !isDemoMode) {
      await updateDoc(doc(db, 'orders', orderId), { status: nextStatus });
    }

    setOrders((prev) => {
      const next = prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      );
      if (isDemoMode) writeLocalJson(ORDERS_STORAGE_KEY, next);
      return next;
    });

    showToast(`Order ${orderId} marked as ${nextStatus}`);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        productsLoading,
        orders,
        ordersLoading,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        reloadProducts: loadProducts,
        reloadOrders: loadOrders,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used inside ProductProvider');
  return ctx;
}
