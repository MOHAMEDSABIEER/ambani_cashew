
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { CONFIG } from '../data/constants';

const HERO_SLIDES = [
  {
    title: "Snacking, The Healthy Upgrade",
    quote: "Redefining the art of snacking with purity and tradition.",
    bg: "bg-[#800000]",
    textColor: "text-white",
    buttonBg: "bg-white text-[#800000]",
    image: "images/downloadfile.webp",
  },
  {
    title: "Crispy by Nature, Healthy by Heart",
    quote: "Sourced from private estates, curated for the discerning palate.",
    bg: "bg-gradient-to-r from-[#FAF8F5] to-[#F5E6D3]",
    textColor: "text-stone-900",
    buttonBg: "bg-[#800000] text-white",
    image: "images/protein-dry-fruits.jpg",
  },
  {
    title: "The Gold Standard of Royal Harvest",
    quote: "Every nut is a masterpiece of nutrition and heritage.",
    bg: "bg-[#1A1A1A]",
    textColor: "text-white",
    buttonBg: "bg-white text-stone-900",
    image: "images/pexels-polina-tankilevitch-3872425.jpg",
  }
];

const SIGNATURE_COLLECTIONS = [
  { name: 'Cashew', label: 'Buy Cashew', img: 'images/download (8).jpg', decor: '🥜' },
  { name: 'Pistachio', label: 'Buy Pistachio', img: 'images/images (1).jpg', decor: '🟢' },
  { name: 'Dates', label: 'Buy Dates', img: 'images/download (3).jpg', decor: '🌴' },
  { name: 'Walnut', label: 'Buy Walnut', img: 'images/download (4).jpg', decor: '🌰' },
  { name: 'Black Kismis', label: 'Buy Black Kismis', img: 'images/download (5).jpg', decor: '🍇' },
  { name: 'Fig', label: 'Buy Fig', img: 'images/65fe6981653de-66768b0094d58.jpg', decor: '🍂' },
  { name: 'Amla', label: 'Buy Amla', img: 'images/download (6).jpg', decor: '🌿' },
  { name: 'Kollu', label: 'Buy Kollu', img: 'images/download (9).jpg', decor: '🌾' },
  { name: 'Health Mix', label: 'Buy Health Mix', img: 'images/download (10).jpg', decor: '🥣' },
];

const BRANDS = [
  { name: 'Almond', color: 'bg-[#917268]', image: 'images/download (7).jpg', productId: 'almonds-california-plain' },
  { name: 'Cashew', color: 'bg-[#1E6B7B]', image: 'images/download (8).jpg' },
  { name: 'Pistachio', color: 'bg-[#7E856D]', image: 'images/images (1).jpg' },
  { name: 'Dates', color: 'bg-[#B4845C]', image: 'images/download (3).jpg' },
  { name: 'Walnut', color: 'bg-[#80213E]', image: 'images/download (4).jpg' },
];

