import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <SEO title="Page Not Found" />
      <div className="text-center max-w-xl">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block"
        >
          Error 404
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
        >
          Offside.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-zinc-500 font-light leading-relaxed text-lg mb-10"
        >
          The page you're looking for doesn't exist. It might have been moved or tackled into touch.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link to="/" className="inline-block bg-zinc-950 text-white px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-zinc-800 transition-colors">
            Return to Clubhouse
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
