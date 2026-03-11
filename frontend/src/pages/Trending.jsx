import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Flame, Star, Sparkles, ShoppingBag } from 'lucide-react';
import { productService } from '../services/api';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Trending = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await productService.getAll();
        // Just take first 6 for demo or use a specific filter if backend supported it
        setProducts(response.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching trending products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 bg-primary/10 border border-primary/20 px-6 py-2 rounded-full mb-8 backdrop-blur-md shadow-2xl shadow-primary/10"
          >
            <Flame className="text-primary animate-pulse" size={18} />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Hot Right Now</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter uppercase italic leading-none mb-6">
            ELITE <span className="text-gradient">TRENDING.</span>
          </h1>
          <p className="text-slate-400 max-w-lg leading-relaxed mb-10">
            The most sought-after equipment by professional athletes. These pieces are redefining the game across every discipline.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-white/5 rounded-[3rem] animate-pulse border border-white/5"></div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-white/5 rounded-[3rem] border border-white/5 border-dashed">
            <ShoppingBag size={48} className="text-slate-700 mx-auto mb-6" />
            <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase">No Trending Items</h3>
            <p className="text-slate-500 mb-8 max-w-xs mx-auto text-center">We're calculating the latest performance metrics. Check back soon!</p>
            <Link to="/products" className="btn-premium">Explore All Gear</Link>
          </div>
        )}

        {/* Feature Highlights */}
        {!loading && products.length > 0 && (
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
            {[
              { icon: Sparkles, title: "Precision", desc: "Crafted for maximum control and accuracy." },
              { icon: TrendingUp, title: "Momentum", desc: "Designed to keep you at peak performance." },
              { icon: Star, title: "Legacy", desc: "Proven on the world's most demanding fields." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="bg-white/5 w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-6 group hover:bg-primary/20 transition-all border border-white/5 hover:border-primary/30">
                  <feature.icon className="text-slate-400 group-hover:text-primary transition-colors" size={28} />
                </div>
                <h4 className="text-lg font-display font-bold text-white mb-3 uppercase tracking-tight">{feature.title}</h4>
                <p className="text-sm text-slate-500 max-w-[220px] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trending;
