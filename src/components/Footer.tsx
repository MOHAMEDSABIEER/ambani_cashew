
import React from 'react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../data/constants';
import BrandLogo from './BrandLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#8B4513] text-[#FFFDD0] py-12 font-poppins border-t-[6px] border-[#DAA520] relative overflow-hidden">
      {/* Subtle Leaf Pattern Overlay (Simulated with CSS) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10,10 Q20,30 30,10 T50,10 T70,10" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M10,50 Q20,70 30,50 T50,50 T70,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M10,90 Q20,110 30,90 T50,90 T70,90" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-12 relative z-10 text-center">
        <div className="flex flex-col items-center space-y-10">

          {/* Brand & About Link */}
          <div className="flex flex-col items-center space-y-6">
            <Link to="/" className="inline-block bg-[#FFFDD0] p-3 rounded-lg border border-[#DAA520]/20 transition-transform hover:scale-105">
              <BrandLogo />
            </Link>
            <div className="flex space-x-6 text-[11px] font-bold uppercase tracking-widest text-[#D2B48C]">
              <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
              <Link to="/admin" className="hover:text-white transition-colors uppercase">Staff Login</Link>
            </div>
          </div>

          {/* Social Section - Instagram Only */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#DAA520]">Social Connection</h4>
            <div className="flex justify-center items-center">
              <a
                href="https://www.instagram.com/ambanicashew_1999/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-white text-[#DAA520] hover:text-[#8B4513] rounded-full flex items-center justify-center shadow-lg transition-all duration-500 border border-white/10 hover:border-white group"
              >
                <svg className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.083.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="w-24 h-px bg-white/10"></div>

          {/* Detailed Business Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 text-[10px] uppercase tracking-widest max-w-6xl w-full">

            {/* Address */}
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-white/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span className="font-poppins">Registered Office</span>
              </div>
              <p className="leading-relaxed normal-case text-[#D2B48C] font-medium max-w-[280px] mx-auto lg:mx-0 text-center lg:text-left">
                No. 217/2, West Street, Naduveerappattu Main Road, Kumalankulam, Cuddalore, Tamil Nadu - 607003
              </p>
            </div>

            {/* Compliance */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-white/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                <span className="font-poppins">Compliance & Legal</span>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-full pl-3 pr-1 py-1 group hover:border-[#DAA520]/50 transition-colors">
                    <span className="text-[8px] text-[#DAA520] font-black mr-2">GSTIN</span>
                    <span className="text-white font-mono text-[10px] bg-black/40 px-3 py-0.5 rounded-full tracking-wider group-hover:bg-[#DAA520] group-hover:text-[#8B4513] transition-all">33JDXPS6692R1ZT</span>
                  </div>
                  <div className="flex items-center bg-white/5 border border-white/10 rounded-full pl-3 pr-1 py-1 group hover:border-[#DAA520]/50 transition-colors">
                    <span className="text-[8px] text-[#DAA520] font-black mr-2">FSSAI</span>
                    <span className="text-white font-mono text-[10px] bg-black/40 px-3 py-0.5 rounded-full tracking-wider group-hover:bg-[#DAA520] group-hover:text-[#8B4513] transition-all">10016051001876</span>
                  </div>
                </div>
                <p className="text-[9px] text-[#D2B48C] opacity-60 font-medium italic tracking-[0.1em]">Certified Proprietorship Entity</p>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-end gap-2 text-white/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <span className="font-poppins">Direct Channel</span>
              </div>
              <div className="space-y-4 normal-case font-medium lg:text-right">
                <div className="flex items-center justify-center lg:justify-end gap-3 group">
                  <span className="text-[#D2B48C] group-hover:text-white transition-colors">+91 63802 86064</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DAA520] group-hover:scale-150 transition-transform"></span>
                </div>
                <a href="mailto:kpasokanarnold@gmail.com" className="flex items-center justify-center lg:justify-end gap-3 group">
                  <span className="text-[#D2B48C] group-hover:text-[#DAA520] transition-colors border-b border-transparent group-hover:border-[#DAA520]/30 outline-none">kpasokanarnold@gmail.com</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C]/50 group-hover:bg-[#DAA520] group-hover:scale-150 transition-all"></span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer Copyright */}
          <div className="w-full border-t border-white/10 pt-10 mt-6 relative text-center space-y-6">
            <p className="text-[9px] font-bold text-[#D2B48C]/30 uppercase tracking-[0.6em]">
              © 2026 AMBANI CASHEWS <span className="mx-4 text-[#DAA520]/20">/</span> ELEGANCE IN HARVEST
            </p>

            {/* Developer Credits */}
            <div className="flex flex-col items-center gap-3">
              <span className="text-[8px] text-white/20 uppercase tracking-[0.4em] font-black">Digital Architecture by</span>
              <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest font-bold text-[#D2B48C]/40">
                <a href="https://www.linkedin.com/in/marutha-pandiyan-p-84a93932b/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors border-b border-transparent hover:border-white/20 pb-0.5">Marutha Pandiyan</a>
                <span className="w-1 h-1 rounded-full bg-gold/10"></span>
                <a href="https://www.linkedin.com/in/mohamed-sabieer-74bb0832b/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors border-b border-transparent hover:border-white/20 pb-0.5">Mohamed Sabieer</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

