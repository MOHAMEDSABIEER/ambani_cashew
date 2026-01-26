
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CONFIG } from '../data/constants';
import { useApp } from '../context/AppContext';

const WEIGHT_CONFIG: Record<string, { grams: number }> = {
  '50G': { grams: 50 },
  '100G': { grams: 100 },
  '250G': { grams: 250 },
  '500G': { grams: 500 },
  '1KG': { grams: 1000 },
  '50ML': { grams: 50 },
  '100ML': { grams: 100 },
  '500ML': { grams: 500 }
};

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWishlist } = useApp();
  const navigate = useNavigate();

  const isWishlisted = wishlist.includes(id || '');

  const product = products.find(p => p.id === id);
  const availableWeights = product?.weights.map(w => w.toUpperCase()) || ['250G'];
  const [selectedWeight, setSelectedWeight] = useState(availableWeights.includes('250G') ? '250G' : availableWeights[0]);
  const [activeTab, setActiveTab] = useState('Description');
  const [pincode, setPincode] = useState('');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center font-poppins">
        <div className="w-20 h-20 border border-stone-200 rounded-full flex items-center justify-center mx-auto mb-10 text-stone-300">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h2 className="text-4xl font-serif italic text-stone-800 mb-4">Masterpiece Not Found</h2>
        <p className="text-stone-400 font-light mb-12 tracking-wide">The signature harvest you are looking for is currently unavailable in the boutique archives.</p>
        <Link to="/shop" className="inline-block bg-stone-900 text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold hover:text-stone-900 transition-all shadow-xl">
          Back to Collections
        </Link>
      </div>
    );
  }

  const pricing = useMemo(() => {
    const config = WEIGHT_CONFIG[selectedWeight] || { grams: 250 };
    const weightFactor = config.grams / 1000;
    return Math.round(product.price * weightFactor);
  }, [product, selectedWeight]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Description':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <p className="text-stone-600 leading-relaxed text-base mb-8 italic">
              {product.description}
            </p>
            <ul className="space-y-2 text-stone-600 font-medium">
              {product.benefits.slice(0, 4).map((b, i) => (
                <li key={i}>- {b}</li>
              ))}
            </ul>
          </div>
        );
      case 'Benefits':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h4 className="font-bold text-stone-800 mb-4">Health Benefits:</h4>
            <p className="text-stone-600 mb-6">Our {product.category} variety offers a plethora of health benefits, incorporating them into your diet can help you with:</p>
            <ul className="space-y-2 text-stone-600">
              {product.benefits.map((benefit, i) => (
                <li key={i}>- {benefit}</li>
              ))}
            </ul>
          </div>
        );
      case 'Specifications':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-2xl">
            <div className="grid grid-cols-2 gap-y-4 text-sm border border-stone-100 rounded-2xl overflow-hidden">
              {Object.entries(product.specifications).map(([key, val]) => (
                <React.Fragment key={key}>
                  <div className="bg-stone-50 px-6 py-4 font-bold text-stone-700">{key}</div>
                  <div className="px-6 py-4 text-stone-600">{val}</div>
                </React.Fragment>
              ))}
              <div className="bg-stone-50 px-6 py-4 font-bold text-stone-700">Category</div>
              <div className="px-6 py-4 text-stone-600">{product.category}</div>
              <div className="bg-stone-50 px-6 py-4 font-bold text-stone-700">Packaging</div>
              <div className="px-6 py-4 text-stone-600">Boutique Nitrogen Flushed</div>
            </div>
          </div>
        );
      case 'Reviews':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h3 className="text-center text-2xl font-serif italic text-stone-800 mb-12">Customer Reviews</h3>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-16 mb-20 border-b border-stone-100 pb-16">
              <div className="text-center space-y-2">
                <div className="flex justify-center text-[#801408] mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                  ))}
                </div>
                <p className="text-sm font-bold text-stone-900">5.00 out of 5</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Based on {product.reviews.length} reviews ✅</p>
              </div>

              <div className="w-full max-w-xs space-y-1">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-4 text-[10px] font-bold text-stone-400">
                    <div className="flex gap-0.5 w-20">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-3 h-3 ${i < star ? 'text-[#801408] fill-current' : 'text-stone-200'}`} viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      ))}
                    </div>
                    <div className="flex-grow h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#801408]" style={{ width: star === 5 ? '100%' : '0%' }}></div>
                    </div>
                    <span>{star === 5 ? product.reviews.length : '0'}</span>
                  </div>
                ))}
              </div>

              <button className="bg-[#5D2222] text-white px-10 py-4 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-stone-900 transition-colors">
                Write a review
              </button>
            </div>

            <div className="space-y-12">
              {product.reviews.map((rev, i) => (
                <div key={i} className="space-y-4 pb-12 border-b border-stone-50 last:border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-stone-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      </div>
                      <span className="text-sm font-bold text-[#801408]">{rev.name}</span>
                    </div>
                    <span className="text-[10px] text-stone-300 font-bold uppercase tracking-widest">{rev.date}</span>
                  </div>
                  <div className="flex text-[#801408]">
                    {[...Array(rev.rating)].map((_, j) => (
                      <svg key={j} className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    ))}
                  </div>
                  <h5 className="font-bold text-stone-800">{rev.title}</h5>
                  <p className="text-sm text-stone-500">{rev.text}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'FAQ':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
            {product.faq.map((item, i) => (
              <div key={i} className="space-y-2">
                <h5 className="text-lg text-[#801408]">{i + 1}. {item.question}</h5>
                <p className="text-sm text-stone-500 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        );
      case 'Nutrition Info':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="max-w-md bg-stone-50 border border-stone-200 rounded-3xl p-8 shadow-sm">
              <h4 className="text-xl font-black uppercase tracking-widest mb-6 pb-4 border-b border-stone-200">Nutrition Facts</h4>
              <p className="text-xs text-stone-400 mb-6 uppercase font-bold tracking-widest">Typical value per 100g yield</p>
              <div className="space-y-4">
                {Object.entries(product.nutrients).map(([key, val], idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-stone-100 last:border-0 pb-2">
                    <span className="text-sm font-bold text-stone-600">{key}</span>
                    <span className="text-sm font-black text-stone-900">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen pt-48 pb-24 font-poppins">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20">
          <div className="relative aspect-[1.1/1] rounded-[2.5rem] overflow-hidden bg-stone-50 shadow-sm border border-stone-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 w-8 h-8 bg-stone-900/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            </div>
          </div>

          <div className="flex flex-col pt-4">
            <span className="text-stone-900 font-bold text-[13px] tracking-[0.4em] uppercase mb-4 block">{product.category}</span>
            <h1 className="text-5xl md:text-6xl font-serif text-stone-900 leading-[1.1] mb-6 tracking-tight">
              <span className="italic">{product.subcategory}</span> {product.name}
            </h1>
            <div className="mb-10"><span className="text-5xl font-black text-stone-900 tracking-tighter">{CONFIG.currency}{pricing}</span></div>
            <div className="space-y-6 mb-12">
              <h3 className="text-[11px] font-black text-stone-900 uppercase tracking-[0.2em]">Select Yield Weight</h3>
              <div className="flex flex-wrap gap-4">
                {availableWeights.map(w => (
                  <button key={w} onClick={() => setSelectedWeight(w)} className={`min-w-[70px] py-4 rounded-full text-[11px] font-black uppercase transition-all border ${selectedWeight === w ? 'bg-[#1A1A1A] text-white border-transparent' : 'bg-white text-stone-400 border-stone-200 hover:border-stone-400'}`}>
                    {w}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => addToCart({ ...product, price: pricing, selectedWeight, quantity: 1 })} className="flex-grow bg-[#1A1A1A] text-white py-6 px-10 rounded-full text-[11px] font-black uppercase tracking-[0.3em] hover:bg-stone-800 transition-all shadow-xl active:scale-95 mb-10">
                Add to Boutique Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-[72px] h-[72px] rounded-full border flex items-center justify-center transition-all ${isWishlisted ? 'bg-gold/10 border-gold text-gold shadow-inner' : 'bg-white border-stone-200 text-stone-400 hover:border-gold hover:text-gold'}`}
              >
                <svg className={`w-6 h-6 ${isWishlisted ? 'fill-current' : 'fill-none'}`} stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-y-8 mb-16 border-t border-stone-100 pt-16">
          <div className="flex items-center px-10 group"><div className="text-center space-y-3"><div className="w-12 h-12 mx-auto flex items-center justify-center"><svg className="w-10 h-10 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></div><p className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">Heart-Healthy</p></div></div>
          <div className="h-16 w-px bg-stone-200 hidden md:block"></div>
          <div className="flex items-center px-10 group"><div className="text-center space-y-3"><div className="w-12 h-12 mx-auto flex items-center justify-center"><svg className="w-10 h-10 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg></div><p className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">Gluten Free</p></div></div>
          <div className="h-16 w-px bg-stone-200 hidden md:block"></div>
          <div className="flex items-center px-10 group"><div className="text-center space-y-3"><div className="w-12 h-12 mx-auto flex items-center justify-center"><svg className="w-10 h-10 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div><p className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">Powerful Nutrition</p></div></div>
          <div className="h-16 w-px bg-stone-200 hidden md:block"></div>
          <div className="flex items-center px-10 group"><div className="text-center space-y-3"><div className="w-12 h-12 mx-auto flex items-center justify-center"><svg className="w-10 h-10 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg></div><p className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">Cholesterol Free</p></div></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16 bg-white p-8 border border-stone-200 rounded-2xl shadow-sm">
          <div className="flex w-full lg:max-w-lg border border-stone-800 rounded-lg overflow-hidden h-[54px]">
            <input type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="Enter Pincode to Check Service Availability" className="flex-grow px-6 text-sm focus:outline-none placeholder:text-stone-400" />
            <button className="bg-[#5D2222] text-white px-8 h-full text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:bg-stone-900 whitespace-nowrap">Check Now</button>
          </div>
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-stone-800 rounded-full flex items-center justify-center text-stone-800 font-bold text-xs italic">i</div>
              <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">Estimate delivery time</span>
            </div>
            <div className="text-[#801408] text-[11px] font-black uppercase tracking-[0.2em]">COD AVAILABLE</div>
          </div>
        </div>

        <div className="border-b border-stone-200 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-8">
            {['Description', 'Benefits', 'Specifications', 'Reviews', 'FAQ', 'Nutrition Info'].map((tab, idx) => (
              <React.Fragment key={tab}>
                <button onClick={() => setActiveTab(tab)} className={`text-base tracking-wide transition-all px-6 py-2.5 rounded-lg border ${activeTab === tab ? 'text-[#D13B3B] border-[#D13B3B]/20 bg-red-50/50 font-bold' : 'text-stone-800 hover:text-stone-500 border-transparent'}`}>
                  {tab}
                </button>
                {idx < 5 && <span className="text-stone-300 text-xl font-light hidden md:inline">|</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="min-h-[400px]">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
