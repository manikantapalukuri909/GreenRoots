import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  IndianRupee,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/seedProducts';
import { formatDate, formatINR } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import SafeImage from '../components/SafeImage';

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  originalPrice: '',
  stock: '12',
  sunlight: 'Medium',
  watering: 'Twice a week',
  difficulty: 'Beginner',
  petFriendly: true,
  image:
    'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80',
  description: '',
};

export default function AdminPage() {
  const {
    user,
    isAdmin,
    isDemoMode,
    loginAsDemoAdmin,
    openAuthModal,
  } = useAuth();
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
  } = useProducts();

  const [activeTab, setActiveTab] = useState('inventory');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ price: '', stock: '' });

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );
    const lowStockCount = products.filter((p) => Number(p.stock) <= 5).length;
    return {
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      lowStockCount,
    };
  }, [orders, products]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) return;
    await addProduct({
      ...newProduct,
      price: Number(newProduct.price),
      originalPrice: Number(newProduct.originalPrice || newProduct.price),
      stock: Number(newProduct.stock || 0),
    });
    setNewProduct(EMPTY_FORM);
    setShowAddForm(false);
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditValues({
      price: String(product.price),
      stock: String(product.stock),
    });
  };

  const saveEdit = async (productId) => {
    await updateProduct(productId, {
      price: Number(editValues.price),
      stock: Math.max(0, Number(editValues.stock)),
    });
    setEditingId(null);
  };

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-sage-soft/50 shadow-card p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-forest text-white flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8 text-terracotta" />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-forest">
              Admin Nursery Studio
            </h1>
            <p className="text-sm text-sage leading-relaxed">
              Manage plant inventory, stock alerts, pricing, and customer order
              fulfillment.
            </p>
          </div>

          {user && !isDemoMode && (
            <div className="p-3 rounded-xl bg-cream text-xs text-sage">
              Signed in as <strong className="text-forest">{user.email}</strong>
              , which currently has a customer role.
            </div>
          )}

          {isDemoMode ? (
            <button
              type="button"
              onClick={loginAsDemoAdmin}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-terracotta" />
              <span>1-Click Demo Admin Access</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="w-full py-3.5 px-6 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
            >
              Sign In with Admin Account
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-dark">
            Operations Dashboard
          </span>
          <h1 className="font-serif text-3xl font-bold text-forest mt-1">
            GreenRoots Admin Studio
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('inventory');
            setShowAddForm((v) => !v);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors shadow-sm self-start sm:self-auto"
        >
          {showAddForm ? (
            <>
              <X className="w-4 h-4" />
              <span>Close Form</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </>
          )}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-sage-soft/50 shadow-soft p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest text-white flex items-center justify-center shrink-0">
            <IndianRupee className="w-6 h-6 text-terracotta" />
          </div>
          <div>
            <p className="text-xs font-semibold text-sage uppercase">
              Total Revenue
            </p>
            <p className="text-2xl font-bold text-forest mt-0.5">
              {formatINR(stats.totalRevenue)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sage-soft/50 shadow-soft p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sage/15 text-forest flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-sage uppercase">
              Total Orders
            </p>
            <p className="text-2xl font-bold text-forest mt-0.5">
              {stats.totalOrders}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sage-soft/50 shadow-soft p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-terracotta-light text-forest flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-sage uppercase">
              Total Products
            </p>
            <p className="text-2xl font-bold text-forest mt-0.5">
              {stats.totalProducts}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sage-soft/50 shadow-soft p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-sage uppercase">
              Low Stock Alerts
            </p>
            <p className="text-2xl font-bold text-forest mt-0.5">
              {stats.lowStockCount}{' '}
              <span className="text-xs font-medium text-sage">(&le; 5 left)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-white rounded-3xl border border-sage-soft/60 shadow-card p-6 sm:p-8 space-y-5 animate-slide-up"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-forest">
              Add New Nursery Product
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-sage hover:text-forest"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                placeholder="Fiddle Leaf Fig"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Category
              </label>
              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Price (₹)
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  placeholder="699"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  MRP (₹)
                </label>
                <input
                  type="number"
                  min={1}
                  value={newProduct.originalPrice}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      originalPrice: e.target.value,
                    })
                  }
                  placeholder="899"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Stock Quantity
              </label>
              <input
                type="number"
                min={0}
                required
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Sunlight
              </label>
              <select
                value={newProduct.sunlight}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, sunlight: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="Bright Direct">Bright Direct</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest mb-1">
                Watering &amp; Difficulty
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProduct.watering}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, watering: e.target.value })
                  }
                  className="w-full px-2.5 py-2 text-xs rounded-xl border border-sage-soft bg-cream/30"
                >
                  <option value="Weekly">Weekly</option>
                  <option value="Twice a week">Twice a week</option>
                  <option value="Daily">Daily</option>
                </select>
                <select
                  value={newProduct.difficulty}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, difficulty: e.target.value })
                  }
                  className="w-full px-2.5 py-2 text-xs rounded-xl border border-sage-soft bg-cream/30"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-forest mb-1">
                Image URL
              </label>
              <input
                type="url"
                required
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              />
            </div>

            <div className="flex items-end pb-1">
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={newProduct.petFriendly}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      petFriendly: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-forest rounded"
                />
                <span>Pet-Friendly Plant</span>
              </label>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-forest mb-1">
                Botanical Description
              </label>
              <textarea
                rows={2}
                required
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                placeholder="Describe foliage, care notes, and pot size..."
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-sage-soft bg-cream/30"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl bg-cream text-forest text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
            >
              Save Product
            </button>
          </div>
        </form>
      )}

      {/* Section Tabs */}
      <div className="flex items-center gap-2 border-b border-sage-soft/50 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
            activeTab === 'inventory'
              ? 'bg-forest text-white'
              : 'bg-white text-forest border border-sage-soft/70 hover:bg-cream-dark'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Inventory ({products.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
            activeTab === 'orders'
              ? 'bg-forest text-white'
              : 'bg-white text-forest border border-sage-soft/70 hover:bg-cream-dark'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Customer Orders ({orders.length})</span>
        </button>
      </div>

      {/* Inventory Table */}
      {activeTab === 'inventory' && (
        <div className="bg-white rounded-3xl border border-sage-soft/50 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-cream/70 border-b border-sage-soft/40 text-[11px] uppercase tracking-wider text-sage">
                  <th className="py-3.5 px-5 font-bold">Product</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Price</th>
                  <th className="py-3.5 px-4 font-bold">Stock</th>
                  <th className="py-3.5 px-5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark text-sm">
                {products.map((product) => {
                  const isEditing = editingId === product.id;
                  const lowStock = Number(product.stock) <= 5;
                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-cream/35 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-11 h-11 rounded-xl object-cover bg-cream-dark shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-forest">
                              {product.name}
                            </p>
                            <p className="text-xs text-sage">
                              {product.sunlight} &bull; {product.difficulty}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-sage">
                        {product.category}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-forest">
                        {isEditing ? (
                          <input
                            type="number"
                            min={1}
                            value={editValues.price}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                price: e.target.value,
                              })
                            }
                            className="w-24 px-2.5 py-1 text-sm rounded-lg border border-forest bg-white"
                          />
                        ) : (
                          formatINR(product.price)
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {isEditing ? (
                          <input
                            type="number"
                            min={0}
                            value={editValues.stock}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                stock: e.target.value,
                              })
                            }
                            className="w-20 px-2.5 py-1 text-sm rounded-lg border border-forest bg-white"
                          />
                        ) : (
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              product.stock <= 0
                                ? 'bg-red-100 text-red-700'
                                : lowStock
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-50 text-emerald-800'
                            }`}
                          >
                            {product.stock} in stock
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() => saveEdit(product.id)}
                                className="px-3 py-1.5 rounded-lg bg-forest text-white text-xs font-semibold hover:bg-forest-light"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-2.5 py-1.5 rounded-lg bg-cream text-forest text-xs font-semibold"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => startEdit(product)}
                                className="p-2 rounded-lg text-sage hover:text-forest hover:bg-cream transition-colors"
                                aria-label={`Edit ${product.name}`}
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProduct(product.id)}
                                className="p-2 rounded-lg text-sage hover:text-red-600 hover:bg-red-50 transition-colors"
                                aria-label={`Delete ${product.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Management */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-sage-soft/50 shadow-soft overflow-hidden">
          {orders.length === 0 ? (
            <div className="p-12 text-center text-sage text-sm">
              No customer orders placed yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream/70 border-b border-sage-soft/40 text-[11px] uppercase tracking-wider text-sage">
                    <th className="py-3.5 px-5 font-bold">Order ID</th>
                    <th className="py-3.5 px-4 font-bold">Customer</th>
                    <th className="py-3.5 px-4 font-bold">Items</th>
                    <th className="py-3.5 px-4 font-bold">Total</th>
                    <th className="py-3.5 px-4 font-bold">Date</th>
                    <th className="py-3.5 px-5 font-bold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-dark text-sm">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-cream/35 transition-colors"
                    >
                      <td className="py-4 px-5 font-mono font-bold text-forest">
                        {order.id}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-forest">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-sage">
                          {order.city} &bull; {order.paymentMethod}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-xs text-sage max-w-xs">
                        {order.items
                          ?.map((i) => `${i.name} (×${i.quantity})`)
                          .join(', ')}
                      </td>
                      <td className="py-4 px-4 font-bold text-forest">
                        {formatINR(order.total)}
                      </td>
                      <td className="py-4 px-4 text-xs text-sage">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value)
                          }
                          aria-label={`Update status for order ${order.id}`}
                          className="text-xs font-bold text-forest bg-cream border border-sage-soft rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-forest/20"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
