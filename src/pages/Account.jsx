import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import SEO from '../components/SEO';
import { LogOut, Package, User, Settings, RefreshCw, X, Award, Users, Trophy, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Account() {
  const { user, logout, isLoading, checkAuth } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('orders');
  const [isEditing, setIsEditing] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [redeemedRewards, setRedeemedRewards] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [memberOrders, setMemberOrders] = useState([]);
  const [loadingSubs, setLoadingSubs] = useState(true);
  const [loadingRewards, setLoadingRewards] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  
  const [profile, setProfile] = useState({
    avatar_url: '',
    preferences: { beardLength: 'Short', skinType: 'Normal', preferredScent: 'Woody' }
  });

  const fetchSubscriptions = async () => {
    setLoadingSubs(true);
    try {
      const res = await fetch('/api/auth/subscriptions');
      const data = await res.json();
      if (!data.error) setSubscriptions(data);
    } finally {
      setLoadingSubs(false);
    }
  };

  const fetchRewards = async () => {
    setLoadingRewards(true);
    try {
      const res = await fetch('/api/auth/rewards');
      const data = await res.json();
      if (!data.error) setRedeemedRewards(data);
    } finally {
      setLoadingRewards(false);
    }
  };

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/auth/orders');
      const data = await res.json();
      if (!data.error) setMemberOrders(data);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    if (!isLoading && (!user || user.role === 'admin')) {
      navigate('/login');
    }
    let timeout;
    if (user) {
      timeout = setTimeout(() => {
        setProfile({
          avatar_url: user.avatar_url || '',
          preferences: user.preferences || { beardLength: 'Short', skinType: 'Normal', preferredScent: 'Woody' }
        });
        fetchSubscriptions();
        fetchRewards();
        fetchOrders();
      }, 0);
    }
    return () => clearTimeout(timeout);
   
  }, [user, isLoading, navigate]);

  const fetchOrderDetails = async (id) => {
    try {
      const res = await fetch(`/api/auth/orders/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSelectedOrder(data);
      setActiveTab('order-details');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const updateSubscription = async (id, status) => {
    try {
      const res = await fetch('/api/auth/subscriptions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      if (!res.ok) throw new Error('Failed to update subscription');
      addToast(`Subscription ${status}`);
      fetchSubscriptions();
    } catch (err) { addToast(err.message, 'error'); }
  };

  const redeemReward = async (rewardId) => {
    try {
      const res = await fetch('/api/auth/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rewardId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      addToast(`Promo Unlocked: ${data.code}`);
      checkAuth(); 
      fetchRewards();
      setActiveTab('rewards');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleLogout = async () => {
    await logout();
    addToast('Logged out successfully');
    navigate('/');
  };

  const handleSaveProfile = async () => {
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (!res.ok) throw new Error('Failed to update profile');
      addToast('Profile updated');
      setIsEditing(false);
      checkAuth();
    } catch (err) { addToast(err.message, 'error'); }
  };

  if (isLoading || !user) return <div className="min-h-screen pt-40 flex justify-center"><div className="animate-pulse w-8 h-8 bg-zinc-200 rounded-full"></div></div>;

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO title="Member Dashboard" />
      <div className="max-w-7xl mx-auto px-6">
        <header className="flex justify-between items-end mb-16 border-b border-zinc-100 pb-8">
          <div>
            <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block">Member Dashboard</span>
            <h1 className="font-serif text-5xl text-zinc-950">The Locker</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-500 hover:text-zinc-950 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-zinc-50 p-8 rounded-sm border border-zinc-100 text-center">
              <div className="w-32 h-32 bg-zinc-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-xl relative group">
                {profile.avatar_url ? <img src={profile.avatar_url} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-zinc-400"><User size={48} strokeWidth={1} /></div>}
              </div>
              <h2 className="font-serif text-2xl mb-2">{user.email.split('@')[0]}</h2>
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#7b9380] font-bold">First XV Member</p>
              
              <div className="mt-8 pt-8 border-t border-zinc-200 text-left space-y-4">
                <div className="flex justify-between items-center"><h3 className="text-[9px] uppercase font-bold text-zinc-400">Stats</h3><Settings size={12} className="text-zinc-300"/></div>
                <div className="flex justify-between items-center"><span className="text-xs text-zinc-500">Clubhouse Caps</span><span className="text-sm font-bold flex items-center gap-1"><Award size={14} className="text-[#7b9380]"/> {user.caps_balance}</span></div>
              </div>
            </div>

            <div className="bg-zinc-950 p-8 rounded-sm text-white">
              <h3 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-4 text-zinc-500">Your Scout Code</h3>
              <div className="bg-white/5 border border-white/10 p-4 rounded-sm mb-4 text-center cursor-pointer hover:bg-white/10 transition-colors" onClick={() => { navigator.clipboard.writeText(user.referral_code); addToast('Code copied'); }}>
                <p className="font-serif text-xl tracking-widest">{user.referral_code}</p>
              </div>
              <p className="text-[9px] text-zinc-500 uppercase leading-relaxed text-center italic">Recruit a teammate. They get 10% off, you get 50 Caps.</p>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex gap-8 mb-12 border-b border-zinc-100">
              <button onClick={() => setActiveTab('orders')} className={`pb-4 text-[10px] uppercase tracking-widest font-bold transition-colors ${activeTab === 'orders' || activeTab === 'order-details' ? 'text-zinc-950 border-b-2 border-zinc-950' : 'text-zinc-400'}`}>Orders</button>
              <button onClick={() => setActiveTab('subscriptions')} className={`pb-4 text-[10px] uppercase tracking-widest font-bold transition-colors ${activeTab === 'subscriptions' ? 'text-zinc-950 border-b-2 border-zinc-950' : 'text-zinc-400'}`}>Standing Orders</button>
              <button onClick={() => setActiveTab('rewards')} className={`pb-4 text-[10px] uppercase tracking-widest font-bold transition-colors ${activeTab === 'rewards' ? 'text-zinc-950 border-b-2 border-zinc-950' : 'text-zinc-400'}`}>Rewards</button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'orders' && (
                <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  {loadingOrders ? <div className="animate-pulse h-32 bg-zinc-100 rounded-sm" /> : memberOrders.length === 0 ? (
                    <div className="bg-zinc-50 border border-zinc-100 rounded-sm p-12 text-center">
                      <Package size={48} className="mx-auto text-zinc-300 mb-6" strokeWidth={1} />
                      <p className="text-zinc-500 font-light mb-6">No recent orders found.</p>
                      <button onClick={() => navigate('/shop')} className="bg-zinc-950 text-white px-10 py-4 uppercase tracking-widest text-[10px] font-bold">Gear Up</button>
                    </div>
                  ) : (
                    memberOrders.map(order => (
                      <div key={order.id} onClick={() => fetchOrderDetails(order.id)} className="bg-zinc-50 border border-zinc-100 p-8 rounded-sm flex justify-between items-center cursor-pointer hover:border-zinc-300 transition-colors group shadow-sm">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">{new Date(order.created_at).toLocaleDateString()}</p>
                          <h3 className="font-serif text-xl group-hover:text-[#7b9380] transition-colors">{order.id}</h3>
                        </div>
                        <div className="text-right">
                          <p className="font-serif text-lg mb-1">£{order.total_amount}</p>
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm ${order.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>{order.status}</span>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

              {activeTab === 'order-details' && selectedOrder && (
                <motion.div key="order-details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                   <button onClick={() => setActiveTab('orders')} className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-2 mb-8 hover:text-zinc-950 transition-colors"><ChevronLeft size={14}/> Back to Orders</button>
                   <div className="flex justify-between items-end border-b pb-8 border-zinc-100">
                     <div>
                       <span className="text-[10px] uppercase font-bold text-zinc-400 mb-1 block">Order Recap</span>
                       <h2 className="font-serif text-4xl">{selectedOrder.id}</h2>
                     </div>
                     <p className="text-[10px] uppercase font-bold text-[#7b9380] border border-[#7b9380] px-3 py-1">{selectedOrder.status}</p>
                   </div>
                   <div className="space-y-4">
                     {selectedOrder.items?.map(item => (
                       <div key={item.id} className="bg-zinc-50 p-6 flex justify-between items-center rounded-sm border border-zinc-100">
                         <div className="flex items-center gap-6">
                           <img src={item.image} className="w-16 h-16 object-contain mix-blend-multiply" />
                           <div><p className="font-bold text-sm">{item.name}</p><p className="text-[10px] text-zinc-400 uppercase font-bold">Qty: {item.quantity}</p></div>
                         </div>
                         <p className="font-serif text-lg">£{item.price_at_purchase * item.quantity}</p>
                       </div>
                     ))}
                   </div>
                   {selectedOrder.tracking_number && (
                     <div className="bg-zinc-950 text-white p-8 rounded-sm">
                       <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">Tracking Information</p>
                       <p className="font-mono text-sm">{selectedOrder.tracking_number}</p>
                     </div>
                   )}
                </motion.div>
              )}

              {activeTab === 'subscriptions' && (
                <motion.div key="subs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  {loadingSubs ? <div className="animate-pulse h-32 bg-zinc-100 rounded-sm" /> : subscriptions.length === 0 ? (
                    <div className="bg-zinc-50 border border-zinc-100 rounded-sm p-12 text-center"><RefreshCw size={48} className="mx-auto text-zinc-300 mb-6" strokeWidth={1}/><p className="text-zinc-500 font-light">No standing orders found.</p></div>
                  ) : subscriptions.map(sub => (
                    <div key={sub.id} className="bg-zinc-50 border border-zinc-100 p-8 rounded-sm flex justify-between items-center shadow-sm">
                      <div className="flex gap-6 items-center"><img src={sub.image} className="w-16 h-16 object-contain mix-blend-multiply" /><div><h3 className="font-serif text-xl mb-1">{sub.name}</h3><p className="text-[10px] uppercase font-bold text-[#7b9380]">Every {sub.frequency_days} Days</p></div></div>
                      <div className="text-right"><p className="text-[9px] uppercase font-bold text-zinc-400 mb-1">Next Order</p><p className="font-serif text-lg">{new Date(sub.next_billing_date).toLocaleDateString()}</p>
                        <div className="flex gap-4 mt-4 justify-end">
                          {sub.status === 'active' ? <button onClick={() => updateSubscription(sub.id, 'paused')} className="text-[9px] font-bold uppercase text-zinc-400 hover:text-zinc-950 transition-colors">Pause</button> : <button onClick={() => updateSubscription(sub.id, 'active')} className="text-[9px] font-bold uppercase text-[#7b9380] hover:text-[#5e7162] transition-colors">Resume</button>}
                          <button onClick={() => updateSubscription(sub.id, 'cancelled')} className="text-[9px] font-bold uppercase text-red-400 hover:text-red-600 transition-colors">Cancel</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'rewards' && (
                <motion.div key="rewards" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-[#4A5D4E] p-10 rounded-sm text-white shadow-xl">
                      <Trophy size={32} className="mb-6 opacity-50" />
                      <h3 className="font-serif text-3xl mb-2">Member Caps</h3>
                      <div className="flex items-end gap-3"><span className="text-5xl font-serif">{user.caps_balance}</span><span className="text-[10px] uppercase font-bold tracking-widest pb-2 opacity-50">Current Balance</span></div>
                    </div>
                    <div className="bg-zinc-50 border border-zinc-100 p-10 rounded-sm">
                      <Users size={32} className="mb-6 text-zinc-300" />
                      <h3 className="font-serif text-3xl mb-2 text-zinc-950">Recruit a Teammate</h3>
                      <p className="text-sm text-zinc-500 mb-8">They get 10% off, you get <span className="text-zinc-950 font-bold">50 Caps</span>.</p>
                      <div className="flex justify-between items-center bg-white border border-zinc-200 p-4 font-mono text-sm tracking-widest">{user.referral_code}<button onClick={() => { navigator.clipboard.writeText(user.referral_code); addToast('Code copied'); }} className="text-[10px] font-bold uppercase text-[#7b9380] hover:text-[#5e7162] transition-colors">Copy</button></div>
                    </div>
                  </div>
                  
                  {redeemedRewards.length > 0 && (
                    <div>
                      <h3 className="font-serif text-2xl mb-8 flex items-center gap-3"><Tag size={20} className="text-[#7b9380]"/> Your Wallet</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {redeemedRewards.map(reward => (
                          <div key={reward.id} className="bg-white border border-zinc-200 p-6 rounded-sm shadow-md flex justify-between items-center hover:border-zinc-950 transition-colors group">
                            <div><p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">One-time Code</p><p className="font-mono font-bold tracking-tighter text-xl">{reward.code}</p></div>
                            <button onClick={() => { navigator.clipboard.writeText(reward.code); addToast('Code copied'); }} className="bg-zinc-950 text-white p-3 rounded-full hover:bg-zinc-800 transition-colors"><ChevronRight size={16}/></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-2xl mb-8">Unlockable Rewards</h3>
                    <div className="space-y-4">
                      {[
                        { id: 'discount-10', caps: 100, reward: '10% Discount Code', status: user.caps_balance >= 100 ? 'ready' : 'locked' },
                        { id: 'discount-20', caps: 250, reward: '20% Discount Code', status: user.caps_balance >= 250 ? 'ready' : 'locked' },
                      ].map((r, i) => (
                        <div key={i} className={`flex justify-between items-center p-6 rounded-sm border ${r.status === 'ready' ? 'border-[#7b9380] bg-[#7b9380]/5' : 'border-zinc-100 bg-zinc-50 opacity-60'}`}>
                          <div className="flex items-center gap-4"><div className={`w-10 h-10 rounded-full flex items-center justify-center ${r.status === 'ready' ? 'bg-[#7b9380] text-white' : 'bg-zinc-200 text-zinc-400'}`}><Award size={18}/></div><div><p className="text-sm font-bold text-zinc-950">{r.reward}</p><p className="text-[9px] uppercase font-bold text-zinc-400">{r.caps} Caps Required</p></div></div>
                          {r.status === 'ready' ? <button onClick={() => redeemReward(r.id)} className="bg-zinc-950 text-white text-[9px] font-bold uppercase px-6 py-2 hover:bg-zinc-800 transition-colors">Redeem</button> : <X size={14} className="text-zinc-300"/>}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
