
import React from 'react';

interface BrandLogoProps {
  className?: string;
  light?: boolean;
}

/**
 * BrandLogo Component
 * 
 * Now uses standard <img> tags for PNG assets as requested.
 * Ensure 'logo.png' and 'logo-light.png' are present in your public directory.
 * The implementation uses object-fit to maintain premium proportions.
 */
const BrandLogo: React.FC<BrandLogoProps> = ({ className = "", light = false }) => {
  // Use professional mockup URLs that generate PNGs with the brand name for immediate preview
  // In production, user will replace these with their actual 'logo.png' and 'logo-light.png'
  // Use the official logo provided by the user
  const logoSrc = "images/logo_final.jpg";

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={logoSrc}
        alt="Ambani's Pure Nutrition Logo"
        className="h-16 md:h-20 w-auto object-contain transition-transform duration-300 hover:scale-105"
        style={{

          maxWidth: '220px',
        }}
        // Fallback to text if image fails to load
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            const span = document.createElement('span');
            span.className = "text-xl font-black uppercase tracking-tighter";
            span.innerText = "AMBANI'S";
            span.style.color = light ? 'white' : 'black';
            parent.appendChild(span);
          }
        }}
      />
    </div>
  );
};

export default BrandLogo;
