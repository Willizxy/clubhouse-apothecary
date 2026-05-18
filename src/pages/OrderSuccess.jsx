import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { CheckCircle, Package, Share2 } from 'lucide-react';

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO title="Order Confirmed" />
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <div className="w-24 h-24 bg-[#7b9380] text-white rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block">Order Successful</span>
          <h1 className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6">See You in the Clubhouse.</h1>
          <p className="text-zinc-500 font-light text-lg max-w-lg mx-auto">
            Your premium recovery essentials are being prepared. A confirmation has been sent to your email.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-50 p-12 rounded-sm border border-zinc-100 mb-12"
        >
          <div className="grid grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">Order ID</p>
              <p className="font-serif text-xl text-zinc-950">{orderId || 'CH-XXXXX'}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">Estimated Delivery</p>
              <p className="font-serif text-xl text-zinc-950">2-4 Business Days</p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/shop" className="bg-zinc-950 text-white px-10 py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3">
            <Package size={16} /> Continue Shopping
          </Link>
          <button className="border border-zinc-200 px-10 py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-zinc-50 transition-colors flex items-center justify-center gap-3">
            <Share2 size={16} /> Share the Ritual
          </button>
        </div>

        <div className="mt-24 pt-12 border-t border-zinc-100">
          <p className="text-zinc-400 text-[10px] tracking-widest uppercase mb-8">Join the Locker Room Talk</p>
          <div className="flex justify-center gap-12">
            <a href="#" className="text-zinc-600 hover:text-zinc-950 transition-colors uppercase tracking-widest text-[9px] font-bold">Instagram</a>
            <a href="#" className="text-zinc-600 hover:text-zinc-950 transition-colors uppercase tracking-widest text-[9px] font-bold">Twitter</a>
            <a href="#" className="text-zinc-600 hover:text-zinc-950 transition-colors uppercase tracking-widest text-[9px] font-bold">Strava</a>
          </div>
        </div>
      </div>
    </div>
  );
}
