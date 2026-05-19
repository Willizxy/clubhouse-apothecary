import { ArrowRight, ShieldCheck, Droplet, Award, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-green-deep">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-green-deep to-brand-green-pitch z-0 opacity-80"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-0"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-block mb-6"
          >
            <div className="flex items-center gap-4 text-brand-gold">
              <div className="h-px w-8 bg-brand-gold"></div>
              <span className="text-[10px] tracking-[0.5em] uppercase font-bold">Apothecary Grade</span>
              <div className="h-px w-8 bg-brand-gold"></div>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl text-white leading-tight mb-6"
          >
            Take Care Of <br/>
            <span className="text-gold-gradient italic">The Rest.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-zinc-300 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premium grooming essentials for the modern rugby gentleman. Crafted in the UK for the uncompromising recovery of the Third Half.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/shop" className="inline-flex items-center gap-3 bg-brand-gold text-brand-black px-10 py-5 rounded-sm hover:bg-brand-gold-light transition-all duration-500 uppercase tracking-widest text-xs font-bold group shadow-2xl shadow-brand-gold/20">
              Shop The Front Row <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-brand-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Feature Section with "Grass" vibe */}
      <section className="py-32 bg-zinc-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-green-pitch/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <span className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">Proven on the Pitch</span>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-black">Built for Physicality</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-12">
            {[
              { icon: ShieldCheck, title: "Premium Protection", desc: "Built with high-quality carrier oils like Jojoba and Grapeseed to protect your beard against friction and elements." },
              { icon: Droplet, title: "Deep Scent", desc: "100% pure botanical essential oils. Grounding cedarwood, sharp citrus, and cooling eucalyptus." },
              { icon: Award, title: "English Heritage", desc: "Hand-poured in small batches in rural England. Apothecary grade glass with premium gold detailing." }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-10 rounded-sm border border-zinc-100 shadow-xl shadow-zinc-200/50 flex flex-col items-center text-center relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-gold/10 transition-colors"></div>
                <div className="w-16 h-16 bg-brand-green-deep text-brand-gold rounded-full flex items-center justify-center mb-8 shadow-lg">
                  <item.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl mb-4 text-brand-black">{item.title}</h3>
                <p className="text-zinc-500 font-light leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Ritual Section (Deep Green) */}
      <section className="py-32 bg-brand-green-deep text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-24 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand-gold"></div>
              <span className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold text-brand-gold">The Third Half Ritual</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">
              Tradition off the pitch.<br/>
              <span className="italic text-brand-gold">Performance on it.</span>
            </h2>
            <p className="text-zinc-300 font-light leading-relaxed mb-10 text-lg lg:text-xl max-w-xl">
              Rugby is a game of uncompromising physicality followed by absolute respect. The transition from the mud of the ruck to the refined atmosphere of the clubhouse is a sacred ritual. 
              <br/><br/>
              Clubhouse Apothecary was built for that exact moment. Grooming essentials that work as hard as you do, ensuring the First XV always cleans up nicely.
            </p>
            <Link to="/ethos" className="inline-flex items-center gap-4 bg-brand-gold text-brand-black px-10 py-5 uppercase tracking-widest text-xs font-bold hover:bg-brand-gold-light transition-all duration-500 shadow-2xl">
              Read Our Story
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Gold Frame effect */}
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-sm translate-x-4 translate-y-4"></div>
            <div className="relative rounded-sm overflow-hidden bg-brand-black group shadow-2xl shadow-black/50">
              <img 
                src="/api/media/assets/room.png" 
                alt="Vintage Rugby Locker Room" 
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-green-deep/30 opacity-40 mix-blend-multiply group-hover:opacity-20 transition-opacity duration-1000"></div>
              
              <div className="absolute bottom-8 right-8 flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar (Pitch vibe) */}
      <section className="py-20 bg-brand-green-pitch border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
           <span className="font-serif text-2xl text-white italic">Apothecary Approved</span>
           <span className="font-serif text-2xl text-white italic">Pitch Side Tested</span>
           <span className="font-serif text-2xl text-white italic">Clubhouse Quality</span>
           <span className="font-serif text-2xl text-white italic">Starting XV Ritual</span>
        </div>
      </section>
    </>
  );
}
