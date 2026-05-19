import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleCart, getItemCount } = useCartStore();
  const { user } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    let timeout = setTimeout(() => setIsMobileMenuOpen(false), 0);
    return () => clearTimeout(timeout);
  }, [location]);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'The Apothecary', path: '/apothecary' },
    { name: 'Journal', path: '/blog' },
    { name: 'Locker Room', path: '/locker-room' },
    { name: 'Our Ethos', path: '/ethos' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || !isHome ? 'bg-brand-green-deep/95 backdrop-blur-md text-white py-3 shadow-2xl border-b border-brand-gold/10' : 'bg-transparent text-white py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-3 items-center">
        <div className="flex items-center gap-4 justify-start z-10">
          <button 
            className="xl:hidden hover:text-brand-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="hidden xl:flex gap-6 lg:gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`hover:text-brand-gold transition-colors relative group ${location.pathname === link.path ? 'text-brand-gold' : 'text-zinc-300'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </div>
        </div>
        
        <Link to="/" className="text-center justify-self-center z-10 group text-white">
          <h1 className={`font-serif tracking-widest uppercase leading-none transition-all duration-500 group-hover:scale-105 group-hover:text-brand-gold ${isScrolled || !isHome ? 'text-lg md:text-2xl' : 'text-xl md:text-3xl'}`}>Clubhouse</h1>
          <h2 className={`font-serif tracking-[0.3em] uppercase transition-all duration-500 ${isScrolled || !isHome ? 'text-[0.4rem] md:text-[0.5rem] mt-0.5 text-brand-gold/60' : 'text-[0.5rem] md:text-[0.65rem] mt-1 text-brand-gold/40'}`}>Apothecary</h2>
        </Link>

        <div className="flex items-center gap-4 md:gap-6 justify-end z-10">
          <Link to={user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'} className="hover:text-brand-gold transition-colors">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="Avatar" className="w-6 h-6 rounded-full object-cover border border-brand-gold/30 shadow-lg" />
            ) : (
              <User size={22} className="text-white hover:text-brand-gold transition-colors" />
            )}
          </Link>
          <button onClick={toggleCart} className="relative group text-white hover:text-brand-gold transition-colors">
            <ShoppingBag size={22} />
            <AnimatePresence>
              {getItemCount() > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-2 bg-brand-gold text-brand-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg"
                >
                  {getItemCount()}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-green-deep border-t border-brand-gold/10 py-8 px-6 flex flex-col gap-6 xl:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-lg font-serif tracking-widest uppercase text-center hover:text-brand-gold transition-colors ${location.pathname === link.path ? 'text-brand-gold' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
