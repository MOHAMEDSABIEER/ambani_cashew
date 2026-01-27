import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, CONFIG } from '../data/constants';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';

const Shop: React.FC = () => {
  const { products } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const queryParam = searchParams.get('q') || '';

  const [priceRange, setPriceRange] = useState(2000);
  const [sortBy, setSortBy] = useState('popular');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const SORT_OPTIONS = [
    { label: 'Signatures', value: 'popular' },
    { label: 'Price: Low to High', value: 'price-low' },
    { label: 'Price: High to Low', value: 'price-high' },
    { label: 'Rating', value: 'rating' }
  ];

  const setSelectedCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'all') params.delete('category');
    else params.set('category', cat);
    setSearchParams(params);
    setIsSidebarOpen(false);
  };

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label || 'Signatures';

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (categoryParam !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase());
    }
    if (queryParam) {
      const q = queryParam.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    result = result.filter(p => p.price <= priceRange);

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [categoryParam, priceRange, sortBy, products, queryParam]);

  return (
    <div className="max-w-[1500px] mx-auto px-6 md:px-12 pt-48 pb-40 font-poppins" onClick={() => setIsSortOpen(false)}>
      {/* ... (Mobile Sidebar/Drawer code remains same) ... */}
      {/* ... existing code ... */}
      <div className="lg:hidden fixed bottom-10 left-1/2 -translate-x-1/2 z-[80]">
        <button
          onClick={(e) => { e.stopPropagation(); setIsSidebarOpen(true); }}
          className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-white/10 active:scale-95 transition-all"
        >
          <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Curation Filters</span>
        </button>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-[110] lg:hidden">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" onClick={() => setIsSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl p-10 animate-in slide-in-from-left duration-500 rounded-r-[3rem]">
            <div className="flex justify-between items-center mb-12">
              <span className="text-gold text-[10px] font-black tracking-[0.5em] uppercase">Boutique Archives</span>
              <button onClick={() => setIsSidebarOpen(false)} className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center text-stone-400">✕</button>
            </div>

            <div className="space-y-12">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-stone-900">Collections</h3>
                <ul className="space-y-4">
                  <li>
                    <button onClick={() => setSelectedCategory('all')} className={`text-sm tracking-wide flex items-center w-full transition-all duration-300 ${categoryParam === 'all' ? 'text-[#8B4513] font-bold border-l-2 border-gold pl-4' : 'text-stone-400 pl-4'}`}>
                      Overview
                    </button>
                  </li>
                  {CATEGORIES.map(cat => (
                    <li key={cat.id}>
                      <button onClick={() => setSelectedCategory(cat.id)} className={`text-sm tracking-wide flex items-center w-full transition-all duration-300 ${categoryParam === cat.id ? 'text-[#8B4513] font-bold border-l-2 border-gold pl-4' : 'text-stone-400 pl-4'}`}>
                        {cat.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-6 text-stone-900">Investment Range</h3>
                <div className="flex justify-between mb-4">
                  <span className="text-[10px] font-bold text-stone-400">Up to</span>
                  <span className="text-xl font-serif italic text-[#8B4513]">{CONFIG.currency}{priceRange}</span>
                </div>
                <input type="range" min="200" max="2000" step="50" value={priceRange} onChange={(e) => setPriceRange(parseInt(e.target.value))} className="w-full accent-[#8B4513] bg-stone-100 h-2 rounded-full appearance-none cursor-pointer" />
              </div>
            </div>

            <button onClick={() => setIsSidebarOpen(false)} className="w-full mt-20 bg-[#1A1A1A] text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em]">Apply Selection</button>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-12 xl:gap-24">
        <aside className="hidden lg:block lg:w-64 xl:w-72 flex-shrink-0">
          <div className="sticky top-48 space-y-16">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-gold">Collections</h3>
              <ul className="space-y-4">
                <li>
                  <button onClick={() => setSelectedCategory('all')} className={`text-sm tracking-wide flex items-center w-full transition-all duration-300 ${categoryParam === 'all' ? 'text-[#8B4513] font-bold border-l-2 border-gold pl-3' : 'text-stone-400 hover:text-gold pl-3'}`}>
                    Overview
                  </button>
                </li>
                {CATEGORIES.map(cat => (
                  <li key={cat.id}>
                    <button onClick={() => setSelectedCategory(cat.id)} className={`text-sm tracking-wide flex items-center w-full transition-all duration-300 ${categoryParam === cat.id ? 'text-[#8B4513] font-bold border-l-2 border-gold pl-3' : 'text-stone-400 hover:text-gold pl-3'}`}>
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-gold">Investment ({CONFIG.currency}{priceRange})</h3>
              <input type="range" min="200" max="2000" step="50" value={priceRange} onChange={(e) => setPriceRange(parseInt(e.target.value))} className="w-full accent-[#8B4513] bg-stone-100 h-1.5 rounded-full appearance-none cursor-pointer" />
            </div>
          </div>
        </aside>

        <main className="flex-grow">
          <div className="flex items-center justify-between mb-16 px-2">
            <p className="text-stone-400 text-[9px] uppercase tracking-[0.4em] font-black">
              SHOWING <span className="text-stone-900 font-bold">{filteredProducts.length}</span> CURATED ITEMS
            </p>

            {/* Custom Boutique Sort Selector */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setIsSortOpen(!isSortOpen); }}
                className="group flex items-center gap-3 border-b border-stone-200 pb-2 transition-all hover:border-gold"
              >
                <span className="text-sm font-serif italic text-stone-800">{currentSortLabel}</span>
                <svg className={`w-4 h-4 text-stone-400 transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </button>

              {isSortOpen && (
                <div className="absolute right-0 top-full mt-4 w-48 bg-white shadow-2xl rounded-2xl p-3 z-[90] border border-stone-100 animate-in fade-in zoom-in-95 duration-200">
                  {SORT_OPTIONS.map(option => (
                    <button
                      key={option.value}
                      onClick={() => { setSortBy(option.value); setIsSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-colors ${sortBy === option.value ? 'bg-[#8B4513] text-white' : 'text-stone-500 hover:bg-stone-50 hover:text-gold'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-24">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))
            ) : (
              <div className="col-span-full py-40 text-center bg-stone-50 rounded-[3rem] border border-dashed border-stone-200">
                <h3 className="text-xl font-serif italic text-stone-800">No results found</h3>
                <p className="text-stone-400 text-xs mt-2">Adjust your filters to see more.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Shop;
