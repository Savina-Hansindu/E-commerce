import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown, Search, X } from 'lucide-react';
import { productService, categoryService } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

import { useLocation } from 'react-router-dom';

const ProductListing = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category');

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(initialCategory ? parseInt(initialCategory) : null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          productService.getAll(searchQuery, activeCategory),
          categoryService.getAll()
        ]);
        setProducts(prodRes.data);
        setCategories(catRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
              <span className="w-8 h-[1px] bg-primary"></span> Elite Equipment
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase italic">
              UNLEASH THE <span className="text-gradient">PRO.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-grow lg:flex-grow-0 lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="text"
                placeholder="Search gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden btn-secondary py-3 px-6 flex items-center gap-2"
            >
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 space-y-12">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-8">Categories</h4>
              <div className="space-y-3">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium text-sm ${!activeCategory ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeCategory === cat.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-primary/20 to-accent/20 border border-white/5">
              <h5 className="font-display font-bold text-white mb-2 text-lg">PRO TIP</h5>
              <p className="text-xs text-slate-300 leading-relaxed mb-6 opacity-80">
                Correct gear reduces injury risk by 40%. Consult our experts if unsure.
              </p>
              <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-white transition-colors">
                Learn More →
              </button>
            </div>
          </aside>

          {/* Grid View */}
          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-white/5 rounded-[2rem] animate-pulse"></div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-white/5 rounded-[3rem] border border-white/5 border-dashed">
                <h3 className="text-2xl font-display font-bold mb-4">No results found</h3>
                <p className="text-slate-500">Try adjusting your search or filters.</p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory(null); }}
                  className="mt-8 text-primary font-bold uppercase text-xs tracking-widest"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm lg:hidden p-6"
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="bg-dark rounded-[2.5rem] p-8 h-full overflow-y-auto border border-white/10"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-display font-bold">Filters</h2>
                <button onClick={() => setShowFilters(false)} className="bg-white/5 p-3 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-12">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">Categories</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => { setActiveCategory(null); setShowFilters(false); }}
                      className={`text-center px-4 py-3 rounded-xl transition-all font-medium text-xs ${!activeCategory ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}
                    >
                      All
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => { setActiveCategory(cat.id); setShowFilters(false); }}
                        className={`text-center px-4 py-3 rounded-xl transition-all font-medium text-xs ${activeCategory === cat.id ? 'bg-primary text-white' : 'bg-white/5 text-slate-400'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductListing;

