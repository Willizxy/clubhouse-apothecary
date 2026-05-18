import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { ingredients } from '../data/ingredients';
import { ShieldCheck } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Apothecary() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title="The Apothecary Glossary" 
        description="Complete transparency. Discover the therapeutic botanical oils and natural ingredients we use in our premium rugby grooming products."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <header className="text-center mb-24 max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block"
          >
            Ingredient Transparency
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
          >
            The Apothecary
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 font-light leading-relaxed text-lg"
          >
            Premium buyers deserve to know exactly what they are putting on their skin. We use 100% natural, cold-pressed, and steam-distilled ingredients. No synthetic fragrances. No petroleum fillers. Just performance.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {ingredients.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-50 p-10 rounded-sm border border-zinc-100 group hover:border-zinc-200 transition-colors"
            >
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-3xl text-zinc-950 mb-1">{item.name}</h2>
                  <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#7b9380]">{item.role}</span>
                </div>
                <ShieldCheck size={24} className="text-zinc-300 group-hover:text-[#7b9380] transition-colors" strokeWidth={1} />
              </div>
              
              <p className="text-zinc-600 font-light leading-relaxed text-sm mb-8 h-32">
                {item.description}
              </p>

              <div className="border-t border-zinc-200 pt-6">
                <span className="text-[9px] tracking-widest uppercase text-zinc-400 font-bold mb-4 block">Key Benefits</span>
                <ul className="space-y-2">
                  {item.benefits.map((benefit, i) => (
                    <li key={i} className="text-xs text-zinc-600 font-medium flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-zinc-300"></span> {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 bg-zinc-950 text-white p-12 md:p-20 text-center rounded-sm"
        >
          <h2 className="font-serif text-4xl mb-6">Our Synthetic Ban</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Most commercial grooming products use "Fragrance" or "Parfum"—blanket terms that can hide hundreds of synthetic chemicals, many of which are known skin irritants. For a rugby player whose skin is already stressed from physical contact, these are a recipe for disaster. We pledge to never use them.
          </p>
          <span className="inline-block border border-white px-8 py-4 text-[10px] tracking-[0.3em] uppercase font-bold">100% Botanical Guarantee</span>
        </motion.div>
      </div>
    </div>
  );
}
