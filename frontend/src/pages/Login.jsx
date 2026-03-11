import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid credentials. Access denied.');
    }
  };

  return (
    <div className="bg-[#080808] min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[120px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl"
      >
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-[3.5rem] p-12 md:p-16 relative overflow-hidden">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-3xl mb-8 border border-primary/20">
              <ShieldCheck className="text-primary" size={40} />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter uppercase italic mb-4">
              WELCOME <span className="text-gradient">BACK.</span>
            </h1>
            <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-[10px]">Identify yourself to access the arsenal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/10 border border-red-500/20 py-4 px-6 rounded-2xl text-red-500 text-xs font-bold uppercase tracking-widest text-center"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-4">Identification</label>
                <div className="relative group">
                  <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary transition-colors" />
                  <input
                    className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium placeholder:text-slate-700"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-4">Authorization Code</label>
                <div className="relative group">
                  <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary transition-colors" />
                  <input
                    type="password"
                    className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 pl-14 pr-6 text-white focus:outline-none focus:border-primary/50 transition-all font-medium placeholder:text-slate-700"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="btn-premium w-full flex items-center justify-center gap-3 py-6 group">
              Initialize Session <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                New Recruit? <Link to="/register" className="text-primary hover:text-white transition-colors ml-2">Join the Elite</Link>
              </p>
              <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors">
                Lost Access Code?
              </button>
            </div>
          </form>
        </div>

        {/* Branding Footer */}
        <div className="text-center mt-12">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-800">SportsX Labs © 2026 / Secure Unit</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
