import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <footer className="bg-brand-green-deep text-white pt-24 pb-12 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 border-b border-white/5 pb-20">
        <div className="max-w-xl mx-auto text-center">
          <span className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">The Starting XV</span>
          <h2 className="font-serif text-4xl text-white mb-6">Join the Club</h2>
          <p className="text-zinc-400 font-light mb-8">Subscribe to the waitlist for exclusive access to new product drops, club discounts, and locker room insights.</p>
          
          <form onSubmit={handleSubmit} className="flex max-w-md mx-auto relative group">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'success' || status === 'loading'}
              className="flex-grow bg-white/5 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-brand-gold transition-colors disabled:opacity-50"
              required
            />
            <button 
              type="submit"
              disabled={status === 'success' || status === 'loading'}
              className="bg-brand-gold text-brand-black px-8 uppercase tracking-widest text-[10px] font-bold hover:bg-brand-gold-light transition-all duration-300 disabled:bg-zinc-700 disabled:text-zinc-500 whitespace-nowrap"
            >
              {status === 'loading' ? 'Joining...' : status === 'success' ? 'Joined' : 'Subscribe'}
            </button>
          </form>
          {status === 'success' && (
            <p className="text-brand-gold text-sm mt-4 tracking-widest uppercase font-bold">Welcome to the Club.</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="inline-block mb-6 group">
            <h1 className="font-serif text-3xl tracking-widest uppercase mb-1 text-white group-hover:text-brand-gold transition-colors">Clubhouse</h1>
            <h2 className="font-serif text-[0.7rem] tracking-[0.4em] uppercase text-brand-gold/60">Apothecary</h2>
          </Link>
          <p className="text-zinc-400 text-sm font-light max-w-sm leading-relaxed mb-8">
            Premium grooming goods for the modern rugby gentleman. Handcrafted in small batches in the UK. Designed for the transition from the pitch to the clubhouse.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-xl mb-6 text-white border-b border-brand-gold/20 pb-2 inline-block">Shop</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><Link to="/shop" className="hover:text-brand-gold transition-colors">Beard Oils</Link></li>
            <li><Link to="/shop" className="hover:text-brand-gold transition-colors">Beard Butters</Link></li>
            <li><Link to="/blog" className="hover:text-brand-gold transition-colors">The Touchline</Link></li>
            <li><Link to="/shop" className="hover:text-brand-gold transition-colors">Gift Sets</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-xl mb-6 text-white border-b border-brand-gold/20 pb-2 inline-block">Support</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><Link to="/support" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
            <li><Link to="/apothecary" className="hover:text-brand-gold transition-colors">The Apothecary</Link></li>
            <li><Link to="/partnerships" className="hover:text-brand-gold transition-colors">Club Partnerships</Link></li>
            <li><Link to="/wholesale" className="hover:text-brand-gold transition-colors">Wholesale & Bulk</Link></li>
            <li><Link to="/terms" className="hover:text-brand-gold transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] tracking-[0.3em] uppercase text-zinc-500 font-bold">
        <p>&copy; {new Date().getFullYear()} Clubhouse Apothecary. Built for the Starting XV.</p>
        <div className="flex gap-8">
          <Link to="/terms" className="hover:text-brand-gold transition-colors">Terms</Link>
          <Link to="/privacy" className="hover:text-brand-gold transition-colors">Privacy</Link>
          <Link to="/refunds" className="hover:text-brand-gold transition-colors">Refunds</Link>
        </div>
      </div>
    </footer>
  );
}
