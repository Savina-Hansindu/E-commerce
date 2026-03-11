import { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, Users, Plus, Edit, Trash2, TrendingUp, Package, DollarSign, Activity, ChevronRight } from 'lucide-react';
import { productService } from '../services/api';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll();
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12 flex flex-col lg:flex-row gap-12">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-80 shrink-0">
        <div className="sticky top-32 space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-2">Systems Online</p>
            <h4 className="text-2xl font-display font-bold text-white italic tracking-tighter">BASE COMMAND</h4>
          </div>

          <nav className="p-4 rounded-[2.5rem] bg-white/[0.02] border border-white/5 space-y-2">
            <SidebarLink icon={LayoutDashboard} label="Strategic Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
            <SidebarLink icon={Package} label="Arsenal Management" active={activeTab === 'products'} onClick={() => setActiveTab('products')} />
            <SidebarLink icon={Users} label="Personnel Files" active={activeTab === 'users'} onClick={() => setActiveTab('users')} />
            <SidebarLink icon={TrendingUp} label="Combat Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard icon={DollarSign} label="Total Revenue" value="$128.4K" trend="+12.5%" color="primary" />
          <StatCard icon={ShoppingBag} label="Active Orders" value="482" trend="+3.2%" color="accent" />
          <StatCard icon={Activity} label="System Load" value="Optimal" trend="Steady" color="green" />
        </div>

        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter uppercase italic">
                THE <span className="text-gradient">ARSENAL.</span>
              </h1>
              <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-[10px] mt-2">Inventory Management Protocol</p>
            </div>
            <button className="btn-premium flex items-center gap-3 px-8 py-4">
              <Plus size={20} /> Deploy Asset
            </button>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-[3rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500">
                    <th className="px-10 py-8">Asset Description</th>
                    <th className="px-10 py-8">Classification</th>
                    <th className="px-10 py-8">Valuation</th>
                    <th className="px-10 py-8">Readiness</th>
                    <th className="px-10 py-8 text-right">Operations</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold text-slate-300">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i} className="border-b border-white/5 animate-pulse">
                        <td colSpan="5" className="px-10 py-8"><div className="h-4 bg-white/5 rounded w-full"></div></td>
                      </tr>
                    ))
                  ) : products.length > 0 ? (
                    products.map(product => (
                      <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                        <td className="px-10 py-8">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 overflow-hidden border border-white/10 shrink-0">
                              <img src={product.imageUrl} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                            </div>
                            <span className="text-white group-hover:text-primary transition-colors">{product.name}</span>
                          </div>
                        </td>
                        <td className="px-10 py-8">
                          <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] uppercase tracking-widest text-slate-500 border border-white/5">
                            {product.category?.name || 'Tactical'}
                          </span>
                        </td>
                        <td className="px-10 py-8 text-white">${product.price}</td>
                        <td className="px-10 py-8">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${product.stockQuantity > 10 ? 'bg-green-500' : 'bg-red-500'} shadow-[0_0_8px_rgba(34,197,94,0.4)]`}></div>
                            <span>{product.stockQuantity || '0'} Unit</span>
                          </div>
                        </td>
                        <td className="px-10 py-8">
                          <div className="flex justify-end gap-3">
                            <button className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white hover:bg-white/10 transition-all"><Edit size={16} /></button>
                            <button className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-red-500 hover:bg-red-500/10 transition-all"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-10 py-24 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.4em] text-slate-700">Locker Empty / No Assets Registered</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between group px-6 py-4 rounded-2xl transition-all ${active ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:text-white hover:bg-white/5'}`}
  >
    <div className="flex items-center gap-4">
      <Icon size={18} className={active ? 'text-primary' : 'text-slate-700 group-hover:text-white'} />
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </div>
    {active && <ChevronRight size={14} />}
  </button>
);

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
  <div className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group">
    <div className="flex justify-between items-start mb-6">
      <div className={`p-4 rounded-2xl bg-${color === 'primary' ? 'primary' : 'accent'}/10 border border-${color === 'primary' ? 'primary' : 'accent'}/20`}>
        <Icon size={24} className={`text-${color === 'primary' ? 'primary' : 'accent'}`} />
      </div>
      <span className={`text-[10px] font-bold ${trend.startsWith('+') ? 'text-green-500' : 'text-slate-500'} bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest`}>
        {trend}
      </span>
    </div>
    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-2">{label}</p>
    <p className="text-4xl font-display font-bold text-white tracking-tighter italic">{value}</p>
  </div>
);

export default AdminDashboard;
