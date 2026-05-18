import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import ToastContainer from './ToastContainer';
import { motion, AnimatePresence } from 'framer-motion';
import { useProductsStore } from '../store/useProductsStore';
import { useAuthStore } from '../store/useAuthStore';
import { usePostsStore } from '../store/usePostsStore';

export default function Layout() {
  const { pathname } = useLocation();
  const { fetchProducts } = useProductsStore();
  const { checkAuth } = useAuthStore();
  const { fetchPosts } = usePostsStore();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Fetch data globally on mount
  useEffect(() => {
    fetchProducts();
    checkAuth();
    fetchPosts();
  }, [fetchProducts, checkAuth, fetchPosts]);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-zinc-900 selection:text-white flex flex-col">
      <Navbar />
      <CartDrawer />
      <ToastContainer />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
