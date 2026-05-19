import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { useProductsStore } from '../store/useProductsStore';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { Plus, Minus, ShieldCheck, Droplet, Award, ChevronDown, Star, X, Check, ChevronLeft, ChevronRight, RefreshCw, Calendar } from 'lucide-react';

const ReviewModal = ({ isOpen, onClose, product }) => {
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState('idle');
  const { addToast } = useToastStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.target);
    
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          author: formData.get('author') || 'Member',
          rating,
          comment: formData.get('comment')
        })
      });
      
      if (!res.ok) throw new Error('Failed to submit review');
      
      setStatus('success');
      addToast('Review submitted successfully');
    } catch (err) {
      setStatus('idle');
      addToast(err.message, 'error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-black/60 z-[140] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Write a review for ${product.name}`}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[500px] bg-white z-[150] shadow-2xl rounded-sm p-8 md:p-12 border border-brand-gold/10"
          >
            <button onClick={onClose} aria-label="Close modal" className="absolute top-4 right-4 p-2 hover:bg-zinc-100 rounded-full"><X size={20} /></button>
            
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-brand-green-deep text-brand-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} />
                </div>
                <h3 className="font-serif text-3xl mb-4 text-brand-black">Review Submitted</h3>
                <p className="text-zinc-500 font-light mb-8">Your feedback has been sent to the locker room for moderation. Cheers!</p>
                <button onClick={onClose} className="bg-brand-black text-brand-gold px-8 py-3 uppercase tracking-widest text-[10px] font-bold shadow-lg">Close</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center mb-8">
                  <span className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-2 block">Share Your Thoughts</span>
                  <h3 className="font-serif text-3xl text-brand-black">{product.name}</h3>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-4 text-center">Your Rating</label>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className={`transition-colors ${star <= rating ? 'text-brand-gold' : 'text-zinc-200'}`}
                      >
                        <Star size={32} fill={star <= rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Your Name</label>
                  <input type="text" name="author" required placeholder="John D." className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-brand-gold transition-colors" />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Your Feedback</label>
                  <textarea rows="4" name="comment" required placeholder="What did you like? How did it feel after the match?" className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"></textarea>
                </div>

                <button 
                  disabled={status === 'submitting'}
                  className="w-full bg-brand-black text-brand-gold py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 shadow-xl border border-brand-gold/20"
                >
                  {status === 'submitting' ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function ProductDetail() {
  const { slug } = useParams();
  const { products: allProducts, isLoading } = useProductsStore();
  const product = allProducts.find(p => p.slug === slug);
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Subscription State
  const [purchaseType, setPurchaseType] = useState('once');
  const [frequency, setFrequency] = useState(30);

  if (isLoading) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex items-center justify-center">
        <div className="animate-pulse bg-zinc-200 w-12 h-12 rounded-full"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h1 className="font-serif text-3xl mb-8">Product Not Found</h1>
        <Link to="/shop" className="text-sm tracking-widest uppercase border-b border-brand-black pb-1 hover:text-brand-gold transition-colors">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, purchaseType, frequency);
    }
    addToast(`${product.name} added to kit bag`);
  };

  const tabs = [
    { id: 'details', label: 'Details', content: product.details },
    { id: 'ingredients', label: 'Ingredients', content: product.ingredients },
    { id: 'usage', label: 'How to Use', content: product.usage }
  ];

  const relatedProducts = allProducts
    .filter(p => p.type === product.type && p.id !== product.id)
    .slice(0, 3);

  const images = product.images?.length > 0 ? product.images : [product.image];
  const subscriptionPrice = Math.round(product.price * 0.85);

  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title={product.name} 
        description={product.desc}
        ogImage={product.image}
      />
      
      <ReviewModal 
        isOpen={isReviewModalOpen} 
        onClose={() => setIsReviewModalOpen(false)} 
        product={product}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-32">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-100 rounded-sm aspect-[4/5] flex items-center justify-center p-12 overflow-hidden relative group border border-zinc-50 shadow-sm"
            >
              {/* Badges */}
              <div className="absolute top-8 left-8 z-10 flex flex-col gap-2">
                {product.isNew && <span className="bg-brand-gold text-brand-black text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-sm shadow-xl">New Arrival</span>}
                {product.isLimited && <span className="bg-brand-green-deep text-brand-gold text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-sm shadow-xl border border-brand-gold/20">Limited Batch</span>}
                {product.isSoldOut && <span className="bg-zinc-400 text-white text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-sm shadow-xl">Temporarily OOS</span>}
              </div>

              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIndex}
                  src={images[activeImageIndex]} 
                  alt={product.name} 
                  loading="eager"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className={`w-full h-full object-contain mix-blend-multiply ${product.isSoldOut ? 'opacity-40 grayscale' : ''}`}
                />
              </AnimatePresence>

              {images.length > 1 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setActiveImageIndex((activeImageIndex - 1 + images.length) % images.length)} className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white text-brand-black hover:text-brand-gold transition-colors"><ChevronLeft size={20}/></button>
                  <button onClick={() => setActiveImageIndex((activeImageIndex + 1) % images.length)} className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white text-brand-black hover:text-brand-gold transition-colors"><ChevronRight size={20}/></button>
                </div>
              )}
            </motion.div>

            {images.length > 1 && (
              <div className="flex gap-4 justify-center">
                {images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 bg-zinc-50 rounded-sm p-2 border-2 transition-all ${activeImageIndex === idx ? 'border-brand-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-contain mix-blend-multiply" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-8">
              <span className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">{product.type}</span>
              <h1 className="font-serif text-5xl md:text-6xl text-brand-black mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-brand-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < 5 ? "currentColor" : "none"} />
                  ))}
                </div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-zinc-400">{product.reviews?.length || 0} Reviews</span>
              </div>
              <p className="text-brand-gold/60 tracking-[0.2em] uppercase text-xs font-bold mb-4">{product.notes}</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 italic mb-6">{product.stock_quantity} units available</p>
            </div>

            <p className="text-zinc-600 font-light leading-relaxed mb-10 text-lg">
              {product.desc}
            </p>

            {/* Purchase Options */}
            <div className="space-y-4 mb-10">
              <button 
                onClick={() => setPurchaseType('once')}
                className={`w-full p-6 border rounded-sm flex justify-between items-center transition-all ${purchaseType === 'once' ? 'border-brand-black bg-zinc-50 shadow-md' : 'border-zinc-200 opacity-60 hover:opacity-100'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${purchaseType === 'once' ? 'border-brand-black' : 'border-zinc-300'}`}>
                    {purchaseType === 'once' && <div className="w-2 h-2 bg-brand-black rounded-full" />}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">One-time Purchase</span>
                </div>
                <span className="font-serif text-lg text-brand-black">£{product.price}</span>
              </button>

              <div 
                className={`w-full p-6 border rounded-sm transition-all ${purchaseType === 'subscription' ? 'border-brand-gold bg-brand-gold/5 shadow-md' : 'border-zinc-200 opacity-60 hover:opacity-100'}`}
              >
                <button 
                  onClick={() => setPurchaseType('subscription')}
                  className="w-full flex justify-between items-center mb-4"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${purchaseType === 'subscription' ? 'border-brand-gold' : 'border-zinc-300'}`}>
                      {purchaseType === 'subscription' && <div className="w-2 h-2 bg-brand-gold rounded-full" />}
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] uppercase tracking-widest font-bold block text-brand-black">Standing Order (Subscribe & Save)</span>
                      <span className="text-[8px] uppercase tracking-widest font-bold text-brand-gold">Save 15% on every order</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-zinc-400 line-through">£{product.price}</span>
                    <span className="font-serif text-lg text-brand-gold font-bold">£{subscriptionPrice}</span>
                  </div>
                </button>

                {purchaseType === 'subscription' && (
                  <div className="pt-4 border-t border-brand-gold/20 flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-zinc-500 flex items-center gap-2">
                      <Calendar size={12} className="text-brand-gold"/> Delivery Frequency
                    </span>
                    <select 
                      value={frequency} 
                      onChange={e => setFrequency(parseInt(e.target.value))}
                      className="bg-white border border-brand-gold/30 text-[10px] font-bold uppercase p-2 focus:outline-none focus:border-brand-gold"
                    >
                      <option value={30}>Every 30 Days</option>
                      <option value={60}>Every 60 Days</option>
                      <option value={90}>Every 90 Days</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex items-center border border-zinc-200 rounded-sm h-14 bg-zinc-50">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="px-4 h-full hover:text-brand-gold transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold text-brand-black" aria-live="polite">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                  aria-label="Increase quantity"
                  className="px-4 h-full hover:text-brand-gold transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                disabled={product.isSoldOut || product.stock_quantity < 1}
                className="flex-grow bg-brand-green-deep text-brand-gold h-14 uppercase tracking-[0.3em] text-xs font-bold hover:bg-brand-black transition-all duration-500 shadow-2xl shadow-brand-gold/10 disabled:opacity-50 flex items-center justify-center gap-3 border border-brand-gold/20"
              >
                {purchaseType === 'subscription' && <RefreshCw size={14} className="animate-spin-slow" />}
                {product.isSoldOut ? 'Out of Stock' : (purchaseType === 'subscription' ? 'Start Standing Order' : 'Add to Kit Bag')}
              </button>
            </div>

            {/* Accordion Style Tabs */}
            <div className="border-t border-zinc-100">
              {tabs.map((tab) => (
                <div key={tab.id} className="border-b border-zinc-100">
                  <button 
                    onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
                    className="w-full py-6 flex justify-between items-center group"
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-brand-black group-hover:text-brand-gold transition-colors">{tab.label}</span>
                    <ChevronDown size={16} className={`transition-transform duration-300 ${activeTab === tab.id ? 'rotate-180 text-brand-gold' : 'text-zinc-300'}`} />
                  </button>
                  <AnimatePresence>
                    {activeTab === tab.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 text-sm text-zinc-500 font-light leading-relaxed">
                          {tab.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4">
              <div className="text-center">
                <ShieldCheck size={24} strokeWidth={1} className="mx-auto mb-2 text-brand-gold" />
                <span className="text-[8px] tracking-widest uppercase font-bold text-zinc-400">Pure Oils</span>
              </div>
              <div className="text-center">
                <div className="h-6 flex items-center justify-center mb-2 text-brand-gold">
                  <Droplet size={24} strokeWidth={1} />
                </div>
                <span className="text-[8px] tracking-widest uppercase font-bold text-zinc-400">Cruelty Free</span>
              </div>
              <div className="text-center">
                <Award size={24} strokeWidth={1} className="mx-auto mb-2 text-brand-gold" />
                <span className="text-[8px] tracking-widest uppercase font-bold text-zinc-400">UK Made</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <section className="border-t border-zinc-100 pt-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <div>
              <h2 className="font-serif text-4xl text-brand-black mb-2">Locker Room Talk</h2>
              <p className="text-zinc-500 text-sm tracking-widest uppercase">Member Reviews & Feedback</p>
            </div>
            <button 
              onClick={() => setIsReviewModalOpen(true)}
              className="border border-brand-black px-8 py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-brand-black hover:text-brand-gold transition-all duration-500"
            >
              Write A Review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {product.reviews?.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-zinc-50 p-10 rounded-sm border border-zinc-100 shadow-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex text-brand-gold mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="font-serif text-xl text-brand-black">{review.author}</span>
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-zinc-400">{review.date}</span>
                </div>
                <p className="text-zinc-600 font-light leading-relaxed italic">"{review.comment}"</p>
              </motion.div>
            ))}
            {(!product.reviews || product.reviews.length === 0) && (
              <p className="text-zinc-400 italic p-10 border border-dashed border-zinc-200 rounded-sm text-center w-full">No reviews yet. Be the first to share your post-match ritual.</p>
            )}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-zinc-100 pt-24 mt-24">
            <div className="flex items-center gap-8 mb-16">
              <h2 className="font-serif text-4xl text-brand-black whitespace-nowrap">Complete the Kit</h2>
              <div className="h-px bg-zinc-100 w-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {relatedProducts.map((p) => (
                <Link key={p.id} to={`/shop/${p.slug}`} className="group text-center">
                  <div className="aspect-[4/5] bg-zinc-50 rounded-sm p-8 mb-6 overflow-hidden border border-transparent group-hover:border-brand-gold/20 group-hover:shadow-xl transition-all duration-500">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      loading="lazy"
                      className={`w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ${p.isSoldOut ? 'opacity-40 grayscale' : ''}`} 
                    />
                  </div>
                  <h3 className="font-serif text-2xl mb-2 text-brand-black group-hover:text-brand-gold transition-colors">{p.name}</h3>
                  <p className="text-[10px] tracking-widest uppercase font-bold text-brand-gold">£{p.price}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
