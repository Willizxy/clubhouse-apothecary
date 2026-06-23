import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { Package, Shield, Check, ClipboardCheck } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToastStore } from '../store/useToastStore';

export default function Wholesale() {
  const { addToast } = useToastStore();
  const [formStatus, setFormStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const validate = (formData) => {
    const newErrors = {};
    if (!formData.contactName.trim()) newErrors.contactName = 'Name is required';
    if (!formData.businessName.trim()) newErrors.businessName = 'Business or Club name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Invalid email address';
    if (!formData.details.trim()) newErrors.details = 'Details are required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      contactName: e.target[0].value,
      businessName: e.target[1].value,
      email: e.target[2].value,
      enquiryType: e.target[3].value,
      volume: e.target[4].value,
      details: e.target[5].value,
    };

    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setFormStatus('sending');

    const submitMessage = `
BUSINESS/CLUB NAME: ${formData.businessName}
VOLUME TARGET: ${formData.volume}
PARTNERSHIP MODEL: ${formData.enquiryType}

PROJECT DETAILS:
${formData.details}
    `.trim();

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'wholesale',
          name: `${formData.contactName} (${formData.businessName})`,
          email: formData.email,
          subject: `Wholesale: ${formData.enquiryType}`,
          message: submitMessage
        })
      });
      if (!res.ok) throw new Error('Failed to send inquiry');
      setFormStatus('success');
    } catch (err) {
      setFormStatus('idle');
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="pt-32 pb-24 bg-zinc-950 text-white min-h-screen">
      <SEO 
        title="Wholesale & Club Bulk Requisitions" 
        description="Partner with Clubhouse Apothecary. Purchase bulk beard oils, beard butters, and custom crest-labeled packages for your rugby club."
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <header className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-zinc-500 font-bold mb-4 block"
          >
            B2B Commercial Distribution
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Wholesale & Bulk Supply
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed text-lg"
          >
            Apothecary-grade beard care configurations for barbershops, retail partners, and rugby clubs looking for bulk volume.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Info Column */}
          <div className="lg:col-span-7 space-y-16">
            <section>
              <div className="flex items-center gap-4 mb-6 pb-2 border-b border-white/10">
                <Package className="text-[#7b9380] w-5 h-5 shrink-0" />
                <h2 className="font-serif text-2xl text-white">01 / Bulk Oils & Butters</h2>
              </div>

              <div className="mb-6">
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Our core formulations are available in bulk containers for professional barbershop application, local club decanting, or stock replenishment.
                </p>
              </div>

              {/* Bulk Supply Table */}
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-sm font-mono text-xs text-zinc-300">
                <div className="border-b border-zinc-800 pb-6 mb-6">
                  <div className="text-[10px] tracking-[0.5em] uppercase text-[#7b9380] mb-1">Clubhouse Apothecary</div>
                  <h3 className="text-lg font-serif text-white tracking-[0.1em] uppercase mb-4">Bulk Requisition Directory</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[9px] uppercase tracking-widest text-zinc-500">
                    <div>Term: 2026/2027 Season</div>
                    <div>MOQ: Listed Below</div>
                    <div>Currency: GBP (£)</div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-[9px] uppercase tracking-widest text-zinc-500">
                        <th className="py-3 pr-4 font-bold">Formulation</th>
                        <th className="py-3 px-4 text-center font-bold">Standard MOQ</th>
                        <th className="py-3 pl-4 text-right font-bold">Pricing</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      {[
                        {
                          name: "The Third Half Beard Oil (Bulk)",
                          desc: "Lemon, Sweet Orange & Lavender essential oil blend in carrier base.",
                          moq: "1 Litre"
                        },
                        {
                          name: "The Set Piece Beard Oil (Bulk)",
                          desc: "Woody Cedarwood, Bergamot & Black Pepper essential oil blend.",
                          moq: "1 Litre"
                        },
                        {
                          name: "The Gainline Beard Oil (Bulk)",
                          desc: "Cooling Peppermint, Eucalyptus & Rosemary conditioning oil.",
                          moq: "1 Litre"
                        },
                        {
                          name: "The Third Half Beard Butter (Bulk)",
                          desc: "Shea and Mango butter deep conditioner with citrus top notes.",
                          moq: "2.5 kg"
                        },
                        {
                          name: "The Set Piece Beard Butter (Bulk)",
                          desc: "Earthy, structured butter styling and taming formulation.",
                          moq: "2.5 kg"
                        },
                        {
                          name: "The Gainline Beard Butter (Bulk)",
                          desc: "Cooling and protective match day beard butter barrier.",
                          moq: "2.5 kg"
                        }
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 pr-4">
                            <div className="font-bold text-white uppercase tracking-tight mb-1">{item.name}</div>
                            <div className="text-[10px] text-zinc-500 leading-relaxed">{item.desc}</div>
                          </td>
                          <td className="py-4 px-4 text-center whitespace-nowrap text-zinc-400">{item.moq}</td>
                          <td className="py-4 pl-4 text-right text-[#7b9380] whitespace-nowrap font-bold">On Contact</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-800 space-y-4 text-[10px] text-zinc-400">
                  <div>
                    <div className="font-bold uppercase tracking-widest text-white mb-1">Production & Logistics:</div>
                    <p className="leading-relaxed">All bulk batches are freshly compounded to order. Standard lead time is 7-10 working days.</p>
                  </div>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 pt-2 border-t border-zinc-950 text-[9px] uppercase tracking-widest text-zinc-500">
                    <div>Clubhouse Quality Guaranteed.</div>
                    <div>Custom carrier blends available upon request.</div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6 pb-2 border-b border-white/10">
                <ClipboardCheck className="text-[#7b9380] w-5 h-5 shrink-0" />
                <h2 className="font-serif text-2xl text-white">02 / Raw Bulk (Self-Bottling & Branding)</h2>
              </div>
              <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4">
                For brands, barbershops, or clinics that prefer handling bottling, packaging, and branding in-house. We supply raw bulk liters of beard oils and kilograms of beard butters directly to you in heavy-duty canisters/drums.
              </p>
              <ul className="space-y-3 text-xs text-zinc-500 font-mono uppercase tracking-tight pl-4 list-disc">
                <li><strong>Stability & Compliance:</strong> Technical sheets, safety data sheets, and INCI breakdowns provided.</li>
                <li><strong>Unlabeled Supply:</strong> Shipments are supplied raw/unbranded, giving you complete packaging freedom.</li>
                <li><strong>Maximize Margins:</strong> Buying bulk bases allows you to maximize your margins through domestic packaging.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6 pb-2 border-b border-white/10">
                <Shield className="text-[#7b9380] w-5 h-5 shrink-0" />
                <h2 className="font-serif text-2xl text-white">03 / Turnkey Custom Crest Branding</h2>
              </div>
              <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4">
                We handle the compounding, filling, and branding. We print your rugby club's crest or business brand directly onto our classic apothecary bottles and tins, delivering a retail-ready finished product.
              </p>
              <ul className="space-y-3 text-xs text-zinc-500 font-mono uppercase tracking-tight pl-4 list-disc">
                <li><strong>Regulatory Compliant:</strong> Retail-ready bottles pre-printed with required listings and batch records.</li>
                <li><strong>Low Club MOQs:</strong> Accessible minimum runs designed specifically to accommodate local squads.</li>
                <li><strong>Artwork Adaptation:</strong> Design assistance to convert your club badge into a stunning screen-print layout.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6 pb-2 border-b border-white/10">
                <Package className="text-[#7b9380] w-5 h-5 shrink-0" />
                <h2 className="font-serif text-2xl text-white">04 / Commercial Terms & Logistics</h2>
              </div>
              <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4">
                We maintain active supply pathways for barbershops, clubs, and distributors across the UK and Europe.
              </p>
              <ul className="space-y-3 text-xs text-zinc-500 font-mono uppercase tracking-tight pl-4 list-disc">
                <li><strong>Pricing:</strong> Progressive tier discounts applied dynamically to match your season's demand.</li>
                <li><strong>Shipping:</strong> Safe, tracked direct shipping of bulk drums or finished packages.</li>
              </ul>
            </section>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/10 p-12 rounded-sm backdrop-blur-sm">
              <h2 className="font-serif text-3xl mb-8 text-white">Partnership Requisition</h2>
              
              {formStatus === 'success' ? (
                <div className="py-12 text-center">
                  <div className="w-20 h-20 bg-[#7b9380] text-white rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check size={40} />
                  </div>
                  <h3 className="font-serif text-2xl mb-4 text-white">Inquiry Transmitted</h3>
                  <p className="text-zinc-400 font-light leading-relaxed mb-8">Your bulk supply requisition request has been delivered to our distribution desk. We will contact you within 24 hours.</p>
                  <button onClick={() => setFormStatus('idle')} className="text-[10px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 transition-opacity cursor-pointer"> Submit Another Request </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <input type="text" placeholder="Contact Name" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                      {errors.contactName && <p className="text-red-500 text-xs mt-1">{errors.contactName}</p>}
                    </div>
                    <div>
                      <input type="text" placeholder="Business / Club Name" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                      {errors.businessName && <p className="text-red-500 text-xs mt-1">{errors.businessName}</p>}
                    </div>
                  </div>
                  <div>
                    <input type="email" placeholder="Email Address" required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <select className="w-full bg-zinc-900 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors">
                    <option value="Raw Bulk Base Supply (Self-Bottling & Branding)">Raw Bulk Supply (For Self-Bottling)</option>
                    <option value="Turnkey White-Label (Custom Crest Branded & Pre-Filled)">Turnkey Custom Crest Branded</option>
                    <option value="Barbershop Stockist / Retail Finished Products">Barbershop / Retail Finished Products</option>
                  </select>
                  <select className="w-full bg-zinc-900 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors">
                    <option value="Small Volume / Entry Setup">Small Volume / Trial MOQ</option>
                    <option value="Medium Volume / Seasonal Supply">Medium Volume / Seasonal Supply</option>
                    <option value="Large Volume / Commercial Distribution">Large Volume / Commercial Distribution</option>
                  </select>
                  <div>
                    <textarea rows="4" placeholder="Describe your wholesale timeline, raw bulk canister requirements (Litre/kg), or turnkey custom crest branding details..." required className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#7b9380] transition-colors resize-none"></textarea>
                    {errors.details && <p className="text-red-500 text-xs mt-1">{errors.details}</p>}
                  </div>
                  <button 
                    disabled={formStatus === 'sending'}
                    className="w-full bg-white text-zinc-950 py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50"
                  >
                    {formStatus === 'sending' ? 'Sending Requisition...' : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
