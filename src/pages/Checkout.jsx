import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import SEO from '../components/SEO';
import { ShieldCheck, Lock, ArrowLeft, CreditCard, Tag, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Checkout() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '',
  });

  // Discount & Referral State
  const [promoCode, setPromoCode] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h1 className="font-serif text-3xl mb-8">Your bag is empty.</h1>
        <Link to="/shop" className="text-sm tracking-widest uppercase border-b border-zinc-950 pb-1">Return to Shop</Link>
      </div>
    );
  }

  const applyPromo = async () => {
    if (!promoCode) return;
    setIsApplyingPromo(true);
    try {
      const res = await fetch('/api/discounts/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode, cartTotal: getTotalPrice() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setActiveDiscount(data.discount);
      addToast('Promo code applied');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const calculateDiscountedTotal = () => {
    const subtotal = getTotalPrice();
    if (!activeDiscount) return subtotal;
    
    if (activeDiscount.type === 'percent') {
      return subtotal * (1 - activeDiscount.value / 100);
    } else {
      return Math.max(0, subtotal - activeDiscount.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: formData,
          items: items,
          total: calculateDiscountedTotal(),
          discountCode: activeDiscount?.code || null,
          referralCode: referralCode || null
        }),
      });

      const result = await response.json();
      if (result.success) {
        addToast('Order placed successfully!');
        clearCart();
        navigate(`/order-success?id=${result.orderId}`);
      } else {
        throw new Error(result.error || 'Failed to place order');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO title="Checkout" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Checkout Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/shop" className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase font-bold text-zinc-400 hover:text-zinc-950 transition-colors mb-12 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Shop
          </Link>
          <h1 className="font-serif text-4xl mb-12">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-12">
            <section>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400 mb-8 border-b border-zinc-100 pb-4">1. Shipping Details</h2>
              <div className="space-y-6">
                <input type="text" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300" />
                <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300" />
                <input type="text" name="address" placeholder="Shipping Address" required value={formData.address} onChange={handleChange} className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300" />
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" name="city" placeholder="City" required value={formData.city} onChange={handleChange} className="bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300" />
                  <input type="text" name="zip" placeholder="Postcode" required value={formData.zip} onChange={handleChange} className="bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400 mb-8 border-b border-zinc-100 pb-4">2. (Mock) Payment</h2>
              <div className="bg-zinc-50 p-8 rounded-sm border border-zinc-100 border-dashed text-center">
                <CreditCard size={32} className="mx-auto mb-4 text-zinc-300" strokeWidth={1} />
                <p className="text-sm text-zinc-500 font-light mb-2">This is a simulated checkout.</p>
                <p className="text-[10px] tracking-widest uppercase font-bold text-zinc-400">No payment will be processed</p>
              </div>
            </section>

            <button disabled={isSubmitting} className="w-full bg-zinc-950 text-white py-6 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-3">
              <Lock size={16} /> {isSubmitting ? 'Processing...' : 'Securely Place Order'}
            </button>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-zinc-50 p-12 rounded-sm h-fit lg:sticky lg:top-32">
          <h2 className="font-serif text-3xl mb-8">Summary</h2>
          <div className="space-y-6 mb-12">
            {items.map((item) => (
              <div key={item.cartId} className="flex justify-between items-center text-sm">
                <div className="flex gap-4 items-center">
                  <span className="w-6 h-6 bg-zinc-950 text-white text-[10px] flex items-center justify-center rounded-full font-bold">{item.quantity}</span>
                  <span className="text-zinc-600">{item.name}</span>
                </div>
                <span className="font-serif">£{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Promo & Referral Section */}
          <div className="space-y-4 mb-8">
            <div className="flex gap-4">
              <div className="relative flex-grow">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={14} />
                <input 
                  type="text" 
                  placeholder="PROMO CODE" 
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value.toUpperCase())}
                  disabled={activeDiscount}
                  className="w-full bg-white border border-zinc-200 pl-10 pr-4 py-3 text-[10px] font-bold tracking-widest focus:outline-none focus:border-zinc-950 disabled:opacity-50" 
                />
              </div>
              <button 
                onClick={activeDiscount ? () => { setActiveDiscount(null); setPromoCode(''); } : applyPromo}
                disabled={isApplyingPromo}
                className="bg-zinc-950 text-white px-6 text-[9px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
              >
                {isApplyingPromo ? '...' : (activeDiscount ? 'Remove' : 'Apply')}
              </button>
            </div>

            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={14} />
              <input 
                type="text" 
                placeholder="TEAMMATE REFERRAL CODE" 
                value={referralCode}
                onChange={e => setReferralCode(e.target.value.toUpperCase())}
                className="w-full bg-white border border-zinc-200 pl-10 pr-4 py-3 text-[10px] font-bold tracking-widest focus:outline-none focus:border-zinc-950" 
              />
            </div>

            <AnimatePresence>
              {activeDiscount && (
                <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-[#7b9380] text-[9px] font-bold tracking-widest uppercase mt-4 flex items-center gap-2">
                  <Tag size={10}/> Promo {activeDiscount.code} Applied: {activeDiscount.type === 'percent' ? `${activeDiscount.value}% off` : `£${activeDiscount.value} off`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-zinc-200 pt-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400 uppercase tracking-widest font-bold text-[10px]">Subtotal</span>
              <span className="font-serif">£{getTotalPrice()}</span>
            </div>
            {activeDiscount && (
              <div className="flex justify-between text-sm text-[#7b9380]">
                <span className="uppercase tracking-widest font-bold text-[10px]">Discount ({activeDiscount.code})</span>
                <span className="font-serif">- £{(getTotalPrice() - calculateDiscountedTotal()).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400 uppercase tracking-widest font-bold text-[10px]">Shipping</span>
              <span className="text-[#7b9380] uppercase tracking-widest font-bold text-[10px]">Complimentary</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-zinc-100">
              <span className="font-serif text-2xl">Total</span>
              <span className="font-serif text-3xl text-zinc-950">£{calculateDiscountedTotal().toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-4 p-6 bg-white rounded-sm border border-zinc-100">
            <ShieldCheck size={32} className="text-[#7b9380]" strokeWidth={1} />
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-950">Secure Transaction</p>
              <p className="text-[9px] text-zinc-400 uppercase tracking-widest leading-relaxed">Member data protected with apothecary-grade security</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
