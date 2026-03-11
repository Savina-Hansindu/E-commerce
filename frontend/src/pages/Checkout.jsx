import { ShieldCheck, Truck, CreditCard, ChevronLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

import { useToast } from '../context/ToastContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { addToast } = useToast();

  const handleCheckout = () => {
    addToast('Order successfully placed! SportsX elite gear is on the way.', 'success');
    clearCart();
  };

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto max-w-7xl">
        <Link to="/cart" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-12 group">
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Review Bag
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-7 space-y-16">
            <section>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                  <Truck className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-display font-bold text-white uppercase italic">Shipment</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="First Name" placeholder="John" />
                <InputGroup label="Last Name" placeholder="Doe" />
                <div className="md:col-span-2">
                  <InputGroup label="Delivery Address" placeholder="123 Elite Street, Champions Way" />
                </div>
                <InputGroup label="City" placeholder="Los Angeles" />
                <InputGroup label="Postcode" placeholder="90210" />
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center">
                  <CreditCard className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-display font-bold text-white uppercase italic">Payment</h2>
              </div>

              <div className="space-y-4">
                <PaymentOption
                  title="Secure Credit Card"
                  desc="Visa, Mastercard, Amex"
                  active={true}
                  icon={Lock}
                />
                <PaymentOption
                  title="PayPal Elite"
                  desc="Fast & Secure checkout"
                  active={false}
                />
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-12 rounded-[3.5rem] relative overflow-hidden">
              {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

              <h3 className="text-2xl font-display font-bold text-white mb-10 uppercase italic border-b border-white/5 pb-6">Order Overview</h3>

              <div className="space-y-6 mb-12">
                <div className="max-h-60 overflow-y-auto pr-4 space-y-6 custom-scrollbar">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                        <img src={item.imageUrl || item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-bold text-white uppercase line-clamp-1">{item.name}</h4>
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">QTY: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-white">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/5 space-y-4">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                    <span>Shipping</span>
                    <span className="text-primary italic">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                    <span className="text-lg font-display font-bold text-white uppercase italic">Total Due</span>
                    <span className="text-4xl font-black text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="btn-premium w-full py-6 text-lg uppercase font-black italic tracking-widest shadow-2xl shadow-primary/20"
              >
                Seal the Deal
              </button>

              <div className="mt-10 flex items-center justify-center gap-4 py-4 px-6 bg-white/5 rounded-2xl border border-white/5 border-dashed">
                <ShieldCheck className="text-primary" size={24} />
                <div className="text-left">
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">End-to-End Encrypted</p>
                  <p className="text-[8px] text-slate-500 uppercase font-medium">Your data is secured by SportsX Labs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InputGroup = ({ label, placeholder }) => (
  <div className="flex flex-col gap-3">
    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-2">{label}</label>
    <input
      placeholder={placeholder}
      className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium placeholder:text-slate-700"
    />
  </div>
);

const PaymentOption = ({ title, desc, active, icon: Icon }) => (
  <div className={`p-6 rounded-3xl border transition-all cursor-pointer flex items-center justify-between group ${active ? 'bg-primary/5 border-primary shadow-lg shadow-primary/5' : 'bg-white/5 border-white/5 border-white/10 opacity-60 hover:opacity-100'}`}>
    <div className="flex items-center gap-5">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${active ? 'bg-primary text-white' : 'bg-white/5 text-slate-500'}`}>
        {Icon ? <Icon size={20} /> : <div className="w-5 h-5 border-2 border-current rounded-full" />}
      </div>
      <div>
        <h4 className="text-sm font-bold text-white uppercase tracking-wider">{title}</h4>
        <p className="text-[10px] text-slate-500 font-medium">{desc}</p>
      </div>
    </div>
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? 'border-primary' : 'border-slate-800'}`}>
      {active && <div className="w-3 h-3 bg-primary rounded-full" />}
    </div>
  </div>
);

export default Checkout;
