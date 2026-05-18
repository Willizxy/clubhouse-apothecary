import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { Users, Shield, Package, Check } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToastStore } from '../store/useToastStore';

export default function Partnerships() {
  const { addToast } = useToastStore();
  const [formStatus, setFormStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const validate = (formData) => {
    const newErrors = {};
    if (!formData.contactName.trim()) newErrors.contactName = 'Name is required';
    if (!formData.clubName.trim()) newErrors.clubName = 'Club name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Invalid email address';
    if (!formData.details.trim()) newErrors.details = 'Details are required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      contactName: e.target[0].value,
      clubName: e.target[1].value,
      email: e.target[2].value,
      enquiryType: e.target[3].value,
      details: e.target[4].value,
    };

    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setFormStatus('sending');
    
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'partnership',
          name: `${formData.contactName} (${formData.clubName})`,
          email: formData.email,
          subject: formData.enquiryType,
          message: formData.details
        })
      });
      if (!res.ok) throw new Error('Failed to send enquiry');
      setFormStatus('success');
    } catch (err) {
      setFormStatus('idle');
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="pt-32 pb-24 bg-zinc-950 text-white min-h-screen">
      <SEO 
        title="Club Partnerships & Bulk Orders" 
        description="Partner with Clubhouse Apothecary. Bulk orders, custom club labeling, and sponsorship opportunities for rugby clubs."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <header className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-500 font-bold mb-4 block"
          >
            The XV Partnership
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Join the Starting Lineup
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed text-lg"
          >
            From local clubs to professional franchises, we provide apothecary-grade grooming essentials built for the uncompromising demands of the modern game.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-16"
          >
            <div className="flex gap-8">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                <Package className="text-[#7b9380]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl mb-2 text-white">Bulk Orders</h3>
                <p className="text-zinc-400 font-light leading-relaxed">Kit out your entire squad with discounted bulk pricing on our signature oils and butters.</p>
              </div>
            </div>

            <div className="flex gap-8">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                <Users className="text-[#7b9380]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl mb-2 text-white">Custom Labeling</h3>
                <p className="text-zinc-400 font-light leading-relaxed">Feature your club crest on our premium amber glass bottles. Perfect for member gifts or fundraisers.</p>
              </div>
            </div>

            <div className="flex gap-8">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                <Shield className="text-[#7b9380]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl mb-2 text-white">Affiliate Program</h3>
                <p className="text-zinc-400 font-light leading-relaxed">Earn revenue for your club for every purchase made by your members using a unique tracking link.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 p-12 rounded-sm backdrop-blur-sm"
          >
            <h2 className="font-serif text-3xl mb-8 text-white">Inquiry Form</h2>
            
            {formStatus === 'success' ? (
              <div className="py-12 text-center">
                <div className="w-20 h-20 bg-[#7b9380] text-white rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check size={40} />
                </div>
                <h3 className="font-serif text-2xl mb-4 text-white">Application Received</h3>
                <p className="text-zinc-400 font-light leading-relaxed">Your club's inquiry has been sent to our partnership desk. We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Contact Name" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                  <input type="text" placeholder="Club Name" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                </div>
                <input type="email" placeholder="Email Address" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                <select className="w-full bg-zinc-900 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors">
                  <option>Bulk Order Interest</option>
                  <option>Custom Branding</option>
                  <option>Club Sponsorship</option>
                  <option>Stockist / Retail</option>
                </select>
                <textarea rows="4" placeholder="Tell us about your club..." required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors resize-none"></textarea>
                <button 
                  disabled={formStatus === 'sending'}
                  className="w-full bg-white text-zinc-950 py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                  {formStatus === 'sending' ? 'Sending...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
