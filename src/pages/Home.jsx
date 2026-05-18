import { ArrowRight, ShieldCheck, Droplet, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-[#1e2721] z-0"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-0"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="block text-[#7b9380] text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-semibold"
          >
            Leave it all on the pitch
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6"
          >
            Take Care Of <br/>The Rest.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-zinc-400 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premium grooming essentials for the modern rugby gentleman. Crafted in the UK for the post-match recovery.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/shop" className="inline-flex items-center gap-3 bg-white text-zinc-950 px-8 py-4 rounded-sm hover:bg-zinc-200 transition-colors uppercase tracking-widest text-sm font-semibold group">
              Shop The Front Row <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Ethos Section */}
      <section className="py-24 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 justify-between">
          {[
            { icon: ShieldCheck, title: "Premium Oils", desc: "Built with high-quality carrier oils like Jojoba and Grapeseed. Formulated to deeply condition without leaving a greasy residue." },
            { icon: Droplet, title: "Apothecary Quality", desc: "100% pure essential oils. No synthetic fragrances. Packaged in UV-protective frosted glass." },
            { icon: Award, title: "Made in England", desc: "Hand-poured in small batches. Designed specifically for the rigorous lifestyle of the rugby player." }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center flex-1 flex flex-col items-center"
            >
              <item.icon size={48} strokeWidth={1} className="text-zinc-800 mb-6" />
              <h3 className="font-serif text-2xl mb-4 text-zinc-950">{item.title}</h3>
              <p className="text-zinc-500 font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quote/Image Section */}
      <section className="py-24 bg-zinc-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-[#7b9380] text-sm tracking-[0.3em] uppercase mb-4 font-semibold">The Third Half</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              Tradition off the pitch.<br/>Performance on it.
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-10 text-lg">
              Rugby is a game of intense physicality followed by absolute respect. The transition from the mud of the ruck to having a pint in the clubhouse is a sacred tradition. 
              <br/><br/>
              Clubhouse Apothecary was built for that exact moment. Grooming essentials that work as hard as you do, ensuring you always clean up nicely.
            </p>
            <Link to="/ethos" className="inline-block border border-white px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-zinc-950 transition-colors">
              Read Our Story
            </Link>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-sm overflow-hidden bg-zinc-900 group"
          >
            <img 
              src="/api/media/assets/room.png" 
              alt="Vintage Rugby Locker Room" 
              loading="lazy"
              className="w-full h-auto object-contain transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#4A5D4E] opacity-20 mix-blend-multiply group-hover:opacity-10 transition-opacity duration-1000"></div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
