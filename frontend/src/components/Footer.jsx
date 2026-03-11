import { Zap, Github, Twitter, Instagram, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Brand & Mission */}
          <div className="md:col-span-4 space-y-8">
            <div className="flex items-center gap-2">
              <div className="bg-primary/20 p-2 rounded-xl">
                <Zap className="text-primary" size={24} />
              </div>
              <span className="text-2xl font-display font-bold">Sports<span className="text-primary italic">X</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs transition-colors hover:text-slate-300">
              Forging the future of athletic excellence. We provide gear that matches your ambition.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, idx) => (
                <button key={idx} className="bg-white/5 hover:bg-primary/20 p-3 rounded-full transition-all duration-300 hover:-translate-y-1 text-slate-400 hover:text-primary border border-white/5">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Experience</h4>
            <ul className="space-y-4">
              {['Football', 'Cricket', 'Basketball', 'Training'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Privacy', 'Suppliers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-8">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Join the Elite</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Get early access to drops and exclusive performance insights.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors w-full"
                />
                <button className="bg-primary hover:bg-primary-hover p-4 rounded-xl transition-all duration-300 group">
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-slate-600 font-medium">
            &copy; 2026 SportsX Labs. All rights reserved.
          </p>
          <div className="flex gap-10 text-[10px] uppercase tracking-widest text-slate-600 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

