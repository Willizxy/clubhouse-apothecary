import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import { ChevronDown, Mail, Phone, MapPin, Send } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToastStore } from '../store/useToastStore';

export default function Support() {
  const { addToast } = useToastStore();
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "All orders are processed within 1-2 business days. UK shipping typically takes 2-4 business days via Royal Mail. International shipping can take 7-14 business days depending on the destination."
    },
    {
      question: "Are your products suitable for sensitive skin?",
      answer: "Yes. We use 100% natural carrier oils and pure essential oils. However, we always recommend performing a patch test on a small area of skin before full application, especially if you have known allergies."
    },
    {
      question: "Can I return my product if I don't like the scent?",
      answer: "Due to the hygiene nature of apothecary goods, we can only accept returns on unopened and unused products within 14 days of delivery. If you're unsure about a scent, we recommend starting with our 10ml taster bottles (coming soon)."
    },
    {
      question: "Do you offer club discounts for whole teams?",
      answer: "Absolutely. We love supporting local clubs. If you're looking to kit out your whole Starting XV or the entire club, please contact us for bulk pricing and custom club labels."
    }
  ];

  const [formStatus, setFormStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const validate = (formData) => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Invalid email address';
    if (!formData.message.trim()) newErrors.message = 'Message cannot be empty';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      name: e.target[0].value,
      email: e.target[1].value,
      subject: e.target[2].value,
      message: e.target[3].value,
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
          type: 'support',
          ...formData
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
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title="Support & FAQ" 
        description="Have a question about our oils or your order? Visit our support page for FAQs and contact information."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <header className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block"
          >
            Clubhouse Support
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-zinc-950 mb-6"
          >
            How Can We Help?
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-serif text-3xl mb-8">Send Us a Message</h2>
            
            {formStatus === 'success' ? (
              <div className="bg-zinc-50 p-12 text-center border border-zinc-100 rounded-sm">
                <Send className="mx-auto mb-6 text-[#7b9380]" size={40} />
                <h3 className="font-serif text-2xl mb-2 text-zinc-950">Message Received</h3>
                <p className="text-zinc-500 font-light text-sm">We'll get back to you within 24 hours. Enjoy the Third Half.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 text-[10px] tracking-widest uppercase font-bold border-b border-zinc-950 pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Name</label>
                    <input type="text" required className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Email</label>
                    <input type="email" required className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Subject</label>
                  <select className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors">
                    <option>Order Inquiry</option>
                    <option>Product Question</option>
                    <option>Club Partnerships</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Message</label>
                  <textarea rows="6" required className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors resize-none"></textarea>
                </div>
                <button 
                  disabled={formStatus === 'sending'}
                  className="w-full bg-zinc-950 text-white py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 shadow-xl shadow-zinc-200"
                >
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <Mail size={18} className="text-[#7b9380]" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Email</span>
                <p className="text-sm">kitbag@clubhouse.com</p>
              </div>
              <div className="flex flex-col gap-2">
                <Phone size={18} className="text-[#7b9380]" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Phone</span>
                <p className="text-sm">+44 (0) 123 456 789</p>
              </div>
              <div className="flex flex-col gap-2">
                <MapPin size={18} className="text-[#7b9380]" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Apothecary</span>
                <p className="text-sm">London, United Kingdom</p>
              </div>
            </div>
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-serif text-3xl mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-zinc-100 rounded-sm overflow-hidden">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full p-6 flex justify-between items-center text-left hover:bg-zinc-50 transition-colors"
                  >
                    <span className="font-serif text-lg">{faq.question}</span>
                    <ChevronDown size={18} className={`transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p className="p-6 pt-0 text-sm text-zinc-500 font-light leading-relaxed border-t border-zinc-50">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
