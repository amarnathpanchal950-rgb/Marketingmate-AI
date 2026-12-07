import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Edit3, Package, Plus, Search, Trash2, Wand2, X } from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import EmptyState from "../../components/ui/EmptyState";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";

const CATEGORIES = ["Best Seller", "Bakery", "Cold Drinks", "Combos", "Clothing", "Services", "Other"];

export default function ProductInput() {
  const { products, upsertProduct, deleteProduct } = useBusiness();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Best Seller",
    description: "",
  });

  const resetForm = () => {
    setForm({ name: "", price: "", category: "Best Seller", description: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const openEdit = (prod) => {
    setForm({
      name: prod.name,
      price: String(prod.price),
      category: prod.category || "Best Seller",
      description: prod.description || "",
    });
    setEditingId(prod.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      showToast("Please enter a product name and price.", "error");
      return;
    }
    await upsertProduct({
      id: editingId,
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      description: form.description.trim(),
    });
    showToast(editingId ? "Product updated!" : "Product added to your catalog!", "success");
    resetForm();
  };

  const handleDelete = async (id, name) => {
    await deleteProduct(id);
    showToast(`Removed "${name}".`, "info");
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      (p.category || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Package className="w-7 h-7 text-teal-400" />
            Products & Menu
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Add your best-sellers so AI can write accurate captions, promos & combo deals.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Add / Edit Modal Card */}
      {showForm && (
        <GlassCard hover={false} className="p-6 border-teal-500/40">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg dark:text-white text-slate-900">
              {editingId ? "Edit Product" : "Add a New Product or Service"}
            </h2>
            <button
              onClick={resetForm}
              className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-200 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                Product / Service Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Cardamom Masala Chai"
                className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Price (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="149"
                  className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                Short Description (What makes customers love it?)
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="e.g., Freshly brewed Assam tea with crushed cardamom and warm bun maska."
                className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-xl text-sm border dark:border-slate-700 border-slate-300 dark:text-slate-300 text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400"
              >
                {editingId ? "Update Product" : "Save Product"}
              </button>
            </div>
          </form>
        </GlassCard>
      )}

      {/* Search bar */}
      {products.length > 0 && (
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or categories…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900/60 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
          />
        </div>
      )}

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products added yet"
          description="Add your first product or service so MarketMate AI can write personalized captions and promo offers."
          actionLabel="Add Your First Product"
          onAction={() => setShowForm(true)}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prod, idx) => (
            <GlassCard key={prod.id} delay={idx * 0.04} className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-500/15 text-teal-400">
                    {prod.category || "Product"}
                  </span>
                  <span className="font-display font-bold text-lg gradient-text">
                    ₹{prod.price}
                  </span>
                </div>
                <h3 className="font-bold text-base dark:text-white text-slate-900">
                  {prod.name}
                </h3>
                <p className="text-xs dark:text-slate-400 text-slate-600 mt-1.5 leading-relaxed">
                  {prod.description || "Ready to promote on Instagram, Facebook & WhatsApp."}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t dark:border-slate-800/80 border-slate-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => navigate("/app/content", { state: { product: prod } })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:underline"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  Write Post
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEdit(prod)}
                    className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-200 text-slate-400 hover:text-teal-400 transition"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(prod.id, prod.name)}
                    className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-200 text-slate-400 hover:text-rose-400 transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
