import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { Recycle, Package, Shield, RefreshCw } from 'lucide-react';

export default function Sustainability() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title="The Sustainability Pledge | Empty Bottle Return Program" 
        description="Our commitment to the environment. Learn about our 100% recyclable packaging and our unique Empty Bottle Return Program."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="text-center mb-24 max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-[#7b9380] font-bold mb-4 block"
          >
            Environmental Commitment
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
          >
            The Sustainability Pledge
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 font-light leading-relaxed text-lg mb-8"
          >
            We take from the earth to create our products, so it is our responsibility to minimize our impact. Our pledge is simple: no single-use plastics, ethical sourcing, and a circular approach to our packaging.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center p-8 bg-zinc-50 border border-zinc-100 rounded-sm"
          >
            <Package size={32} className="mx-auto mb-6 text-zinc-800" strokeWidth={1} />
            <h3 className="font-serif text-2xl text-zinc-950 mb-4">Plastic-Free Packaging</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              We use UV-protective frosted glass for all our oils and aluminum tins for our butters. Our shipping materials are 100% recyclable cardboard and paper tape.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center p-8 bg-zinc-50 border border-zinc-100 rounded-sm"
          >
            <Shield size={32} className="mx-auto mb-6 text-zinc-800" strokeWidth={1} />
            <h3 className="font-serif text-2xl text-zinc-950 mb-4">Ethical Sourcing</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Our Shea Butter is sustainably sourced, and our carrier oils are strictly cold-pressed. We ensure fair wages across our entire supply chain.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-8 bg-zinc-50 border border-zinc-100 rounded-sm"
          >
            <Recycle size={32} className="mx-auto mb-6 text-zinc-800" strokeWidth={1} />
            <h3 className="font-serif text-2xl text-zinc-950 mb-4">Small Batch Production</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              By hand-pouring in small batches in the UK, we minimize waste and overproduction, ensuring you receive the freshest possible product.
            </p>
          </motion.div>
        </div>

        {/* The Bottle Return Program */}
        <div className="bg-zinc-950 text-white rounded-sm overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="p-12 md:p-16 flex-1 flex flex-col justify-center">
            <RefreshCw size={40} className="mb-6 text-[#7b9380]" strokeWidth={1} />
            <h2 className="font-serif text-3xl md:text-4xl mb-4">The Empty Bottle Return Program</h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-8">
              We don't just want you to recycle our bottles; we want to reuse them. We have invested in a commercial-grade resterilization machine at our apothecary. 
            </p>
            <p className="text-zinc-400 font-light leading-relaxed mb-8">
              Return 3 empty Clubhouse Apothecary glass bottles to us, and we will safely clean, resterilize, and put them back into production. As a thank you for helping us close the loop, we will send you a 15% discount code for your next order.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full border border-[#7b9380] text-[#7b9380] flex items-center justify-center text-xs font-bold shrink-0">1</span>
                <span className="text-sm font-light">Save 3 empty glass oil bottles.</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full border border-[#7b9380] text-[#7b9380] flex items-center justify-center text-xs font-bold shrink-0">2</span>
                <span className="text-sm font-light">Email us at <strong className="font-semibold text-white">kitbag@clubhouse.com</strong> for a free return label.</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full border border-[#7b9380] text-[#7b9380] flex items-center justify-center text-xs font-bold shrink-0">3</span>
                <span className="text-sm font-light">We resterilize the glass, and you receive your 15% discount.</span>
              </div>
            </div>

            <button className="self-start border border-white px-8 py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-white hover:text-zinc-950 transition-colors">
              Request Return Label
            </button>
          </div>
          <div className="md:w-2/5 bg-zinc-900 relative min-h-[300px]">
            <img 
              src="/api/media/assets/Third-Half.png" 
              alt="Empty Glass Bottles" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
