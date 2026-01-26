import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Wishlist: React.FC = () => {
    const { wishlist, products, clearWishlist, toggleWishlist } = useApp();

    const likedProducts = products.filter(p => wishlist.includes(p.id));

    if (likedProducts.length === 0) {
        // ... (existing empty state remains same) ...
        return (
            <div className="max-w-7xl mx-auto px-6 py-40 text-center font-poppins">
                <div className="w-20 h-20 border border-stone-200 rounded-full flex items-center justify-center mx-auto mb-10 text-stone-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </div>
                <h2 className="text-4xl font-serif italic text-stone-800 mb-4">Your Boutique Wishlist is Empty</h2>
                <p className="text-stone-400 font-light mb-12 tracking-wide">Save your favorite signature harvests here for future selection.</p>
                <Link to="/shop" className="inline-block bg-stone-900 text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold hover:text-stone-900 transition-all shadow-xl">
                    Explore Boutique
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-[#FAF8F5] min-h-screen pt-48 pb-40 font-poppins">
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-20 text-center relative">
                    <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">Personal Curation</span>
                    <h1 className="text-5xl md:text-6xl font-serif italic text-stone-900 tracking-tight">Your Wishlist</h1>
                    <button
                        onClick={clearWishlist}
                        className="mt-8 text-[9px] font-black text-stone-300 hover:text-red-500 uppercase tracking-[0.3em] transition-colors border-b border-transparent hover:border-red-500/20 pb-1"
                    >
                        Clear Selection
                    </button>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                    {likedProducts.map(product => (
                        <div key={product.id} className="group flex flex-col items-center">
                            <ProductCard product={product} />
                            <button
                                onClick={() => toggleWishlist(product.id)}
                                className="mt-6 flex items-center gap-2 text-[10px] font-black text-stone-400 hover:text-[#801408] uppercase tracking-[0.3em] transition-all lg:opacity-0 group-hover:opacity-100 duration-500 group/remove"
                            >
                                <svg className="w-4 h-4 text-stone-300 group-hover/remove:text-[#801408] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                Discontinue
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
