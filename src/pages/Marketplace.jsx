import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, Tag, ShieldCheck, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../services/firebase';

export const Marketplace = () => {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/marketplace`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/marketplace`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newProduct)
      });
      if (response.ok) {
        setShowForm(false);
        setNewProduct({ name: '', description: '', price: '' });
        fetchProducts();
      }
    } catch (error) {
      console.error('Error posting product:', error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">System Marketplace</h1>
          <p className="text-gray-500">Buy and sell digital assets, modules, and services.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-bold flex items-center space-x-2 transition shadow-lg shadow-indigo-500/20"
        >
          <Plus size={20} />
          <span>{showForm ? 'Cancel' : 'Post Product'}</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handlePost} className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="bg-black border border-gray-800 rounded-xl p-3 text-white focus:border-indigo-500 outline-none"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              className="bg-black border border-gray-800 rounded-xl p-3 text-white focus:border-indigo-500 outline-none"
              required
            />
          </div>
          <textarea
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            className="w-full bg-black border border-gray-800 rounded-xl p-3 text-white focus:border-indigo-500 outline-none h-24 resize-none"
            required
          ></textarea>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition">
            Publish Product
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-gray-500 font-mono italic">Initializing marketplace data...</div>
        ) : products.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-gray-900 border border-gray-800 rounded-3xl">
            <ShoppingBag size={48} className="mx-auto text-gray-700 mb-4 opacity-20" />
            <p className="text-gray-500">The marketplace is currently empty. Be the first to list a product!</p>
          </div>
        ) : (
          products.map((product) => (
            <div key={product._id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 group">
              <div className="aspect-video bg-gray-950 flex items-center justify-center border-b border-gray-800 relative overflow-hidden">
                 <ShoppingBag size={48} className="text-gray-800 group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-3 right-3 bg-indigo-600 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter shadow-xl">
                   {product.status}
                 </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg group-hover:text-indigo-400 transition-colors">{product.name}</h3>
                  <span className="text-indigo-500 font-black">${product.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <div className="flex items-center space-x-2 text-xs text-gray-600 font-medium">
                    <Clock size={12} />
                    <span>{new Date(product.createdAt).toLocaleDateString()}</span>
                  </div>
                  <button className="bg-gray-800 hover:bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {isAdmin && (
        <section className="bg-indigo-600/5 border border-indigo-500/20 rounded-3xl p-8 mt-12">
           <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-indigo-500 rounded-xl">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Admin Oversight</h2>
           </div>
           <p className="text-gray-400 text-sm mb-8 max-w-2xl">
             As a system administrator, you have the power to approve, reject, or remove marketplace listings to ensure the integrity of the platform.
           </p>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-black/40 border border-gray-800 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-gray-500 uppercase">Pending Approvals</span>
                  <span className="text-2xl font-black">{products.filter(p => p.status === 'Pending').length}</span>
                </div>
                <button className="text-indigo-400 text-xs font-bold hover:underline uppercase">Review All</button>
              </div>
              <div className="bg-black/40 border border-gray-800 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-gray-500 uppercase">Total Revenue</span>
                  <span className="text-2xl font-black text-green-500">$0.00</span>
                </div>
                <button className="text-green-400 text-xs font-bold hover:underline uppercase">Full Report</button>
              </div>
           </div>
        </section>
      )}
    </div>
  );
};