const Home: React.FC = () => {
  const { products } = useApp();
  const navigate = useNavigate();
  const [heroIndex, setHeroIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#FFFDD0] overflow-x-hidden pt-[110px]">
      {/* SECTION 1: HERO SLIDER */}
      <section className="px-6 py-4">
        <div className="max-w-[1440px] mx-auto overflow-hidden rounded-[30px] md:rounded-[50px] shadow-2xl relative h-[450px] md:h-[620px] bg-[#8B4513]">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 flex items-center ${idx === 0 ? 'bg-gradient-to-r from-[#8B4513] to-[#A0522D]' : idx === 1 ? 'bg-[#FFFDD0]' : 'bg-[#2F150A]'} ${idx === heroIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              <div className="container mx-auto px-12 md:px-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={`space-y-6 md:space-y-10 animate-in fade-in slide-in-from-left-12 duration-1000 ${idx === 1 ? 'text-[#8B4513]' : 'text-[#FFFDD0]'}`}>
                  <h1 className="text-5xl md:text-[80px] font-black leading-[1] tracking-tighter">
                    {slide.title.split(',').map((part, i) => (
                      <React.Fragment key={i}>
                        {part}{i === 0 && slide.title.includes(',') && <br />}
                      </React.Fragment>
                    ))}
                  </h1>

                  <p className="text-xl md:text-2xl font-medium opacity-90 max-w-lg leading-relaxed">
                    {slide.quote}
                  </p>

                  <div className="flex gap-4 pt-6 relative z-30">
                    <button
                      onClick={() => navigate('/shop')}
                      className={`${idx === 1 ? 'bg-[#8B4513] text-[#FFFDD0] hover:bg-[#6B3410]' : 'bg-[#DAA520] text-[#8B4513] hover:bg-[#B8860B] hover:text-white'} px-12 py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all active:scale-95`}
                    >
                      Shop Now
                    </button>
                    <button
                      onClick={() => navigate('/about')}
                      className={`hidden sm:block border px-8 py-5 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors ${idx === 1 ? 'border-[#8B4513]/20 text-[#8B4513]' : 'border-[#FFFDD0]/30 text-[#FFFDD0]'}`}
                    >
                      Our Story
                    </button>
                  </div>
                </div>

                <div className="hidden lg:flex justify-center relative">
                  <div className={`relative w-full max-w-lg aspect-[4/3] rounded-[40px] p-6 shadow-2xl transition-all duration-1000 ${idx === heroIndex ? 'rotate-[-3deg] scale-100 translate-y-0' : 'rotate-0 scale-95 translate-y-4'}`}>
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-[40px]"></div>
                    <div className="relative w-full h-full rounded-[30px] overflow-hidden border-8 border-[#FFFDD0]/90 shadow-2xl">
                      <img src={slide.image} className="w-full h-full object-cover" alt="Elite Sourcing" />
                    </div>
                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#DAA520] rounded-full flex items-center justify-center text-[#8B4513] shadow-lg animate-pulse border-4 border-[#FFFDD0]">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-12 right-12 md:right-24 z-30 flex items-center space-x-10">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setHeroIndex(idx)}
                className="group flex flex-col items-start gap-2 transition-all"
              >
                <span className={`text-[10px] font-black tracking-[0.3em] transition-colors ${idx === heroIndex ? 'text-[#DAA520]' : 'text-[#D2B48C]/50'}`}>
                  0{idx + 1}
                </span>
                <div className={`h-[2px] transition-all duration-700 ease-out ${idx === heroIndex ? 'w-16 bg-[#DAA520]' : 'w-6 bg-[#D2B48C]/30 group-hover:bg-[#DAA520]/50'}`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: VARIETIES SLIDER */}
      <section className="py-20 px-6">
        <div className="max-w-[1440px] mx-auto relative group">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-[#8B4513]">Our Signature Range</h2>
            <div className="flex space-x-4">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full border border-[#D2B48C] flex items-center justify-center text-[#8B4513] hover:bg-[#8B4513] hover:text-[#FFFDD0] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full border border-[#D2B48C] flex items-center justify-center text-[#8B4513] hover:bg-[#8B4513] hover:text-[#FFFDD0] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
          <div
            ref={scrollRef}
            className="flex space-x-8 overflow-x-auto no-scrollbar pb-8 scroll-smooth"
          >
            {BRANDS.map((brand) => (
              <div
                key={brand.name}
                onClick={() => {
                  if ((brand as any).productId) {
                    navigate(`/product/${(brand as any).productId}`);
                  } else {
                    navigate(`/shop?category=${brand.name}`);
                  }
                }}
                className={`flex-shrink-0 w-64 h-80 bg-gradient-to-br from-[#8B4513] to-[#6B3410] rounded-[30px] p-8 flex flex-col items-center justify-between cursor-pointer group shadow-lg hover:shadow-2xl hover:scale-[1.05] hover:rotate-1 transition-all duration-500 border border-[#DAA520]/20`}
              >
                <div className="w-40 h-40 rounded-full p-2 bg-[#FFFDD0]/10 backdrop-blur-sm group-hover:bg-[#DAA520] transition-colors duration-500">
                  <img src={brand.image} className="w-full h-full object-cover rounded-full shadow-inner" alt={brand.name} />
                </div>
                <h3 className="text-[#FFFDD0] text-xl font-bold tracking-widest">{brand.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TOP SELLING PRODUCTS */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#FFFDD0] to-[#F5F5DC]">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-4xl font-black text-[#8B4513] text-center mb-4">Top Selling Products</h2>
          <div className="w-24 h-1 bg-[#DAA520] mx-auto mb-16 rounded-full"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SIGNATURE HARVEST GALLERY */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="text-5xl font-serif italic text-[#8B4513] mb-20 tracking-tight">Shop by Dryfruits</h2>
          <div className="flex overflow-x-auto no-scrollbar justify-start lg:justify-center items-center gap-10 lg:gap-16 px-8 pb-10">
            {SIGNATURE_COLLECTIONS.map((item) => (
              <div
                key={item.name}
                onClick={() => navigate(`/shop?category=${item.name}`)}
                className="group flex flex-col items-center space-y-6 cursor-pointer flex-shrink-0 relative"
              >
                <div className="relative w-36 h-36 md:w-44 md:h-44">
                  {/* Background Decor Graphic */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-700 group-hover:scale-[1.8] group-hover:rotate-45 opacity-0 group-hover:opacity-20 text-[#DAA520]">
                    <span className="text-9xl filter blur-sm select-none">{item.decor}</span>
                  </div>

                  {/* Orbit Animation Circle */}
                  <div className="absolute inset-[-10px] rounded-full border border-dashed border-[#DAA520]/0 group-hover:border-[#DAA520]/50 group-hover:animate-[spin_10s_linear_infinite] transition-all duration-700" />

                  <div className="relative w-full h-full rounded-full border-4 border-[#FFFDD0] p-1 bg-white shadow-xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(218,165,32,0.3)] group-hover:-translate-y-4 group-hover:border-[#DAA520]">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover rounded-full transition-transform duration-1000 group-hover:scale-110" />
                  </div>

                  {/* Float Label */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#8B4513] text-[#FFFDD0] text-[8px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-500 shadow-lg whitespace-nowrap">
                    Explore
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-[#A0522D]/60 group-hover:text-[#8B4513] transition-colors duration-300">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: TRUST BAR */}
      <section className="py-20 px-6 bg-[#8B4513]">
        <div className="max-w-[1440px] mx-auto bg-[#FFFDD0] rounded-[40px] p-12 flex flex-wrap justify-center gap-x-24 gap-y-12 items-center text-[#8B4513] shadow-2xl relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#DAA520] via-[#8B4513] to-[#DAA520]"></div>

          <div className="flex items-center space-x-6 group cursor-default z-10">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md group-hover:bg-[#DAA520] group-hover:text-white group-hover:rotate-12 transition-all duration-500 text-[#8B4513]">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div>
              <h4 className="font-black text-base uppercase tracking-widest">Free Shipping</h4>
              <p className="text-[10px] text-[#A0522D] font-bold uppercase mt-1">On Orders Above {CONFIG.currency}1499</p>
            </div>
          </div>
          <div className="flex items-center space-x-6 group cursor-default z-10">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md group-hover:bg-[#DAA520] group-hover:text-white group-hover:-rotate-12 transition-all duration-500 text-[#8B4513]">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" /></svg>
            </div>
            <div>
              <h4 className="font-black text-base uppercase tracking-widest">Pay On Delivery</h4>
              <p className="text-[10px] text-[#A0522D] font-bold uppercase mt-1">Secure Cash Transactions</p>
            </div>
          </div>
          <div className="flex items-center space-x-6 group cursor-default z-10">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md group-hover:bg-[#DAA520] group-hover:text-white group-hover:scale-110 transition-all duration-500 text-[#8B4513]">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4" /></svg>
            </div>
            <div>
              <h4 className="font-black text-base uppercase tracking-widest">100% Quality</h4>
              <p className="text-[10px] text-[#A0522D] font-bold uppercase mt-1">Premium Grading Guaranteed</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
