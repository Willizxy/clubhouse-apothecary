import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import SEO from '../components/SEO';

export default function Login() {
  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = await login(email, password);
      addToast(`Welcome back, ${user.email.split('@')[0]}`);
      navigate(user.role === 'admin' ? '/admin' : '/account');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-40 pb-24 min-h-screen bg-zinc-50 flex justify-center items-center px-6">
      <SEO title="Member Login" />
      <div className="bg-white p-12 rounded-sm border border-zinc-200 shadow-2xl w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 font-bold mb-4 block">The Members Club</span>
          <h1 className="font-serif text-4xl text-zinc-950">Welcome Back</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors" 
              placeholder="admin@clubhouse.com"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-2">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-100 p-4 text-sm focus:outline-none focus:border-zinc-300 transition-colors" 
              placeholder="admin123"
            />
          </div>
          <button 
            disabled={isLoading}
            className="w-full bg-zinc-950 text-white py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Entering...' : 'Enter the Clubhouse'}
          </button>
        </form>

        <p className="text-center text-xs text-zinc-500 mt-8">
          Need access? <Link to="/register" className="font-bold border-b border-zinc-950 pb-1 text-zinc-950 hover:text-zinc-600 transition-colors">Apply here.</Link>
        </p>
      </div>
    </div>
  );
}
