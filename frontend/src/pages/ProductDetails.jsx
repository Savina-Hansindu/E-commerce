import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw, ChevronLeft, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productService } from '../services/api';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productService.getById(id);
        const data = response.data;
        // Ensure images is an array
        if (data.imageUrl && (!data.images || data.images.length === 0)) {
          data.images = [data.imageUrl];
        }
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-[#080808] min-h-screen pt-40 flex flex-col items-center">
        <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-8"></div>
        <p className="text-sm font-bold uppercase tracking-[0.4em] text-slate-500 animate-pulse">Syncing Gear...</p>
      </div>
    );
  }

  if (!product) return (
    <div className="bg-[#080808] min-h-screen pt-40 text-center">
      <h2 className="text-4xl font-display font-bold text-white mb-6">Product Disappeared</h2>
      <Link to="/products" className="btn-premium">Back to Shop</Link>
    </div>
  );

  return (
    <div className="bg-[#080808] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="container mx-auto">
        {/* Breadcrumbs */}
        <Link to="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-12 group">
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Equipment
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Gallery */}
          <div className="space-y-8">
            <motion.div
              layoutId="product-image"
              className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02]"
            >
              <img
                src={product.images && product.images.length > 0 ? product.images[selectedImage] : (product.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff')}
                alt={product.name}
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
              {product.discount && (
                <div className="absolute top-8 left-8 bg-primary text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                  -{product.discount}% OFF
                </div>
              )}
            </motion.div>

            <div className="grid grid-cols-4 gap-4">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary' : 'border-white/5 opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-10">
              <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest mb-6">
                {product.category?.name || product.category || 'Professional Gear'}
              </span>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-white tracking-tighter uppercase italic leading-[0.9] mb-8">
                {product.name}
              </h1>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.averageRating || 4.5) ? "currentColor" : "none"} />
                  ))}
                  <span className="ml-2 text-sm font-bold text-white">{product.averageRating || '4.8'}</span>
                </div>
                <div className="h-4 w-[1px] bg-white/10"></div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{product.reviews || '120'} Reviews</span>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-5xl font-black text-white">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-xl font-bold text-slate-600 line-through">${product.oldPrice}</span>
                )}
              </div>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                {product.description || "Engineered for excellence, this gear provides the ultimate advantage in performance and durability. Tested by professionals, built for champions."}
              </p>
            </div>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, quantity)}
                  className="btn-premium flex-1 flex items-center justify-center gap-3 py-5"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>

              <button className="w-full btn-secondary py-5 uppercase tracking-[0.2em] font-black italic">
                Secure Checkout
              </button>
            </div>

            {/* Features Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5">
              {[
                { icon: Shield, title: "Pro Warranty", desc: "2 Year Coverage" },
                { icon: Truck, title: "Fast Drop", desc: "48h Delivery" },
                { icon: RotateCcw, title: "Zero Risk", desc: "30 Day Return" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-1">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">{item.title}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
