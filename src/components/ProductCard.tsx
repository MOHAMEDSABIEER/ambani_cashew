import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { CONFIG } from '../data/constants';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const navigate = useNavigate();
  const isWishlisted = wishlist.includes(product.id);

  // Pricing configuration for the initial card view
  const displayWeightToken = product.weights[0].toUpperCase();
  const getWeightGrams = (token: string) => {
    if (token.includes('KG')) return 1000;
    return parseInt(token) || 1000;
  };

  const initialPricing = useMemo(() => {
    const grams = getWeightGrams(displayWeightToken);
    return Math.round(product.price * (grams / 1000));
  }, [product.price, displayWeightToken]);

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCartAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...product,
      price: initialPricing,
      selectedWeight: displayWeightToken,
      quantity: 1
    });
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="boutique-card group/main relative touch-manipulation cursor-pointer will-change-transform"
    >
      <div className="boutique-card-inner">
        {/* FRONT: ELEGANT HARVEST PRESENTATION */}
        <div className="card-face card-face-front group">
          <div className="flex flex-col h-full">
            <div className="relative h-[65%] overflow-hidden bg-stone-50">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6 bg-[#DAA520] text-[#0A0A0A] text-[9px] font-black px-4 py-1.5 rounded-full shadow-lg uppercase tracking-[0.2em] transform -translate-x-2 group-hover:translate-x-0 transition-transform duration-500">
                Signature
              </div>
              <button
                onClick={handleWishlistToggle}
                className={`absolute top-6 right-6 p-2.5 rounded-full backdrop-blur-md transition-all duration-500 z-30 ${isWishlisted ? 'bg-[#DAA520] text-white shadow-[#DAA520]/40 shadow-xl' : 'bg-white/80 text-[#8B4513] hover:bg-[#8B4513] hover:text-white shadow-lg'}`}
              >
                <svg className={`w-5 h-5 ${isWishlisted ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
              </button>
            </div>

            <div className="flex-grow p-8 bg-white flex flex-col justify-center text-center">
              <span className="text-[10px] font-bold text-[#DAA520] tracking-[0.5em] uppercase mb-4 block opacity-60">Estate Yield</span>
              <h3 className="text-2xl font-serif italic text-stone-900 leading-tight mb-2">{product.name}</h3>
              <p className="text-[10px] text-[#8B4513] font-bold uppercase tracking-widest">{product.subcategory}</p>
              <p className="hidden md:block text-[9px] font-bold text-stone-300 uppercase tracking-[0.3em] mt-4">Hover for Insights ✦</p>
              <p className="md:hidden text-[10px] font-black text-[#8B4513] uppercase tracking-[0.2em] mt-4 border-t border-stone-50 pt-4">View Signature Details</p>
            </div>
          </div>
        </div>

        {/* BACK: TECHNICAL INSIGHTS (Maintained for Desktop Hover) */}
        <div className="card-face card-face-back hidden md:flex">
          <div className="back-inner-content">
            {/* Animated Ambiance */}
            <div className="circle-deco w-40 h-40 bg-[#DAA520]/10 -top-20 -right-20" />
            <div className="circle-deco w-24 h-24 bg-[#8B4513]/20 bottom-32 -left-12" style={{ animationDelay: '-1.5s' }} />

            {/* Mirror Wishlist Toggle for the Back Face */}
            <button
              onClick={handleWishlistToggle}
              className={`absolute top-6 right-6 p-2.5 rounded-full backdrop-blur-md transition-all duration-500 z-30 ${isWishlisted ? 'bg-[#DAA520] text-white shadow-[#DAA520]/40 shadow-xl' : 'bg-white/10 text-white/40 hover:bg-white/20 hover:text-white border border-white/5'}`}
            >
              <svg className={`w-5 h-5 ${isWishlisted ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
            </button>

            <div className="z-20 text-center pt-4">
              <span className="text-[9px] font-black text-[#DAA520] tracking-[0.6em] uppercase mb-8 block">Ambani Products</span>
              <h4 className="text-3xl font-serif italic text-white mb-2 leading-tight">{product.subcategory}</h4>
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.2em] mb-12">Nitrogen Flushed • Premium Grade</p>
            </div>

            <div className="boutique-glass-panel relative z-20">
              <div className="text-center mb-10">
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-4xl font-serif italic text-white">{CONFIG.currency}{initialPricing}</span>
                  <span className="text-[10px] font-bold text-[#DAA520] uppercase tracking-widest">/ {displayWeightToken}</span>
                </div>
                <p className="text-[9px] text-stone-500 font-medium uppercase tracking-widest border-t border-white/5 pt-3 mt-3 inline-block">Direct Estate Value</p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleAddToCartAction}
                  className="w-full bg-[#DAA520] text-[#0A0A0A] py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:scale-105 transition-all shadow-[0_15px_30px_rgba(218,165,32,0.3)] active:scale-95"
                >
                  Acquire Yield
                </button>
                <div
                  className="block w-full border border-white/10 py-4 rounded-2xl text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 transition-all text-center tracking-widest"
                >
                  View
                </div>
              </div>
            </div>

            <p className="mt-8 text-center text-[8px] text-stone-600 font-bold uppercase tracking-[0.3em] opacity-40">Ambani Proprietary Harvest</p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProductCard;
