import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap, Shield, Trophy, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-[#080808] min-h-screen pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-700"></div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">New Era of Performance</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
                PUSH <br />
                <span className="text-gradient">BEYOND.</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
                Elite sports gear engineered for those who refuse to settle. Experience precision, speed, and power in every move.
              </p>

              <div className="flex flex-wrap gap-6">
                <Link to="/products" className="btn-premium flex items-center gap-3">
                  Explore Collection <ArrowRight size={20} />
                </Link>
              </div>

              {/* Stats/Badges */}
              <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/5 pt-8">
                {[
                  { label: "Products", val: "500+" },
                  { label: "Athletes", val: "10k+" },
                  { label: "Rating", val: "4.9/5" },
                ].map((stat, i) => (
                  <div key={i}>
                    <p className="text-2xl font-display font-bold text-white">{stat.val}</p>
                    <p className="text-xs uppercase tracking-widest text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                {/* Placeholder for Hero Image - suggestion to use a high-quality sports image */}
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c64b5913?auto=format&fit=crop&q=80&w=1000"
                  alt="Elite Athlete"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent"></div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass-card p-6 rounded-3xl"
              >
                <Shield className="text-primary mb-2" size={32} />
                <p className="text-sm font-bold">Pro Armor</p>
                <p className="text-[10px] text-slate-400">Advanced Protection</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 -left-10 glass-card p-6 rounded-3xl"
              >
                <Zap className="text-accent mb-2" size={32} />
                <p className="text-sm font-bold">Velocity X</p>
                <p className="text-[10px] text-slate-400">Max Energy Return</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 overflow-hidden">
          <div className="flex justify-between items-center opacity-30 grayscale filter blur-[1px]">
            {['NIKE', 'ADIDAS', 'PUMA', 'UNDER ARMOUR', 'REEBOK'].map((brand) => (
              <span key={brand} className="text-2xl font-display font-black tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-6 lg:px-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">THE ARSENAL</h2>
              <p className="text-slate-400">Curated collections for every discipline. Whether you're on the field or at the gym, we've got you covered.</p>
            </div>
            <Link to="/categories" className="btn-secondary whitespace-nowrap">View All Categories</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CategoryCard
              name="Football"
              image="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800"
              count="120+ Gear"
              icon={Trophy}
              color="from-blue-500/20"
            />
            <CategoryCard
              name="Running"
              image="https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&q=80&w=800"
              count="85+ Footwear"
              icon={Zap}
              color="from-orange-500/20"
            />
            <CategoryCard
              name="Training"
              image="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
              count="210+ Apparel"
              icon={Star}
              color="from-purple-500/20"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const CategoryCard = ({ name, image, count, icon: Icon, color }) => (
  <Link to="/products">
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative h-[500px] rounded-[2.5rem] overflow-hidden border border-white/5 cursor-pointer"
    >
      {/* Image */}
      <img src={image} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />

      {/* Overlays */}
      <div className={`absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent transition-opacity duration-500`}></div>
      <div className={`absolute inset-0 bg-gradient-to-br ${color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

      {/* Content */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end">
        <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md mb-6 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
          <Icon className="text-white group-hover:text-primary transition-colors" size={24} />
        </div>

        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2 font-bold group-hover:text-primary transition-colors">{count}</p>
        <h3 className="text-3xl font-display font-bold text-white mb-6">{name}</h3>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:gap-4 transition-all opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 duration-500">
          Discover <ArrowRight size={16} />
        </div>
      </div>
    </motion.div>
  </Link>
);

export default Home;

