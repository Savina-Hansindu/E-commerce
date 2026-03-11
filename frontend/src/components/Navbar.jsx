import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="glass-nav rounded-2xl px-6 py-3 flex justify-between items-center shadow-2xl shadow-black/20">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2">
            <div className="bg-primary/20 p-2 rounded-xl group-hover:bg-primary/30 transition-colors">
              <Zap className="text-primary" size={24} />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">
              Sports<span className="text-primary italic">X</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex gap-10 items-center">
            {[
              { name: 'Home', path: '/' },
              { name: 'Categories', path: '/categories' },
              { name: 'Trending', path: '/trending' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <button className="text-slate-400 hover:text-white transition-colors hidden sm:block">
              <Search size={20} />
            </button>

            <Link to="/cart" className="relative group">
              <div className="bg-white/5 p-2 rounded-xl group-hover:bg-white/10 transition-colors text-slate-400 group-hover:text-white">
                <ShoppingCart size={20} />
              </div>
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-[#080808]">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>

            <div className="h-6 w-[1px] bg-white/10 mx-1 hidden sm:block"></div>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex flex-col items-end">
                  <span className="text-xs text-slate-400">Welcome,</span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{user.username}</span>
                </div>
                <button
                  onClick={logout}
                  className="bg-white/5 hover:bg-red-500/20 p-2 rounded-xl transition-all duration-300 text-slate-400 hover:text-red-500"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-premium py-2 px-5 text-sm">
                Sign In
              </Link>
            )}

            <button className="md:hidden text-slate-400 hover:text-white">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
