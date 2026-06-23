import { X, Trash2, Plus, Minus, ShoppingBag, RefreshCw } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useProductsStore } from '../store/useProductsStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, removeItem, updateQuantity, getTotalPrice, addItem } = useCartStore();
  const { products: allProducts } = useProductsStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  const upsellProducts = allProducts
    .filter(p => !items.find(item => item.id === p.id) && !p.isSoldOut)
    .slice(0, 2);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 z-[120] backdrop-blur-sm"
          />
          
          {/* Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white text-zinc-950 z-[130] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex justify-between items-center border-b border-zinc-100">
              <div className="flex flex-col">
                <h2 className="font-serif text-3xl tracking-wide uppercase">Your Kit Bag</h2>
                <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 mt-1">Rugby Essentials</span>
              </div>
              <button 
                onClick={() => setCartOpen(false)} 
                className="hover:rotate-90 transition-transform duration-300 p-2 hover:bg-zinc-50 rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-20 h-20 border border-zinc-200 rounded-full flex items-center justify-center mb-6">
                    <X size={32} strokeWidth={1} />
                  </div>
                  <p className="font-serif text-xl italic mb-2">The bag is empty.</p>
                  <p className="text-xs tracking-widest uppercase mb-8">Visit the shop to gear up.</p>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="border border-zinc-200 px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-zinc-50 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  <div className="space-y-8">
                    {items.map((item) => (
                      <motion.div 
                        key={item.cartId} 
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-6 group"
                      >
                        <div className="w-24 h-24 bg-zinc-100 flex-shrink-0 p-2 rounded-sm overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-grow flex flex-col justify-between py-1">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="font-serif text-lg leading-tight mb-1">{item.name}</h3>
                              <button 
                                onClick={() => removeItem(item.cartId)}
                                className="text-zinc-300 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <p className="text-[10px] tracking-widest uppercase text-zinc-500">{item.type}</p>
                              {item.purchaseType === 'subscription' && (
                                <span className="bg-[#7b9380]/10 text-[#7b9380] text-[8px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 uppercase tracking-widest">
                                  <RefreshCw size={8} /> Every {item.frequency} Days
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-end">
                            <div className="flex items-center border border-zinc-200 rounded-sm">
                              <button 
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                className="p-1 hover:bg-zinc-50"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                className="p-1 hover:bg-zinc-50"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <div className="text-right">
                              {item.purchaseType === 'subscription' && (
                                <span className="block text-[10px] text-zinc-400 line-through">£{item.originalPrice * item.quantity}</span>
                              )}
                              <span className="font-serif text-lg">£{item.price * item.quantity}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Upsell Section */}
                  {upsellProducts.length > 0 && (
                    <div className="pt-8 border-t border-zinc-100">
                      <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold text-zinc-400 mb-6">Members Also Added</h4>
                      <div className="space-y-4">
                        {upsellProducts.map((p) => (
                          <div key={p.id} className="flex gap-4 items-center bg-zinc-50 p-4 rounded-sm border border-zinc-100 group">
                            <img src={p.image} alt={p.name} className="w-12 h-12 object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
                            <div className="flex-grow">
                              <h5 className="font-serif text-sm">{p.name}</h5>
                              <p className="text-[10px] text-zinc-400">£{p.price}</p>
                            </div>
                            <button 
                              onClick={() => addItem(p)}
                              className="bg-zinc-950 text-white p-2 rounded-full hover:bg-zinc-800 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-8 border-t border-zinc-100 bg-zinc-50">
              <div className="flex justify-between items-center mb-8">
                <span className="uppercase tracking-[0.2em] text-xs font-semibold text-zinc-500">Subtotal</span>
                <span className="font-serif text-2xl">£{getTotalPrice()}</span>
              </div>
              <button 
                disabled={items.length === 0}
                onClick={handleCheckout}
                className="w-full bg-zinc-950 text-white py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-zinc-200 flex items-center justify-center gap-3"
              >
                <ShoppingBag size={18} /> Proceed To Checkout
              </button>
              <p className="text-center text-[10px] text-zinc-500 mt-4 tracking-widest uppercase font-bold">
                {getTotalPrice() >= 30 
                  ? "✓ You've Unlocked Free UK Shipping" 
                  : `Spend £${(30 - getTotalPrice()).toFixed(0)} more for Free Shipping`}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
