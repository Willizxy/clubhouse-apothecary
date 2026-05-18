import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function Founder() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title="A Letter From The Founder" 
        description="The story behind Clubhouse Apothecary. Read the founder's letter about the origins of the brand in the locker room."
      />
      
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <header className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block"
          >
            Our Origins
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
          >
            A Letter From The Founder
          </motion.h1>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="prose prose-zinc lg:prose-xl mx-auto text-zinc-600 font-light leading-relaxed space-y-8 text-lg"
        >
          <p>
            It started, as most things in this sport do, in the changing room. 
          </p>
          <p>
            We had just finished a grueling 80 minutes in the dead of winter. The pitch was more mud than grass, the wind was biting, and my body felt like it had been run over by a small truck. It was exactly the kind of Saturday afternoon that makes you question why you play the game—until you step into the hot shower and hear the banter start up around you.
          </p>
          <p>
            As I was getting dressed for the club dinner, I pulled out my usual grooming products. They were standard supermarket issue. They smelled vaguely of synthetic chemicals and "Arctic Rush," and they did nothing to actually soothe the turf burn or hydrate the skin that had just taken a beating. 
          </p>
          <p>
            I looked around the room. Here were thirty men who dedicate their bodies to an incredibly demanding physical sport, transitioning from warriors on the pitch to gentlemen in the clubhouse. We respected the game, we respected the referee, and we respected the opposition. But the products we were using didn't respect us. 
          </p>
          <p>
            There was a massive disconnect. The "Third Half"—that sacred tradition of sharing a pint and a meal after the violence of the game—deserved better. It deserved a ritual.
          </p>
          <p>
            That was the lightbulb moment for Clubhouse Apothecary.
          </p>
          <p>
            I started researching botanical oils, diving into the therapeutic properties of cedarwood, bergamot, and peppermint. I learned that what we put on our skin matters just as much as what we put in our bodies. I bought raw ingredients and started formulating blends in my kitchen, bringing small glass dropper bottles to training on Tuesday nights to get feedback from the front row.
          </p>
          <p>
            We demanded performance. The oils needed to absorb quickly without leaving grease on a fresh collar. They needed to soothe inflammation. And they needed to smell sophisticated—like a classic apothecary, not a teenager's body spray.
          </p>
          <p>
            Today, Clubhouse Apothecary is exactly what I envisioned in that changing room years ago. We are a brand built for the rugby gentleman. We refuse to use synthetic fragrances. We hand-pour every batch in the UK. And we remain entirely dedicated to the ritual of the post-match transition.
          </p>
          <p>
            Whether you play in the front row or direct traffic from the backline, our products are built to help you leave it all on the pitch, and take care of the rest.
          </p>
          
          <div className="pt-12 pb-8 border-b border-zinc-200">
            <img src="/api/media/assets/thirdhalfbutt.png" alt="Founder Signature" className="h-16 mb-4 opacity-50 mix-blend-multiply filter grayscale" />
            <p className="font-serif text-2xl text-zinc-950">Will</p>
            <p className="text-[10px] tracking-[0.2em] uppercase font-bold text-zinc-400">Founder, Clubhouse Apothecary</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
