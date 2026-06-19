import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { timelineEvents } from '../data/timeline';

export default function Ethos() {
  return (
    <div className="pt-32 pb-24 bg-zinc-50">
      <SEO 
        title="Our Ethos & Story" 
        description="The ritual of the Third Half. Learn about the inspiration behind Clubhouse Apothecary and our commitment to quality."
      />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <header className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-brand-gold font-bold mb-4 block"
          >
            Our Story & Values
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-brand-black mb-8"
          >
            The Ritual of the Third Half
          </motion.h1>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-zinc lg:prose-xl mx-auto text-zinc-600 font-light leading-relaxed space-y-8 text-lg"
        >
          <p>
            Clubhouse Apothecary was born from a simple observation: the modern rugby player's life is a study in contrasts. On the pitch, it's mud, grit, and uncompromising physicality. Off the pitch, it's tradition, camaraderie, and a quiet respect for the game and its history.
          </p>
          
          <div className="py-12 flex justify-center">
            <div className="w-24 h-px bg-zinc-200"></div>
          </div>

          <h2 className="font-serif text-3xl text-brand-black text-center italic">"Leave it all on the pitch. Take care of the rest."</h2>

          <div className="py-12 flex justify-center">
            <div className="w-24 h-px bg-zinc-200"></div>
          </div>

          <p>
            The transition from the final whistle to the clubhouse pint is a sacred ritual. It's the moment where the athlete becomes the member. We believe that this transition deserves its own gear—self-care essentials that work as hard as the player who wears them.
          </p>

          <p>
            Our formulations are handcrafted in the UK, using only the finest botanical carrier oils and pure essential oils. We never use synthetic fragrances or harsh chemicals. Every bottle of Clubhouse Apothecary is a testament to small-batch quality and the enduring spirit of the sport.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-16">
            <div className="bg-white p-10 rounded-sm shadow-sm border border-zinc-100">
              <h3 className="font-serif text-2xl text-brand-black mb-4">The Performance</h3>
              <p className="text-sm">Our formulations are designed to absorb quickly, deeply conditioning the skin and hair without the greasy residue common in lesser products. Built for the active lifestyle.</p>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-zinc-100">
              <h3 className="font-serif text-2xl text-brand-black mb-4">The Tradition</h3>
              <p className="text-sm">We take inspiration from vintage apothecary techniques and classic scents—cedarwood, bergamot, and black pepper—that stand the test of time.</p>
            </div>
          </div>
        </motion.div>

        {/* Heritage Timeline Section */}
        <div className="mt-32 pt-24 border-t border-zinc-200">
          <header className="text-center mb-16">
            <h2 className="font-serif text-4xl text-brand-black mb-4">The Heritage</h2>
            <p className="text-zinc-500 font-light text-sm tracking-widest uppercase">Tracing the Sport's Elite</p>
          </header>
          
          <div className="max-w-2xl mx-auto relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-300 before:to-transparent">
            {timelineEvents.map((event, index) => (
              <motion.div 
                key={event.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-12"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-zinc-100 group-[.is-active]:bg-brand-green-pitch text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-sm border border-zinc-100 bg-white shadow-sm hover:border-brand-gold transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-brand-black">{event.title}</h3>
                    <span className="text-[10px] tracking-widest uppercase font-bold text-brand-gold">{event.year}</span>
                  </div>
                  <p className="text-zinc-500 text-sm font-light leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
