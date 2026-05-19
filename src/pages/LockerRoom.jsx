import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import { Camera, X, Check, ShieldCheck, Upload } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

const UploadModal = ({ isOpen, onClose, onRefresh }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [caption, setCaption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast } = useToastStore();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    setIsSubmitting(true);
    try {
      // 1. Upload to R2
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await fetch('/api/media/upload', {
        method: 'POST',
        body: formData
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error);

      // 2. Submit to UGC API
      const res = await fetch('/api/ugc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: uploadData.url, caption })
      });
      if (!res.ok) throw new Error('Failed to submit photo');
      
      addToast('Photo submitted for moderation');
      setFile(null);
      setPreview('');
      onClose();
      onRefresh();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-brand-black/60 z-[140] backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[500px] bg-white z-[150] shadow-2xl rounded-sm p-12 border border-brand-gold/10">
            <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-zinc-100 rounded-full transition-colors text-brand-black"><X size={20} /></button>
            <div className="text-center mb-10">
              <span className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">Spotlight Submission</span>
              <h2 className="font-serif text-4xl text-brand-black">Enter the Locker Room</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <label className="block aspect-square w-full bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-sm cursor-pointer overflow-hidden hover:border-brand-gold transition-colors">
                  {preview ? (
                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                      <Upload size={32} strokeWidth={1} className="mb-4 group-hover:text-brand-gold transition-colors" />
                      <p className="text-[10px] uppercase font-bold tracking-widest group-hover:text-brand-gold transition-colors">Select Media</p>
                    </div>
                  )}
                  <input type="file" required accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>

              <textarea placeholder="Caption your ritual..." rows="3" value={caption} onChange={e => setCaption(e.target.value)} className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none" />
              <button disabled={isSubmitting || !file} className="w-full bg-brand-green-deep text-brand-gold py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-brand-black transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3 border border-brand-gold/20 shadow-xl">
                {isSubmitting ? 'Optimizing...' : 'Submit Photo'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function LockerRoom() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const { user } = useAuthStore();

  const fetchGallery = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ugc');
      const data = await res.json();
      setImages(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let timeout = setTimeout(() => fetchGallery(), 0);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO title="The Locker Room" />
      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onRefresh={fetchGallery} />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="text-center mb-24">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-brand-gold text-[10px] tracking-[0.5em] uppercase font-bold mb-4 block">The Members' Gallery</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-5xl md:text-7xl text-brand-black mb-8 leading-tight">Inside the <span className="italic">Locker Room</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed text-lg mb-12">Authentic moments from the front line. Share your post-match ritual and get featured in our member spotlight.</motion.p>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsUploadOpen(true)}
            className="bg-brand-green-deep text-brand-gold px-12 py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-brand-black transition-all duration-300 shadow-2xl flex items-center gap-4 mx-auto border border-brand-gold/20"
          >
            <Camera size={18} /> {user ? 'Share Your Ritual' : 'Login to Share'}
          </motion.button>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 px-4 md:px-0">
            {[...Array(6)].map((_, i) => <div key={i} className="aspect-square bg-zinc-100 animate-pulse border border-white" />)}
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((img) => (
              <motion.div key={img.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative group overflow-hidden bg-zinc-100 break-inside-avoid rounded-sm border border-zinc-100 shadow-sm transition-all duration-500 hover:shadow-xl">
                <img src={img.image_url} alt={img.caption} loading="lazy" className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-deep/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                  <p className="text-white text-xs font-serif italic mb-3">"{img.caption}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-px bg-brand-gold"></div>
                    <p className="text-brand-gold text-[9px] tracking-widest font-bold uppercase opacity-80">@{img.user_handle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-32 pt-20 border-t border-zinc-100 text-center">
          <div className="bg-brand-green-deep w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border border-brand-gold/30">
            <ShieldCheck size={40} className="text-brand-gold" strokeWidth={1} />
          </div>
          <h2 className="font-serif text-3xl mb-4 text-brand-black">Apothecary Verified</h2>
          <p className="text-zinc-500 font-light max-w-lg mx-auto">Every spotlight is personally approved by our team to ensure the Clubhouse standards are upheld.</p>
        </div>
      </div>
    </div>
  );
}
