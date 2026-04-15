import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock, LayoutDashboard, Package, ShoppingBag, Eye, EyeOff,
  Pencil, Save, X, Plus, Trash2, CheckCircle, AlertCircle,
  ChevronLeft, BookOpen, RefreshCw, ToggleLeft, ToggleRight,
  ArrowUpDown, DollarSign
} from "lucide-react";

const API_BASE = "/api";

type Product = {
  id: string;
  type: "course" | "merch";
  title: string;
  description: string;
  price: number;
  original_price: number | null;
  tags: string[];
  badge: string | null;
  gradient: string;
  accent: string;
  active: boolean;
  duration: string | null;
  students: string | null;
  rating: number | null;
  reviews: number | null;
  level: string | null;
  includes: string[];
  options: string[];
  created_at: string;
  updated_at: string;
};

type Order = {
  id: string;
  email: string;
  name: string;
  address: string | null;
  city: string | null;
  country: string | null;
  items: any[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: string;
  created_at: string;
};

function LoginScreen({ onLogin }: { onLogin: (pw: string) => void }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/admin/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        sessionStorage.setItem("admin_pw", password);
        onLogin(password);
      } else {
        setError("Incorrect password. Try again.");
      }
    } catch {
      setError("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080810] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Alex Rivers — Manage products & orders</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wide mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 pr-12"
                  placeholder="Enter admin password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-black font-bold rounded-xl hover:brightness-110 transition-all disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Sign In"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

function EditProductModal({
  product,
  onSave,
  onClose,
  adminPw,
}: {
  product: Product;
  onSave: (updated: Product) => void;
  onClose: () => void;
  adminPw: string;
}) {
  const [form, setForm] = useState({ ...product });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof Product, val: any) =>
    setForm(f => ({ ...f, [key]: val }));

  const handleSave = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": adminPw,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.data) {
        onSave(data.data);
      } else {
        setError(data.error || "Save failed");
      }
    } catch {
      setError("Connection error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0f0f1a] border border-white/10 rounded-2xl p-6 z-10"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">Edit Product</h2>
            <p className="text-xs text-gray-500 font-mono mt-0.5">{product.id}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input
              className="field"
              value={form.title}
              onChange={e => set("title", e.target.value)}
            />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              className="field min-h-[100px] resize-y"
              value={form.description}
              onChange={e => set("description", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Price ($)</label>
              <input
                type="number"
                className="field"
                value={form.price}
                onChange={e => set("price", Number(e.target.value))}
              />
            </div>
            <div>
              <label className="label">Original Price ($) <span className="text-gray-600">— optional</span></label>
              <input
                type="number"
                className="field"
                value={form.original_price ?? ""}
                onChange={e => set("original_price", e.target.value ? Number(e.target.value) : null)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Badge <span className="text-gray-600">— optional</span></label>
              <input
                className="field"
                value={form.badge ?? ""}
                onChange={e => set("badge", e.target.value || null)}
                placeholder="e.g. Bestseller, New"
              />
            </div>
            <div>
              <label className="label">Tags <span className="text-gray-600">— comma separated</span></label>
              <input
                className="field"
                value={form.tags?.join(", ") ?? ""}
                onChange={e => set("tags", e.target.value.split(",").map(t => t.trim()).filter(Boolean))}
              />
            </div>
          </div>

          {form.type === "course" && (
            <>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="label">Duration</label>
                  <input className="field" value={form.duration ?? ""} onChange={e => set("duration", e.target.value)} placeholder="e.g. 6.5 hours" />
                </div>
                <div>
                  <label className="label">Students</label>
                  <input className="field" value={form.students ?? ""} onChange={e => set("students", e.target.value)} placeholder="e.g. 1,240" />
                </div>
                <div>
                  <label className="label">Level</label>
                  <input className="field" value={form.level ?? ""} onChange={e => set("level", e.target.value)} placeholder="e.g. Intermediate" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Rating (0–5)</label>
                  <input type="number" step="0.1" min="0" max="5" className="field" value={form.rating ?? ""} onChange={e => set("rating", e.target.value ? Number(e.target.value) : null)} />
                </div>
                <div>
                  <label className="label">Reviews count</label>
                  <input type="number" className="field" value={form.reviews ?? ""} onChange={e => set("reviews", e.target.value ? Number(e.target.value) : null)} />
                </div>
              </div>
              <div>
                <label className="label">Includes <span className="text-gray-600">— one per line</span></label>
                <textarea
                  className="field min-h-[80px] resize-y"
                  value={form.includes?.join("\n") ?? ""}
                  onChange={e => set("includes", e.target.value.split("\n").map(s => s.trim()).filter(Boolean))}
                />
              </div>
            </>
          )}

          {form.type === "merch" && (
            <div>
              <label className="label">Options <span className="text-gray-600">— one per line</span></label>
              <textarea
                className="field min-h-[80px] resize-y"
                value={form.options?.join("\n") ?? ""}
                onChange={e => set("options", e.target.value.split("\n").map(s => s.trim()).filter(Boolean))}
              />
            </div>
          )}

          <div className="flex items-center gap-3 py-2">
            <button
              type="button"
              onClick={() => set("active", !form.active)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                form.active
                  ? "bg-green-500/15 border-green-500/30 text-green-400"
                  : "bg-red-500/15 border-red-500/30 text-red-400"
              }`}
            >
              {form.active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
              {form.active ? "Active — visible in store" : "Inactive — hidden from store"}
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 py-2.5 bg-primary text-black font-bold rounded-xl hover:brightness-110 transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
            >
              <Save className="w-4 h-4" />
              {loading ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProductsTab({ adminPw }: { adminPw: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [filter, setFilter] = useState<"all" | "course" | "merch">("all");
  const [toast, setToast] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/products/all`, {
        headers: { "x-admin-password": adminPw },
      });
      const data = await res.json();
      setProducts(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleToggleActive = async (product: Product) => {
    try {
      const res = await fetch(`${API_BASE}/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-password": adminPw },
        body: JSON.stringify({ ...product, active: !product.active }),
      });
      const data = await res.json();
      if (data.data) {
        setProducts(ps => ps.map(p => p.id === product.id ? data.data : p));
        showToast(`${product.title} is now ${data.data.active ? "active" : "inactive"}`);
      }
    } catch {}
  };

  const handleSave = (updated: Product) => {
    setProducts(ps => ps.map(p => p.id === updated.id ? updated : p));
    setEditing(null);
    showToast("Product saved successfully");
  };

  const filtered = products.filter(p => filter === "all" || p.type === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {(["all", "course", "merch"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-xl text-xs font-mono capitalize transition-all ${
                filter === f
                  ? "bg-primary/20 border border-primary/40 text-primary"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:text-gray-300"
              }`}
            >
              {f === "all" ? `All (${products.length})` : `${f === "course" ? "Courses" : "Merch"} (${products.filter(p => p.type === f).length})`}
            </button>
          ))}
        </div>
        <button
          onClick={fetchProducts}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white text-xs transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500">Loading products…</div>
      ) : (
        <div className="space-y-3">
          {filtered.map(product => (
            <motion.div
              key={product.id}
              layout
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                product.active
                  ? "bg-white/3 border-white/8 hover:border-white/15"
                  : "bg-white/1 border-white/5 opacity-60"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shrink-0`}>
                {product.type === "course"
                  ? <BookOpen className={`w-4 h-4 ${product.accent}`} />
                  : <Package className={`w-4 h-4 ${product.accent}`} />
                }
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-white text-sm truncate">{product.title}</span>
                  {product.badge && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-gray-400 shrink-0">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="font-mono capitalize">{product.type}</span>
                  <span>·</span>
                  <span>{product.tags?.join(", ")}</span>
                  {!product.active && <span className="text-red-400">· Hidden</span>}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-white font-bold text-sm">${product.price}</div>
                {product.original_price && (
                  <div className="text-xs text-gray-500 line-through">${product.original_price}</div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleActive(product)}
                  title={product.active ? "Deactivate" : "Activate"}
                  className={`p-2 rounded-lg border transition-all ${
                    product.active
                      ? "bg-green-500/10 border-green-500/20 text-green-400 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400"
                      : "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-green-500/10 hover:border-green-500/20 hover:text-green-400"
                  }`}
                >
                  {product.active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setEditing(product)}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {editing && (
          <EditProductModal
            product={editing}
            adminPw={adminPw}
            onSave={handleSave}
            onClose={() => setEditing(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 bg-green-500/20 border border-green-500/30 rounded-2xl text-green-400 text-sm font-medium backdrop-blur-sm z-50"
          >
            <CheckCircle className="w-4 h-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrdersTab({ adminPw }: { adminPw: string }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        headers: { "x-admin-password": adminPw },
      });
      const data = await res.json();
      setOrders(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`${API_BASE}/orders/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-password": adminPw },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.data) {
        setOrders(os => os.map(o => o.id === id ? data.data : o));
      }
    } catch {}
  };

  const statusColors: Record<string, string> = {
    pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    processing: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    shipped: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    delivered: "text-green-400 bg-green-400/10 border-green-400/20",
    cancelled: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Orders", value: orders.length, icon: ShoppingBag },
          { label: "Total Revenue", value: `$${(revenue / 100).toFixed(2)}`, icon: DollarSign },
          { label: "Pending", value: orders.filter(o => o.status === "pending").length, icon: AlertCircle },
        ].map(stat => (
          <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
              <stat.icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="text-xs text-gray-500 font-mono">{stat.label}</div>
              <div className="text-lg font-bold text-white">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          onClick={fetchOrders}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white text-xs transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500">Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <ShoppingBag className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p>No orders yet.</p>
          <p className="text-xs mt-1 text-gray-600">Orders placed through checkout will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map(order => (
            <div
              key={order.id}
              className="bg-white/3 border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-xs text-gray-400">{order.id}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full border capitalize ${statusColors[order.status] ?? "text-gray-400 bg-white/5 border-white/10"}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="font-semibold text-white">{order.name}</div>
                  <div className="text-xs text-gray-400">{order.email}</div>
                  {order.city && <div className="text-xs text-gray-500">{order.city}, {order.country}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-bold text-white">${(order.total / 100).toFixed(2)}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(order.created_at).toLocaleDateString("en-US", {
                      month: "short", day: "numeric", year: "numeric"
                    })}
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-500 mb-3">
                {Array.isArray(order.items) && order.items.map((item: any, i: number) => (
                  <span key={i}>{i > 0 && ", "}{item.title}{item.quantity > 1 ? ` ×${item.quantity}` : ""}</span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-mono mr-1">Status:</span>
                {["pending", "processing", "shipped", "delivered", "cancelled"].map(s => (
                  <button
                    key={s}
                    onClick={() => updateStatus(order.id, s)}
                    className={`px-2.5 py-1 text-xs rounded-lg border capitalize transition-all ${
                      order.status === s
                        ? statusColors[s]
                        : "bg-white/3 border-white/8 text-gray-600 hover:text-gray-400 hover:border-white/15"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [adminPw, setAdminPw] = useState(() => sessionStorage.getItem("admin_pw") || "");
  const [authed, setAuthed] = useState(false);
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [verifying, setVerifying] = useState(!!adminPw);

  useEffect(() => {
    if (adminPw && !authed) {
      fetch(`${API_BASE}/admin/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: adminPw }),
      })
        .then(r => r.json())
        .then(d => {
          if (d.success) setAuthed(true);
          else {
            sessionStorage.removeItem("admin_pw");
            setAdminPw("");
          }
        })
        .catch(() => {
          setAdminPw("");
        })
        .finally(() => setVerifying(false));
    } else {
      setVerifying(false);
    }
  }, []);

  const handleLogin = (pw: string) => {
    setAdminPw(pw);
    setAuthed(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_pw");
    setAdminPw("");
    setAuthed(false);
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-[#080810] flex items-center justify-center">
        <div className="text-gray-400 text-sm">Checking session…</div>
      </div>
    );
  }

  if (!authed) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <style>{`
        .label { display: block; font-size: 0.75rem; font-family: monospace; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.375rem; }
        .field { width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); border-radius: 0.75rem; padding: 0.625rem 0.875rem; color: white; font-size: 0.875rem; outline: none; transition: border-color 0.2s; }
        .field:focus { border-color: rgba(var(--primary), 0.5); }
        .field::placeholder { color: #4b5563; }
      `}</style>

      <header className="border-b border-white/8 bg-white/2 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-1.5 text-gray-500 hover:text-white transition-colors text-sm mr-2">
              <ChevronLeft className="w-4 h-4" /> Back to site
            </a>
            <div className="w-px h-4 bg-white/10" />
            <LayoutDashboard className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">Admin Dashboard</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white text-xs transition-all"
          >
            <Lock className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your product catalog and view orders</p>
        </div>

        <div className="flex gap-2 mb-6 p-1.5 bg-white/5 border border-white/10 rounded-2xl w-fit">
          {([
            { id: "products", label: "Products", icon: Package },
            { id: "orders", label: "Orders", icon: ShoppingBag },
          ] as const).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                activeTab === tab.id ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="admin-tab"
                  className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "products" && <ProductsTab adminPw={adminPw} />}
            {activeTab === "orders" && <OrdersTab adminPw={adminPw} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
