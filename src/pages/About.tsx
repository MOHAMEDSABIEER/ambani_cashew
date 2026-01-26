
import React from 'react';
import { CONFIG } from '../data/constants';

const About: React.FC = () => {
  return (
    <div className="space-y-0 pb-0 bg-white">
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <img src="images/about-hero.jpg" className="w-full h-full object-cover scale-105" alt="Ambani Heritage" />
          {/* Enhanced Midnight Overlay for maximum text legibility */}
          <div className="absolute inset-0 bg-[#0A0A0A]/40 backdrop-brightness-75"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/30"></div>
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl animate-in fade-in zoom-in-95 duration-1000">
          <div className="flex justify-center mb-6">
            <span className="text-4xl drop-shadow-[0_0_20px_rgba(218,165,32,0.6)]">✨</span>
          </div>
          <h1 className="text-6xl md:text-[100px] font-serif italic font-black text-white leading-[0.9] mb-12 drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
            Purity & Taste <br />
            <span className="text-[#DAA520] not-italic drop-shadow-none">In Every Nut</span>
          </h1>

          <div className="inline-block bg-stone-900/60 backdrop-blur-xl border border-white/20 px-12 py-5 rounded-full shadow-2xl">
            <p className="text-white text-xs md:text-sm font-black tracking-[0.4em] uppercase">
              India's Premium Selection Since 1999
            </p>
          </div>

          <div className="mt-10 flex justify-center opacity-80 scale-150">
            <span className="text-[#8B0000]">✨</span>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="inline-flex items-center space-x-3 bg-gold/10 px-4 py-2 rounded-full border border-gold/20">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.4em]">Our Story</span>
            <span className="text-sm">🍃</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-stone-900 leading-[1.1] font-serif">
            Crafting the <br />
            <span className="italic text-[#8B4513]">Ultimate Crunch</span> 🥜
          </h2>
          <div className="space-y-8 text-stone-600 text-lg md:text-xl font-medium leading-relaxed border-l-4 border-[#DAA520] pl-10">
            <p>From the colossal **W180 Cashews** (The King of Nuts 👑) to our perfectly graded **W320s**, quality is our fundamental promise. We don't just sell cashews; we deliver a legacy of buttery satisfaction.</p>
            <p>Our journey spans from the sundrenched estates where we procure the finest yields, to your table where our **Golden Flame** and **Pepper Salted** varieties ignite a savory revolution 🔥🧂.</p>
            <p>Whether it's the natural sweetness of our **Seeded Dates** and **Figs** 🍯, or the immunity-boosting power of our processed **Amla** and **Walnuts**, every bite is a step towards a healthier you 🌿💪.</p>
          </div>
        </div>
        <div className="relative group">
          <div className="aspect-[4/5] overflow-hidden rounded-[40px] shadow-2xl">
            <img src="images/elite-selection.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" alt="Elite Selection" />
          </div>
          <div className="absolute -bottom-10 -left-10 w-72 bg-[#8B4513] p-10 rounded-3xl shadow-2xl border border-gold/30">
            <p className="text-gold text-6xl font-serif italic mb-4">🏆</p>
            <h4 className="text-white text-xl font-bold mb-2">99.9% Purity</h4>
            <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] leading-relaxed">Each batch is scientifically sorted and hand-inspected for perfection.</p>
          </div>
        </div>
      </section>

      {/* Wellness Section (Knowledge Based) */}
      <section className="bg-[#FAF9F6] py-32 border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <span className="text-[#DAA520] text-[10px] font-black tracking-[0.5em] uppercase mb-4 block">The Science of Nutrition</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-[#8B4513]">Modern Wellness Meet Tradition 🧪🌿</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                title: "Immuno-Boost 🛡️",
                desc: "Our 'Ambani Immuno Mix' is a scientific blend designed to fortify your natural defenses using premium nut extracts.",
                icon: "🧬"
              },
              {
                title: "Power Energy ⚡",
                desc: "The 'Ambani Power Mix' combines the high-octane energy of almonds and cashews for the ultimate pre-workout fuel.",
                icon: "🔥"
              },
              {
                title: "Pure Cashew Milk 🥛",
                desc: "Lactose-free, nutrient-dense, and incredibly creamy—our cashew milk is a plant-based miracle for modern diets.",
                icon: "🌱"
              }
            ].map((item) => (
              <div key={item.title} className="bg-white p-12 rounded-[32px] border border-stone-200 hover:border-gold transition-all hover:shadow-xl group">
                <div className="text-5xl mb-8 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">{item.title}</h3>
                <p className="text-stone-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-obsidian text-white py-48 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full"></div>
        <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-24 relative z-10">
          <div className="space-y-8">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em]">01. Sourcing 🌍</span>
            <h3 className="text-4xl font-serif italic">Global Quality</h3>
            <p className="text-stone-400 leading-relaxed font-light">From the lush groves of Tanzania to the best local Indian harvests, we procure only the 'Jumbo' kernels and highest nut-grades to ensure every pack is a delight.</p>
          </div>
          <div className="space-y-8">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em]">02. Precision 🔬</span>
            <h3 className="text-4xl font-serif italic">Lab-Tested Purity</h3>
            <p className="text-stone-400 leading-relaxed font-light">We use advanced sorting technology to eliminate aflatoxins and impurities, delivering products that are safe, healthy, and crunchy beyond standard benchmarks.</p>
          </div>
          <div className="space-y-8">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em]">03. Legacy 🎁</span>
            <h3 className="text-4xl font-serif italic">Bespoke Gifting</h3>
            <p className="text-stone-400 leading-relaxed font-light">Transform your celebrations with our 'Ambani Gift Packs'. Perfectly curated for weddings and festivals, because health is the most royal gift you can share.</p>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-between items-center opacity-30 grayscale contrast-150 gap-12">
          {['FSSAI CERTIFIED', 'ISO 9001', 'ESTATE SOURCED', 'LAB TESTED', 'HAND SELECTED'].map(badge => (
            <span key={badge} className="text-[10px] font-bold uppercase tracking-[0.5em]">{badge}</span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
