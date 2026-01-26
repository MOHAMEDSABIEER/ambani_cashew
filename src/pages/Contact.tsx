
import React from 'react';
import { CONFIG } from '../data/constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 font-poppins">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-16">
          <div>
            <span className="text-gold text-[10px] font-black tracking-[0.5em] uppercase mb-4 block">Reach Out</span>
            <h1 className="text-6xl font-serif italic text-stone-900 mb-8">Let's Connect</h1>
            <p className="text-stone-500 text-lg leading-relaxed font-light">Whether you're looking for wholesale yields, custom gifting, or have a simple inquiry, our estate concierge is ready to assist you.</p>
          </div>

          <div className="space-y-10">
            <div className="flex items-start space-x-8 group">
              <div className="w-16 h-16 bg-stone-900 text-gold rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:bg-gold group-hover:text-white transition-all duration-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-xl mb-2">Registered Estate Office</h3>
                <p className="text-stone-500 leading-relaxed font-medium">No. 217/2, West Street, Naduveerappattu Main Road,<br />Kumalankulam, Cuddalore, Tamil Nadu - 607003</p>
              </div>
            </div>

            <div className="flex items-start space-x-8 group">
              <div className="w-16 h-16 bg-stone-900 text-gold rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:bg-gold group-hover:text-white transition-all duration-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-xl mb-2">Direct Channels</h3>
                <p className="text-stone-500 font-medium">Concierge: {CONFIG.supportPhone}</p>
                <a href={`mailto:${CONFIG.businessEmail}`} className="text-gold hover:text-stone-900 transition-colors font-bold border-b border-gold/20 pb-0.5">kpasokanarnold@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start space-x-8 group">
              <div className="w-16 h-16 bg-stone-900 text-gold rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl group-hover:bg-gold group-hover:text-white transition-all duration-500">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.067 24a11.91 11.91 0 0 1-6.074-1.658L0 24l1.688-5.918A11.89 11.89 0 0 1 0 12.067c0-6.663 5.404-12.067 12.067-12.067s12.067 5.404 12.067 12.067-5.404 12.067-12.067 12.067z" /></svg>
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-xl mb-2">WhatsApp Support</h3>
                <p className="text-stone-500 mb-4 font-medium">Real-time status and yield inquiries.</p>
                <a
                  href={`https://wa.me/${CONFIG.whatsappNumber.replace(/\+/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-gold transition-all"
                >
                  Start Conversation
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-12 lg:p-16 rounded-[4rem] border border-stone-100 shadow-[0_40px_100px_rgba(0,0,0,0.05)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          <h2 className="text-3xl font-serif italic text-stone-900 mb-12 relative z-10">Send a Private Inquiry</h2>
          <form className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-[9px] font-black text-stone-400 uppercase tracking-[0.3em]">Full Identity</label>
                <input className="w-full bg-stone-50 border-b-2 border-stone-100 px-1 py-4 focus:outline-none focus:border-gold transition-all text-sm font-medium placeholder:text-stone-300" placeholder="e.g. John Doe" />
              </div>
              <div className="space-y-3">
                <label className="block text-[9px] font-black text-stone-400 uppercase tracking-[0.3em]">Digital Mail</label>
                <input className="w-full bg-stone-50 border-b-2 border-stone-100 px-1 py-4 focus:outline-none focus:border-gold transition-all text-sm font-medium placeholder:text-stone-300" placeholder="mail@example.com" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-[9px] font-black text-stone-400 uppercase tracking-[0.3em]">Inquiry Topic</label>
              <div className="relative group/select">
                <select className="w-full bg-stone-50 border-b-2 border-stone-100 px-1 py-4 focus:outline-none focus:border-gold transition-all text-sm font-bold text-stone-700 appearance-none cursor-pointer">
                  <option>Bespoke Order Inquiry</option>
                  <option>Bulk/Wholesale Yields</option>
                  <option>Product Feedback</option>
                  <option>Corporate Gifting</option>
                  <option>Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-300 group-focus-within/select:text-gold transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-[9px] font-black text-stone-400 uppercase tracking-[0.3em]">Your Message</label>
              <textarea rows={4} className="w-full bg-stone-50 border-b-2 border-stone-100 px-1 py-4 focus:outline-none focus:border-gold transition-all text-sm font-medium placeholder:text-stone-300 resize-none" placeholder="Elaborate on your requirements..." />
            </div>
            <button className="w-full bg-stone-900 text-white py-6 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] hover:bg-gold transition-all shadow-2xl active:scale-95 group flex items-center justify-center gap-4">
              <span>Relay Inquiry</span>
              <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </form>
        </div>
      </div>

      <div className="mt-40">
        <div className="bg-[#8B4513] rounded-[4rem] p-16 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-gold blur-[150px] rounded-full"></div>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-5xl font-serif italic mb-6">Common Curations (FAQ)</h2>
            <p className="text-stone-300/80 mb-12 text-lg leading-relaxed font-light italic">Explore our intelligence base for quick answers regarding harvest cycles, global shipping, and quality assurance protocols.</p>
            <button className="bg-white text-stone-900 px-12 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gold hover:text-white transition-all shadow-2xl">Access Intelligence Base</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
