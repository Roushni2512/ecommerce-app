"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import ProductSkeleton from "@/components/ProductSkeleton";

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={filled ? "text-red-500" : "text-zinc-400 group-hover:text-red-500 transition-colors"}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
    category: "",
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [addedToCart, setAddedToCart] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Check role from token & Fetch Data
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (!storedToken) {
      router.push("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(storedToken.split(".")[1]));
      setIsAdmin(payload.role === "ADMIN");
    } catch {
      router.push("/login");
    }

    fetchProducts();
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:3000/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setWishlistIds(data.map((item: any) => item.product.id));
      }
    } catch (error) {
      console.error("Failed to fetch wishlist", error);
    }
  };

  const toggleWishlist = async (productId: number) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:3000/wishlist/${productId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.added) {
          setWishlistIds([...wishlistIds, productId]);
          toast.success("Added to wishlist");
        } else {
          setWishlistIds(wishlistIds.filter(id => id !== productId));
          toast.success("Removed from wishlist");
        }
      }
    } catch (error) {
      toast.error("Failed to update wishlist");
    }
  };

  // 📦 Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3000/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      const data = await res.json();
      setProducts(data);
    } else {
      router.push("/login");
    }
    setLoading(false);
  };

  // ➕ Create / Update product
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:3000/products/${editingId}`
      : "http://localhost:3000/products";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      }),
    });

    if (!res.ok) {
      toast.error("Error creating product");
      return;
    }

    toast.success(editingId ? "Product updated successfully!" : "Product created successfully!");

    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      image: "",
      category: "",
    });

    setEditingId(null);
    fetchProducts();
  };

  // ✏️ Edit
  const handleEdit = (product: any) => {
    setEditingId(product.id);
    setForm(product);
  };

  // ❌ Delete
  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchProducts();
  };

  // 🛒 Add to cart
  const handleAddToCart = (product: any) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingItemIndex = cart.findIndex((item: any) => {
      const itemProduct = item.product || item;
      return itemProduct.id === product.id;
    });

    if (existingItemIndex !== -1) {
      if (cart[existingItemIndex].product) {
        cart[existingItemIndex].quantity += 1;
      } else {
        cart[existingItemIndex] = {
          product: cart[existingItemIndex],
          quantity: 2
        };
      }
      toast.success("Quantity updated in cart");
    } else {
      cart.push({ product, quantity: 1 });
      toast.success("Added to cart");
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pb-40">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Explore Collection<span className="text-zinc-300">.</span></h1>
          <p className="text-zinc-500 max-w-lg">Discover our curated selection of high-quality essentials designed for modern living.</p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200/50">
          <span className="px-4 py-2 text-sm font-bold bg-white text-black rounded-xl shadow-sm">All Products</span>
          <span className="px-4 py-2 text-sm font-bold text-zinc-400 hover:text-black transition-colors cursor-pointer">New Arrivals</span>
        </div>
      </div>

      {/* ADMIN FORM */}
      {isAdmin && (
        <div className="mb-24 p-10 rounded-[40px] border border-zinc-200/50 bg-white shadow-2xl shadow-zinc-200/50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white font-bold">A</div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Admin Dashboard</h2>
              <p className="text-sm text-zinc-400">{editingId ? "Modify product details" : "Add a new masterpiece to your store"}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Product Name</label>
              <input
                placeholder="Ex: Minimalist Watch"
                className="w-full border border-zinc-200 bg-zinc-50 p-4 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black transition-all"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="space-y-2 lg:col-span-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Description</label>
              <input
                placeholder="Tell the story of this product..."
                className="w-full border border-zinc-200 bg-zinc-50 p-4 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black transition-all"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Price (₹)</label>
              <input
                type="number"
                placeholder="499"
                className="w-full border border-zinc-200 bg-zinc-50 p-4 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black transition-all"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Stock Level</label>
              <input
                type="number"
                placeholder="50"
                className="w-full border border-zinc-200 bg-zinc-50 p-4 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black transition-all"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Image URL</label>
              <input
                placeholder="https://images..."
                className="w-full border border-zinc-200 bg-zinc-50 p-4 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black transition-all"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <div className="lg:col-span-3 flex justify-end pt-4">
              <button className="bg-zinc-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-black transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-black/10">
                {editingId ? "Update Product" : "Launch Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))
        ) : (
          products.map((product) => (
            <div key={product.id} className="group relative flex flex-col h-full bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500 hover:-translate-y-2">

              {/* Image Container */}
              <div className="aspect-[4/5] bg-zinc-50 relative overflow-hidden">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-400 uppercase tracking-widest text-[10px] font-bold">Image Pending</div>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-all transform hover:scale-110 active:scale-90 z-10"
                >
                  <HeartIcon filled={wishlistIds.includes(product.id)} />
                </button>

                {/* Status Badges */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {product.stock < 10 && (
                    <span className="px-3 py-1 bg-red-500 text-white text-[10px] font-bold rounded-lg shadow-lg uppercase tracking-wider">Low Stock</span>
                  )}
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-[10px] font-bold rounded-lg shadow-sm uppercase tracking-wider">{product.category || 'Collection'}</span>
                </div>
              </div>

              {/* Info Area */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1 truncate group-hover:text-black transition-colors">{product.name}</h3>
                  <p className="text-sm text-zinc-400 line-clamp-2 mb-4 leading-relaxed">{product.description || 'A masterpiece of minimalism and functionality.'}</p>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <p className="text-2xl font-black text-black">₹{product.price}</p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full py-4 rounded-2xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 ${addedToCart === product.id
                      ? "bg-green-500 text-white shadow-lg shadow-green-200"
                      : "bg-zinc-900 text-white hover:bg-black shadow-lg shadow-black/5"
                      }`}
                  >
                    {addedToCart === product.id ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        Added
                      </>
                    ) : (
                      "Add to Cart"
                    )}
                  </button>

                  {isAdmin && (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="py-2.5 bg-zinc-50 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="py-2.5 bg-zinc-50 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
        </div>
    </div>
  );
}
