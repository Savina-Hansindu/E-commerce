import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Zap, Star, Activity, Disc, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryService } from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const iconMap = {
    'Football': Trophy,
    'Running': Zap,
    'Training': Star,
    'Basketball': Activity,
    'Tennis': Disc,
    'Cricket': Target,
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAll();
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="max-w-xl mb-20 text-center mx-auto">
          <div className="flex items-center justify-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
            <span className="w-8 h-[1px] bg-primary"></span> The Arsenal <span className="w-8 h-[1px] bg-primary"></span>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase italic">
            CHOOSE YOUR <span className="text-gradient">DISCIPLINE.</span>
          </h1>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-white/5 rounded-[2.5rem] animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = iconMap[category.name] || Activity;
              return (
                <Link
                  key={category.id}
                  to={`/products?category=${category.id}`}
                  className="group relative h-80 rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col items-center justify-center p-8 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500"
                >
                  <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500 border border-primary/10 group-hover:border-primary/30">
                    <Icon className="text-primary" size={36} />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors text-center uppercase italic tracking-tighter">
                    {category.name}
                  </h3>
                  <div className="absolute bottom-10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                    Explore Gear <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
