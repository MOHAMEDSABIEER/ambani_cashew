
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/constants';
import BrandLogo from './BrandLogo';

const Header: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { user, cart, setLoginModalOpen, wishlist } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const navigate = useNavigate();

  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Sync state with URL params on mount and navigation
  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    const cat = params.get('category');

    if (q) setSearchQuery(q);
    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('All Categories');
    }
  }, [location.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.append('q', searchQuery);
    if (selectedCategory && selectedCategory !== 'All Categories') params.append('category', selectedCategory);

    navigate(`/shop?${params.toString()}`);
  };

  const handleCategorySelect = (category: string) => {
    // If selecting "All Categories", just clear the category filter but keep search if any
    const params = new URLSearchParams(location.search);
    if (category === 'All Categories') {
      params.delete('category');
    } else {
      params.set('category', category);
    }

    // We already have 'searchQuery' in state, but let's trust the current URL 'q' or the state 'searchQuery' 
    // depending on desired behavior. Let's redirect to shop with updated params.
    if (searchQuery) params.set('q', searchQuery);

    navigate(`/shop?${params.toString()}`);
    setIsCategoryOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-[100] shadow-md">
      {/* Main Header - Earthy Brown */}
      <div className="bg-[#8B4513] border-b border-[#A0522D] px-6 py-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8">
          {/* Logo Graphic */}
          <Link to="/" className="flex-shrink-0 bg-[#FFFDD0] p-2 rounded-lg shadow-sm">
            <BrandLogo />
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-2xl relative z-50">
            <div className="flex w-full bg-[#FFFDD0] rounded-lg shadow-inner focus-within:ring-2 focus-within:ring-[#DAA520] transition-all relative">

              {/* Category Dropdown */}
              <div className="relative border-r border-[#D2B48C]">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="bg-[#F5F5DC] h-full px-4 flex items-center hover:bg-[#EEDC82] transition-colors whitespace-nowrap text-[#8B4513]"
                >
                  <span className="text-xs font-bold w-24 text-left truncate">{selectedCategory}</span>
                  <svg className={`w-4 h-4 ml-1 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>

                {/* Dropdown Menu */}
                {isCategoryOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-[#FFFDD0] border border-[#D2B48C] rounded-xl shadow-xl py-2 z-[60] max-h-[60vh] overflow-y-auto no-scrollbar">
                    <button
                      type="button"
                      onClick={() => handleCategorySelect('All Categories')}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-[#8B4513] hover:bg-[#DAA520] hover:text-white"
                    >
                      All Categories
                    </button>
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-[#8B4513] hover:bg-[#DAA520] hover:text-white flex items-center"
                      >
                        <span className="mr-2">{cat.icon}</span>
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search For Cashew, Dates, Health Mix..."
                className="w-full px-6 py-2.5 text-sm bg-transparent text-[#8B4513] placeholder-[#8B4513]/50 focus:outline-none"
              />
              <button type="submit" className="px-6 flex items-center text-[#8B4513] hover:text-[#DAA520] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
            </div>
          </form>

          {/* User Icons */}
          <div className="flex items-center space-x-6">
            <button onClick={() => !user ? setLoginModalOpen(true) : navigate('/my-orders')} className="text-[#FFFDD0] hover:text-[#DAA520] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </button>
            <Link to="/wishlist" className="text-[#FFFDD0] hover:text-[#DAA520] transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              {wishlistCount > 0 && <span className="absolute -top-2 -right-2 bg-[#DAA520] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">{wishlistCount}</span>}
            </Link>
            <Link to="/cart" className="text-[#FFFDD0] hover:text-[#DAA520] transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-[#DAA520] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">{cartCount}</span>}
            </Link>

          </div>
        </div>
      </div>

      {/* Primary Navigation - Bar */}
      <nav className="bg-[#6B3410] text-[#FFFDD0] px-6 hidden lg:block overflow-x-auto no-scrollbar shadow-inner">
        <div className="max-w-[1440px] mx-auto flex items-center h-12 space-x-10 justify-center">
          <Link to="/shop" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#DAA520] transition-colors flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13L5.4 5" /></svg>
            Shop
          </Link>
          {CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="text-[10px] font-bold uppercase tracking-widest hover:text-[#DAA520] transition-colors flex items-center whitespace-nowrap"
            >
              <span className="mr-2 opacity-30">•</span>
              {cat.id}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
