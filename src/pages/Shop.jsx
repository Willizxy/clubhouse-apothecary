import { useState, useEffect, useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { useProductsStore } from '../store/useProductsStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, X, Eye, ShoppingCart, Star, Plus, Minus, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import Skeleton from '../components/Skeleton';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[900px] md:h-[600px] bg-white z-[110] shadow-2xl rounded-sm overflow-hidden flex flex-col md:flex-row"
          >
            <button 
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="w-full md:w-1/2 bg-zinc-100 flex items-center justify-center p-12">
              <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#7b9380] font-bold mb-4 block">{product.type}</span>
              <h2 className="font-serif text-4xl text-zinc-950 mb-4">{product.name}</h2>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-[#7b9380]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-zinc-400">{product.reviews?.length || 0} Reviews</span>
              </div>
              <p className="text-zinc-500 font-light leading-relaxed mb-8">{product.desc}</p>
              
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif text-2xl">£{product.price}</span>
                <div className="flex items-center border border-zinc-200 rounded-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="p-2 hover:bg-zinc-50"><Minus size={14} /></button>
                  <span className="w-10 text-center font-bold" aria-live="polite">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="p-2 hover:bg-zinc-50"><Plus size={14} /></button>
                </div>
              </div>

              <button 
                onClick={() => {
                  for(let i=0; i<quantity; i++) addItem(product);
                  addToast(`${product.name} added to kit bag`);
                  onClose();
                }}
                disabled={product.isSoldOut}
                className="w-full bg-zinc-950 text-white py-4 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 mb-6"
              >
                {product.isSoldOut ? 'Out of Stock' : 'Add to Kit Bag'}
              </button>

              <Link 
                to={`/shop/${product.slug}`}
                onClick={onClose}
                className="flex items-center justify-center gap-2 text-[10px] tracking-widest uppercase font-bold text-zinc-400 hover:text-zinc-950 transition-colors"
              >
                View Full Details <ChevronRight size={14} />
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const ProductCard = ({ product, onQuickView }) => {
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group"
    >
      <div className="relative w-full aspect-[4/5] bg-zinc-100 flex items-center justify-center overflow-hidden mb-8 rounded-sm p-8">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-[#7b9380] text-white text-[8px] tracking-[0.2em] uppercase font-bold px-2 py-1 rounded-sm">New</span>
          )}
          {product.isLimited && (
            <span className="bg-zinc-950 text-white text-[8px] tracking-[0.2em] uppercase font-bold px-2 py-1 rounded-sm">Limited</span>
          )}
          {product.isSoldOut && (
            <span className="bg-zinc-400 text-white text-[8px] tracking-[0.2em] uppercase font-bold px-2 py-1 rounded-sm">Sold Out</span>
          )}
        </div>

        <Link to={`/shop/${product.slug}`} className="block w-full h-full" aria-label={`View ${product.name} details`}>
          <img 
            src={product.image} 
            alt={product.name} 
            loading="lazy"
            className={`w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-110 ${product.isSoldOut ? 'opacity-40 grayscale' : ''}`}
          />
        </Link>
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
          <button 
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex-1 bg-white text-zinc-950 py-3 text-[9px] tracking-widest uppercase font-bold shadow-xl hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
          >
            <Eye size={14} /> Quick View
          </button>
          {!product.isSoldOut && (
            <button 
              onClick={() => {
                addItem(product);
                addToast(`${product.name} added to kit bag`);
              }}
              aria-label={`Add ${product.name} to kit bag`}
              className="w-12 bg-zinc-950 text-white flex items-center justify-center shadow-xl hover:bg-zinc-800 transition-colors"
            >
              <ShoppingCart size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="text-center px-4">
        <Link to={`/shop/${product.slug}`}>
          <h3 className="font-serif text-3xl text-zinc-950 mb-3 hover:text-zinc-600 transition-colors">{product.name}</h3>
        </Link>
        <p className="text-[10px] font-bold text-zinc-400 tracking-[0.3em] uppercase mb-4">{product.notes}</p>
        <p className="text-zinc-500 font-light text-sm mb-8 h-12 leading-relaxed">{product.desc}</p>
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-zinc-100">
          <span className="text-xl font-serif text-zinc-950">£{product.price}</span>
          <Link 
            to={`/shop/${product.slug}`}
            className="text-[10px] tracking-[0.2em] uppercase font-bold border-b-2 border-zinc-950 pb-1 text-zinc-950 hover:text-zinc-500 hover:border-zinc-500 transition-all duration-300"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const ProductSkeleton = () => (
  <div className="space-y-8">
    <Skeleton className="w-full aspect-[4/5]" />
    <div className="space-y-4 flex flex-col items-center">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-12 w-full" />
    </div>
  </div>
);

export default function Shop() {
  const { products: allProducts, isLoading: isProductsLoading } = useProductsStore();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [activeFilter, setActiveFilter] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (!isProductsLoading) {
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isProductsLoading]);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.notes.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeFilter !== 'all') {
      result = result.filter(p => p.type.toLowerCase().includes(activeFilter.toLowerCase()));
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [allProducts, searchQuery, activeFilter, sortBy]);

  const categories = ['all', 'Oil', 'Butter', 'Set'];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO 
        title="Shop the Collections" 
        description="Explore the Front Row collection of beard oils and butters. Premium grooming for the modern rugby gentleman."
      />
      
      <QuickViewModal 
        product={quickViewProduct} 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        
        <header className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block"
          >
            Apothecary Collections
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
          >
            The Starting Front Row
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Explore our curated selection of premium beard oils and butters, designed for post-match recovery and clubhouse presentation.
          </motion.p>
        </header>

        <div className="mb-16 border-t border-b border-zinc-100 py-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Search the kit bag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 border-none pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-zinc-200 outline-none transition-all rounded-sm"
              aria-label="Search products"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Sort:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="text-[10px] uppercase tracking-widest font-bold text-zinc-950 bg-transparent outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low-High</option>
                <option value="price-high">Price: High-Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            <div className="h-4 w-px bg-zinc-200 hidden md:block"></div>

            <nav className="flex items-center gap-4" aria-label="Product categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={activeFilter === cat}
                  className={`text-[10px] uppercase tracking-widest font-bold transition-colors ${activeFilter === cat ? 'text-zinc-950 border-b-2 border-zinc-950' : 'text-zinc-400 hover:text-zinc-600'}`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 lg:gap-20">
            {[...Array(6)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-zinc-400 mb-4">No gear matches your search.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
              className="text-[10px] uppercase tracking-widest font-bold border-b border-zinc-950 pb-1"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 lg:gap-20">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
