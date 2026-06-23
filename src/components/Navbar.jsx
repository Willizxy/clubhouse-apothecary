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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [location]);

  const leftLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'The Apothecary', path: '/apothecary' },
    { name: 'Journal', path: '/blog' },
  ];

  const rightLinks = [
    { name: 'Locker Room', path: '/locker-room' },
    { name: 'Our Ethos', path: '/ethos' },
    { name: 'Wholesale', path: '/wholesale' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || !isHome ? 'bg-brand-green-deep/95 backdrop-blur-md text-white py-3 shadow-2xl border-b border-brand-gold/10' : 'bg-transparent text-white py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-3 items-center">
        
        {/* Left Wing: Product & Content */}
        <div className="flex items-center gap-4 justify-start">
          <button 
            className="lg:hidden hover:text-brand-gold transition-colors p-2 -ml-2 z-20"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="hidden lg:flex gap-4 xl:gap-8 text-[9px] xl:text-[10px] font-bold tracking-[0.2em] uppercase">
            {leftLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`hover:text-brand-gold transition-colors relative group whitespace-nowrap ${location.pathname === link.path ? 'text-brand-gold' : 'text-zinc-300'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Center: Branding (The Anchor) */}
        <Link to="/" className="text-center justify-self-center z-10 group text-white">
          <h1 className={`font-serif tracking-widest uppercase leading-none transition-all duration-500 group-hover:scale-105 group-hover:text-brand-gold ${isScrolled || !isHome ? 'text-lg md:text-2xl' : 'text-xl md:text-3xl'}`}>Clubhouse</h1>
          <h2 className={`font-serif tracking-[0.3em] uppercase transition-all duration-500 ${isScrolled || !isHome ? 'text-[0.4rem] md:text-[0.5rem] mt-0.5 text-brand-gold/60' : 'text-[0.5rem] md:text-[0.65rem] mt-1 text-brand-gold/40'}`}>Apothecary</h2>
        </Link>

        {/* Right Wing: Community & Icons */}
        <div className="flex items-center gap-3 md:gap-6 justify-end">
          <div className="hidden lg:flex gap-4 xl:gap-8 text-[9px] xl:text-[10px] font-bold tracking-[0.2em] uppercase mr-4">
            {rightLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`hover:text-brand-gold transition-colors relative group whitespace-nowrap ${location.pathname === link.path ? 'text-brand-gold' : 'text-zinc-300'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link to={user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'} className="hover:text-brand-gold transition-colors p-2">
              {user?.avatar_url ? (
                <img src={user.avatar_url} alt="Avatar" className="w-6 h-6 rounded-full object-cover border border-brand-gold/30 shadow-lg" />
              ) : (
                <User size={20} className="text-white hover:text-brand-gold transition-colors" />
              )}
            </Link>
            <button onClick={toggleCart} className="relative group text-white hover:text-brand-gold transition-colors p-2" aria-label="Open Cart">
              <ShoppingBag size={20} />
              <AnimatePresence>
                {getItemCount() > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 bg-brand-gold text-brand-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg"
                  >
                    {getItemCount()}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm z-[40]"
            />
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-brand-green-deep border-t border-brand-gold/10 py-12 px-6 flex flex-col gap-8 lg:hidden shadow-2xl z-[50]"
            >
              {[...leftLinks, ...rightLinks].map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className={`text-xl font-serif tracking-[0.2em] uppercase text-center hover:text-brand-gold transition-colors ${location.pathname === link.path ? 'text-brand-gold' : 'text-white'}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-brand-gold/10 w-24 mx-auto my-4"></div>
              <Link 
                to={user ? '/account' : '/login'}
                className="text-brand-gold text-center text-xs tracking-widest uppercase font-bold"
              >
                {user ? 'View Your Locker' : 'Sign In / Register'}
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
