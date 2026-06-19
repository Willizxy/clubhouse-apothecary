import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { useProductsStore } from '../store/useProductsStore';
import SEO from '../components/SEO';
import { LogOut, LayoutDashboard, Package, Tag, MessageSquare, Star, PenLine, Trash2, ChevronLeft, TrendingUp, AlertCircle, ShoppingCart, Search, Image, Printer } from 'lucide-react';
import LabelGenerator from '../components/LabelGenerator';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export default function Admin() {
  const { user, logout, isLoading } = useAuthStore();
  const { addToast } = useToastStore();
  const { products, fetchProducts } = useProductsStore();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('stats');
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [posts, setPosts] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [stats, setStats] = useState(null);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingDiscounts, setLoadingDiscounts] = useState(true);
  const [loadingGallery, setLoadingGallery] = useState(true);

  // Search & Detail State
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Editor State
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [currentPost, setCurrentPost] = useState({ title: '', slug: '', category: 'Rituals', excerpt: '', image: '', content: '' });
  const [isAddingDiscount, setIsAddingDiscount] = useState(false);
  const [newDiscount, setNewDiscount] = useState({ code: '', type: 'percent', value: 10, min_purchase: 0 });

  const fetchData = async () => {
    if (activeTab === 'orders') {
      setLoadingOrders(true);
      fetch(`/api/admin/orders?q=${orderSearch}`).then(res => res.json()).then(data => {
        if (!data.error) setOrders(data);
        setLoadingOrders(false);
      });
    } else if (activeTab === 'order-details' && selectedOrder) {
      fetch(`/api/admin/orders/${selectedOrder.id}`).then(res => res.json()).then(data => {
        if (!data.error) setSelectedOrder(data);
      });
    } else if (activeTab === 'reviews') {
      setLoadingReviews(true);
      fetch('/api/admin/reviews').then(res => res.json()).then(data => {
        if (!data.error) setReviews(data);
        setLoadingReviews(false);
      });
    } else if (activeTab === 'products') {
      fetchProducts();
    } else if (activeTab === 'journal') {
      setLoadingPosts(true);
      fetch('/api/admin/posts').then(res => res.json()).then(data => {
        if (!data.error) setPosts(data);
        setLoadingPosts(false);
      });
    } else if (activeTab === 'stats') {
      setLoadingStats(true);
      fetch('/api/admin/stats').then(res => res.json()).then(data => {
        if (!data.error) setStats(data);
        setLoadingStats(false);
      });
    } else if (activeTab === 'discounts') {
      setLoadingDiscounts(true);
      fetch('/api/admin/discounts').then(res => res.json()).then(data => {
        if (!data.error) setDiscounts(data);
        setLoadingDiscounts(false);
      });
    } else if (activeTab === 'gallery') {
      setLoadingGallery(true);
      fetch('/api/admin/ugc').then(res => res.json()).then(data => {
        if (!data.error) setGallery(data);
        setLoadingGallery(false);
      });
    }
  };

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    let timeout;
    if (user && user.role === 'admin') {
      timeout = setTimeout(() => fetchData(), 0);
    }
    return () => clearTimeout(timeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activeTab, orderSearch]);

  const fulfillOrder = async (id) => {
    const tracking = prompt("Enter tracking number:");
    if (!tracking) return;
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, tracking_number: tracking })
      });
      if (!res.ok) throw new Error('Failed to fulfill');
      addToast('Order marked as shipped');
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const handleDiscountSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/discounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDiscount)
      });
      if (!res.ok) throw new Error('Failed to save promo');
      addToast('Discount code created');
      setIsAddingDiscount(false);
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const deleteMedia = async (key) => {
    try {
      await fetch('/api/admin/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key })
      });
    } catch (err) { console.error('Media cleanup failed:', err); }
  };

  const handleGalleryAction = async (id, action, imageUrl) => {
    try {
      const res = await fetch('/api/admin/ugc', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action })
      });
      if (!res.ok) throw new Error(`Failed to ${action}`);
      
      if (action === 'reject' && imageUrl.includes('/api/media/')) {
        await deleteMedia(imageUrl);
      }

      addToast(`Photo ${action}d`);
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const updateProductStock = async (id, newQuantity) => {
    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates: { stock_quantity: parseInt(newQuantity) } })
      });
      if (!res.ok) throw new Error('Failed to update stock');
      addToast('Stock level updated');
      fetchProducts();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const toggleProductStock = async (id, currentStatus) => {
    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates: { isSoldOut: !currentStatus } })
      });
      if (!res.ok) throw new Error('Failed to update product');
      addToast('Inventory updated');
      fetchProducts();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const handleReviewAction = async (id, action) => {
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action })
      });
      if (!res.ok) throw new Error(`Failed to ${action} review`);
      addToast(`Review ${action}d`);
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    const method = currentPost.id ? 'PUT' : 'POST';
    const body = currentPost.id ? { id: currentPost.id, updates: currentPost } : currentPost;
    try {
      const res = await fetch('/api/admin/posts', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Failed to save post');
      addToast('Journal article saved');
      setIsEditingPost(false);
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const deletePost = async (id, imageUrl) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      const res = await fetch('/api/admin/posts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (!res.ok) throw new Error('Failed to delete post');
      
      if (imageUrl && imageUrl.includes('/api/media/')) {
        await deleteMedia(imageUrl);
      }

      addToast('Article deleted');
      fetchData();
    } catch (err) { addToast(err.message, 'error'); }
  };

  if (isLoading || !user || user.role !== 'admin') return <div className="min-h-screen pt-40 flex justify-center"><div className="animate-pulse w-8 h-8 bg-zinc-200 rounded-full"></div></div>;

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO title="Admin Command Center" />
      <div className="max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 border-b border-zinc-100 pb-8 gap-6">
          <div>
            <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 flex items-center gap-2"><LayoutDashboard size={14}/> Command Center</span>
            <h1 className="font-serif text-5xl text-zinc-950">Clubhouse HQ</h1>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-500 hover:text-zinc-950 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </header>

        {/* Improved Tabs */}
        <div className="flex items-center gap-8 mb-12 border-b border-zinc-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'stats', icon: <TrendingUp size={14}/>, label: 'Stats' },
            { id: 'orders', icon: <Package size={14}/>, label: 'Orders' },
            { id: 'products', icon: <Tag size={14}/>, label: 'Inventory' },
            { id: 'journal', icon: <PenLine size={14}/>, label: 'Journal' },
            { id: 'discounts', icon: <Tag size={14}/>, label: 'Promos' },
            { id: 'gallery', icon: <Image size={14}/>, label: 'Gallery' },
            { id: 'reviews', icon: <MessageSquare size={14}/>, label: 'Reviews' },
            { id: 'labels', icon: <Printer size={14}/>, label: 'Labels' },
          ].map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsEditingPost(false); }} className={`pb-4 text-[10px] uppercase tracking-widest font-bold transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'text-zinc-950 border-b-2 border-zinc-950' : (activeTab === 'order-details' && tab.id === 'orders' ? 'text-zinc-950 border-b-2 border-zinc-950' : 'text-zinc-400 hover:text-zinc-600')}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'stats' && stats && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-zinc-950 text-white p-8 rounded-sm shadow-xl col-span-1">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">Revenue</p>
                <p className="font-serif text-4xl">£{stats.revenue}</p>
              </div>
              <div className="bg-white border border-zinc-200 p-8 rounded-sm"><p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">Orders</p><p className="font-serif text-4xl">{stats.orderCount}</p></div>
              <div className="bg-white border border-zinc-200 p-8 rounded-sm"><p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">AOV</p><p className="font-serif text-4xl">£{(stats.revenue / stats.orderCount || 0).toFixed(2)}</p></div>
              <div className="bg-white border border-zinc-200 p-8 rounded-sm"><p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">Recruits</p><p className="font-serif text-4xl">{stats.referrals}</p></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-zinc-50 p-8 rounded-sm border border-zinc-100">
                <h3 className="font-serif text-2xl mb-8 flex items-center gap-3"><ShoppingCart size={20}/> Top Sellers</h3>
                {stats.topSellers.map((item, i) => (
                  <div key={i} className="flex justify-between py-4 border-b border-zinc-200 last:border-0"><span className="text-sm font-bold">{item.name}</span><span className="text-xs bg-white px-3 py-1 rounded-full font-bold">{item.sold} sold</span></div>
                ))}
              </div>
              <div className="bg-zinc-50 p-8 rounded-sm border border-zinc-100">
                <h3 className="font-serif text-2xl mb-8 flex items-center gap-3"><AlertCircle size={20}/> Inventory Alerts</h3>
                {stats.lowStock.map((item, i) => (
                  <div key={i} className="flex justify-between py-4 border-b border-zinc-200 last:border-0"><span className="text-sm">{item.name}</span><span className="text-[10px] font-bold text-red-500 uppercase">{item.stock_quantity} left</span></div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-8">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <input type="text" placeholder="Search orders..." value={orderSearch} onChange={e => setOrderSearch(e.target.value)} className="w-full bg-zinc-50 border border-zinc-100 pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-zinc-300" />
            </div>
            <div className="bg-white border border-zinc-200 rounded-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead><tr className="bg-zinc-50 text-[10px] uppercase tracking-widest text-zinc-500"><th className="p-4">Order ID</th><th className="p-4">Customer</th><th className="p-4">Total</th><th className="p-4">Status</th><th className="p-4 text-right">Action</th></tr></thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="text-sm border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer" onClick={() => { setSelectedOrder(order); setActiveTab('order-details'); }}>
                      <td className="p-4 font-bold">{order.id}</td><td className="p-4">{order.customer_name}</td><td className="p-4 font-serif">£{order.total_amount}</td>
                      <td className="p-4"><span className={`px-2 py-1 text-[9px] font-bold rounded-sm uppercase tracking-widest ${order.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>{order.status}</span></td>
                      <td className="p-4 text-right">{order.status === 'pending' && <button onClick={(e) => { e.stopPropagation(); fulfillOrder(order.id); }} className="text-[10px] font-bold border-b border-zinc-950">Fulfill</button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'order-details' && selectedOrder && (
          <div className="space-y-12">
            <button onClick={() => setActiveTab('orders')} className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-2 hover:text-zinc-950 transition-colors mb-8"><ChevronLeft size={14}/> Back to Orders</button>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b pb-8 border-zinc-100 gap-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 mb-2 block">Order Detail</span>
                <h2 className="font-serif text-4xl">{selectedOrder.id}</h2>
              </div>
              <div className="md:text-right">
                <p className="text-sm font-bold">{selectedOrder.customer_name}</p>
                <p className="text-xs text-zinc-500">{selectedOrder.customer_email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h3 className="font-serif text-2xl mb-6 text-zinc-950">Line Items</h3>
                <div className="space-y-4">
                  {selectedOrder.items?.map((item, i) => (
                    <div key={i} className="bg-zinc-50 p-6 flex justify-between items-center rounded-sm border border-zinc-100">
                      <div className="flex items-center gap-6">
                        <img src={item.image} className="w-12 h-12 object-contain mix-blend-multiply" />
                        <div><p className="font-bold text-sm">{item.name}</p><p className="text-[10px] text-zinc-400 uppercase font-bold">Qty: {item.quantity}</p></div>
                      </div>
                      <p className="font-serif text-lg">£{item.price_at_purchase * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-1">
                <div className="bg-zinc-950 text-white p-8 rounded-sm shadow-xl">
                   <h3 className="font-serif text-xl mb-6">Delivery Details</h3>
                   <div className="space-y-6 text-sm font-light opacity-80 mb-8">
                     <p className="leading-relaxed">{selectedOrder.shipping_address}</p>
                     <div className="pt-6 border-t border-white/10 space-y-2">
                       <p className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">Logistics</p>
                       <p className="italic">Status: {selectedOrder.status.toUpperCase()}</p>
                       {selectedOrder.tracking_number && <p className="font-mono text-[10px] bg-white/10 p-2 rounded-sm">Track: {selectedOrder.tracking_number}</p>}
                     </div>
                   </div>
                   {selectedOrder.status === 'pending' && (
                     <button onClick={() => fulfillOrder(selectedOrder.id)} className="w-full bg-white text-zinc-950 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-100 transition-colors">Mark as Shipped</button>
                   )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'discounts' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center"><h2 className="font-serif text-3xl">Promo Codes</h2><button onClick={() => setIsAddingDiscount(true)} className="bg-zinc-950 text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest">+ New Code</button></div>
            {isAddingDiscount && (
              <form onSubmit={handleDiscountSubmit} className="bg-zinc-50 p-8 rounded-sm border border-zinc-100 flex flex-wrap gap-6 items-end">
                <div><label className="text-[9px] font-bold uppercase text-zinc-400 block mb-2">Code</label><input type="text" required value={newDiscount.code} onChange={e => setNewDiscount({...newDiscount, code: e.target.value.toUpperCase()})} className="bg-white border p-2 text-xs w-32" /></div>
                <div><label className="text-[9px] font-bold uppercase text-zinc-400 block mb-2">Type</label><select value={newDiscount.type} onChange={e => setNewDiscount({...newDiscount, type: e.target.value})} className="bg-white border p-2 text-xs"><option value="percent">Percentage</option><option value="fixed">Fixed Amount</option></select></div>
                <div><label className="text-[9px] font-bold uppercase text-zinc-400 block mb-2">Value</label><input type="number" required value={newDiscount.value} onChange={e => setNewDiscount({...newDiscount, value: parseInt(e.target.value)})} className="bg-white border p-2 text-xs w-20" /></div>
                <div><label className="text-[9px] font-bold uppercase text-zinc-400 block mb-2">Min Spend</label><input type="number" value={newDiscount.min_purchase} onChange={e => setNewDiscount({...newDiscount, min_purchase: parseInt(e.target.value)})} className="bg-white border p-2 text-xs w-20" /></div>
                <button className="bg-[#7b9380] text-white px-6 py-2.5 text-[9px] font-bold uppercase">Save Promo</button>
              </form>
            )}
            <div className="bg-white border border-zinc-200 rounded-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead><tr className="bg-zinc-50 text-[10px] uppercase tracking-widest text-zinc-500"><th className="p-4">Code</th><th className="p-4">Benefit</th><th className="p-4">Condition</th><th className="p-4">Status</th></tr></thead>
                <tbody>
                  {discounts.map(d => (
                    <tr key={d.id} className="text-sm border-b border-zinc-100"><td className="p-4 font-bold">{d.code}</td><td className="p-4">{d.type === 'percent' ? `${d.value}% Off` : `£${d.value} Off`}</td><td className="p-4 text-zinc-500">Min £{d.min_purchase}</td><td className="p-4"><span className="text-[9px] font-bold uppercase text-[#7b9380]">Active</span></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-8">
            <h2 className="font-serif text-3xl">Photo Moderation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gallery.map(item => (
                <div key={item.id} className="bg-zinc-50 border border-zinc-100 rounded-sm overflow-hidden flex flex-col">
                  <img src={item.image_url} className="aspect-square object-cover" />
                  <div className="p-6 flex-grow">
                    <p className="text-[10px] font-bold uppercase text-zinc-400 mb-2">@{item.user_handle}</p>
                    <p className="text-xs italic text-zinc-600 mb-6">"{item.caption}"</p>
                    <div className="flex gap-4">
                      <button onClick={() => handleGalleryAction(item.id, 'reject', item.image_url)} className="flex-1 border text-[9px] font-bold uppercase py-2 hover:bg-red-50 text-red-500 transition-colors">Reject</button>
                      <button onClick={() => handleGalleryAction(item.id, 'approve', item.image_url)} className="flex-1 bg-zinc-950 text-white text-[9px] font-bold uppercase py-2 hover:bg-zinc-800 transition-colors">Approve</button>
                    </div>
                  </div>
                </div>
              ))}
              {gallery.length === 0 && <div className="col-span-full p-20 text-center text-zinc-400 italic bg-zinc-50 rounded-sm border border-dashed border-zinc-200">No photos awaiting moderation.</div>}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <h2 className="font-serif text-3xl mb-8">Inventory</h2>
            <div className="bg-white border border-zinc-200 rounded-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead><tr className="bg-zinc-50 text-[10px] uppercase tracking-widest text-zinc-500"><th className="p-4">Product</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4 text-right">Action</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} className="text-sm border-b border-zinc-100"><td className="p-4 font-bold">{p.name}</td><td className="p-4 font-serif">£{p.price}</td><td className="p-4"><input type="number" defaultValue={p.stock_quantity} onBlur={e => updateProductStock(p.id, e.target.value)} className="w-16 border p-1 text-center" /></td><td className="p-4 text-right"><button onClick={() => toggleProductStock(p.id, p.isSoldOut)} className="text-[9px] font-bold uppercase border-b">{p.isSoldOut ? 'In Stock' : 'Out Stock'}</button></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'journal' && (
          <div>
            {!isEditingPost ? (
              <div className="space-y-8">
                <div className="flex justify-between items-center"><h2 className="font-serif text-3xl">The Journal</h2><button onClick={() => { setCurrentPost({ title: '', slug: '', category: 'Rituals', excerpt: '', image: '', content: '' }); setIsEditingPost(true); }} className="bg-zinc-950 text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest">+ New Article</button></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {posts.map(post => (
                    <div key={post.id} className="bg-zinc-50 border border-zinc-100 rounded-sm overflow-hidden group">
                      <div className="aspect-video relative overflow-hidden"><img src={post.image} className="object-cover w-full h-full group-hover:scale-105 transition-transform" /><div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4"><button onClick={() => { setCurrentPost(post); setIsEditingPost(true); }} className="bg-white p-2 rounded-full"><PenLine size={16}/></button><button onClick={() => deletePost(post.id, post.image)} className="bg-red-500 text-white p-2 rounded-full"><Trash2 size={16}/></button></div></div>
                      <div className="p-6"><h3 className="font-serif text-lg line-clamp-1">{post.title}</h3></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-4xl space-y-12">
                <button onClick={() => setIsEditingPost(false)} className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-2"><ChevronLeft size={14}/> Back</button>
                <form onSubmit={handlePostSubmit} className="space-y-8">
                  <div className="grid grid-cols-2 gap-8"><input type="text" placeholder="Title" required value={currentPost.title} onChange={e => setCurrentPost({...currentPost, title: e.target.value})} className="border p-4 text-sm" /><input type="text" placeholder="Slug" required value={currentPost.slug} onChange={e => setCurrentPost({...currentPost, slug: e.target.value})} className="border p-4 text-sm" /></div>
                  <div className="grid grid-cols-2 gap-8"><select value={currentPost.category} onChange={e => setCurrentPost({...currentPost, category: e.target.value})} className="border p-4 text-sm"><option>Rituals</option><option>Science</option><option>Grooming</option><option>Ambassador</option><option>Recovery</option></select><input type="text" placeholder="Image URL" value={currentPost.image} onChange={e => setCurrentPost({...currentPost, image: e.target.value})} className="border p-4 text-sm" /></div>
                  <textarea placeholder="Excerpt" value={currentPost.excerpt} onChange={e => setCurrentPost({...currentPost, excerpt: e.target.value})} className="w-full border p-4 text-sm resize-none" />
                  <div className="bg-zinc-50 border p-4"><ReactQuill theme="snow" value={currentPost.content} onChange={c => setCurrentPost({...currentPost, content: c})} /></div>
                  <button className="bg-zinc-950 text-white px-12 py-4 text-[10px] font-bold uppercase tracking-widest">Save Article</button>
                </form>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-8">
            <h2 className="font-serif text-3xl">Reviews</h2>
            <div className="space-y-6">
              {reviews.map(r => (
                <div key={r.id} className="bg-zinc-50 border p-8 flex justify-between items-center">
                  <div className="space-y-2"><p className="font-bold">{r.author} <span className="text-[9px] uppercase tracking-widest text-zinc-400">on {r.product_name}</span></p><div className="flex text-[#7b9380]">{[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i<r.rating ? "currentColor" : "none"}/>)}</div><p className="text-xs italic">"{r.comment}"</p></div>
                  <div className="flex gap-4"><button onClick={() => handleReviewAction(r.id, 'reject')} className="text-red-500 text-[10px] font-bold uppercase border-b border-red-200">Reject</button><button onClick={() => handleReviewAction(r.id, 'approve')} className="text-zinc-950 text-[10px] font-bold uppercase border-b border-zinc-950">Approve</button></div>
                </div>
              ))}
              {reviews.length === 0 && <p className="text-center italic text-zinc-400 p-20 bg-zinc-50 rounded-sm border border-dashed">No pending reviews.</p>}
            </div>
          </div>
        )}

        {activeTab === 'labels' && (
          <div className="space-y-8">
            <LabelGenerator />
          </div>
        )}
      </div>
    </div>
  );
}
