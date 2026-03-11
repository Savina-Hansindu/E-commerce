import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { UserPlus, Mail, User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const Register = () => {
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const success = await register(userData);
    if (success) {
      navigate('/login');
    } else {
      setError('Recruitment failed. Identity conflict detected.');
    }
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#080808] min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[4rem] p-12 md:p-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-accent/10 rounded-[2rem] mb-8 border border-accent/20">
              <UserPlus className="text-accent" size={48} />
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase italic leading-none mb-6">
              JOIN THE <span className="text-gradient">ELITE.</span>
            </h1>
            <p className="text-slate-500 font-medium uppercase tracking-[0.3em] text-[10px]">Initialize your professional athlete profile</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 py-4 px-6 rounded-2xl text-red-500 text-xs font-bold uppercase tracking-widest text-center">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormGroup
                label="First Name"
                name="firstName"
                placeholder="John"
                onChange={handleChange}
              />
              <FormGroup
                label="Last Name"
                name="lastName"
                placeholder="Doe"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-8">
              <FormGroup
                label="Comm Link (Email)"
                name="email"
                type="email"
                placeholder="athlete@sportsx.com"
                icon={Mail}
                onChange={handleChange}
                required
              />
              <FormGroup
                label="Tactical Alias (Username)"
                name="username"
                placeholder="CHAMPION_7"
                icon={User}
                onChange={handleChange}
                required
              />
              <FormGroup
                label="Secure Passkey"
                name="password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pt-6">
              <button type="submit" className="btn-premium w-full flex items-center justify-center gap-4 py-7 group">
                Establish Identity <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            <div className="text-center pt-8 border-t border-white/5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                Already registered in the system? <Link to="/login" className="text-primary hover:text-white transition-colors ml-2">Secure Login</Link>
              </p>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

const FormGroup = ({ label, name, type = "text", placeholder, icon: Icon, onChange, required }) => (
  <div className="space-y-3">
    <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600 ml-4">{label}</label>
    <div className="relative group">
      {Icon && <Icon size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-accent transition-colors" />}
      <input
        name={name}
        type={type}
        className={`w-full bg-white/5 border border-white/10 rounded-3xl py-5 pr-6 ${Icon ? 'pl-14' : 'pl-6'} text-white focus:outline-none focus:border-accent/50 transition-all font-medium placeholder:text-slate-800`}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
      />
    </div>
  </div>
);

export default Register;
