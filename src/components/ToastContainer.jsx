import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-8 right-8 z-[200] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto bg-zinc-950 text-white p-4 rounded-sm shadow-2xl flex items-center gap-4 min-w-[300px] border border-zinc-800"
          >
            {toast.type === 'success' ? (
              <CheckCircle size={20} className="text-[#7b9380]" />
            ) : (
              <XCircle size={20} className="text-red-400" />
            )}
            <p className="text-[10px] tracking-widest uppercase font-bold flex-grow">{toast.message}</p>
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
