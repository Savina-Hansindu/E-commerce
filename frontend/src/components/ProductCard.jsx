import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden hover:border-primary/30 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
        />

        {/* Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/product/${product.id}`}
            className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-primary transition-all duration-300 hover:-translate-y-1"
          >
            <Eye size={20} />
          </Link>
          <button
            onClick={() => addToCart(product, 1)}
            className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-primary transition-all duration-300 hover:-translate-y-1"
          >
            <ShoppingCart size={20} />
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              New
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex justify-between items-start mb-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            {product.category?.name || product.category || 'Gear'}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-yellow-500 fill-yellow-500" />
            <span className="text-[10px] font-bold text-slate-300">{product.averageRating || '4.8'}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors mb-4 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-black text-white">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm font-bold text-slate-600 line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
