import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#080808] min-h-screen pt-40 flex flex-col items-center px-6">
        <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 mb-8">
          <ShoppingBag size={64} className="text-slate-700" />
        </div>
        <h2 className="text-3xl font-display font-bold text-white mb-4 uppercase italic">Your bag is empty</h2>
        <p className="text-slate-500 mb-10 max-w-xs text-center">Looks like you haven't added any elite gear to your collection yet.</p>
        <Link to="/products" className="btn-premium">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center gap-4 mb-16">
          <h1 className="text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter uppercase italic">
            YOUR <span className="text-gradient">BAG.</span>
          </h1>
          <span className="bg-white/5 px-4 py-2 rounded-full text-xs font-bold text-slate-400 border border-white/5">
            {cartItems.length} Items
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence>
              {cartItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative flex flex-col sm:flex-row gap-8 p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:border-white/10 transition-colors"
                >
                  <div className="w-full sm:w-40 aspect-square rounded-3xl overflow-hidden border border-white/5 bg-white/5">
                    <img src={item.imageUrl || item.images?.[0]} alt={item.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{item.name}</h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-600 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">{item.category?.name || item.category || 'Gear'}</p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-4 py-2 hover:bg-white/10 text-slate-400 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-white text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-4 py-2 hover:bg-white/10 text-slate-400 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="text-2xl font-black text-white">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mt-8 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Continue Shopping
            </Link>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[3rem] p-10">
              <h3 className="text-2xl font-display font-bold text-white mb-8 uppercase italic border-b border-white/5 pb-6">Summary</h3>

              <div className="space-y-6 mb-10">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-white font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Shipping</span>
                  <span className="text-primary font-bold uppercase tracking-widest text-[10px]">Free Express</span>
                </div>
                <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                  <span className="text-lg font-bold text-white uppercase italic">Total</span>
                  <span className="text-3xl font-black text-primary">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-premium w-full flex items-center justify-center py-5 uppercase font-black italic tracking-wider">
                Proceed to Checkout
              </Link>

              <p className="text-[10px] text-slate-600 mt-6 text-center uppercase tracking-widest font-medium">
                Complimentary shipping on all pro orders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
