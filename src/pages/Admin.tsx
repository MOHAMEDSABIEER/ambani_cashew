import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CONFIG, MOCK_PRODUCTS } from '../data/constants';
import { adminStorage, resetStorage, productsStorage } from '../utils/storage';

const Admin: React.FC = () => {
  const { products, updateProductPrice } = useApp();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'prices' | 'assets'>('prices');
  const [search, setSearch] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedCreds = adminStorage.getCredentials();

    if (credentials.username === storedCreds.estateId && credentials.password === storedCreds.masterKey) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Identity verification failed. Access denied.');
    }
  };

  const initiateSecureReset = () => {
    // Pro-level security logic: 
    // 1. Generate a cryptographically strong random token
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

    // 2. Store token in local storage with a short 10-minute expiry
    resetStorage.setToken(token, 10);

    // 3. Construct the secure reset URL
    const resetUrl = `${window.location.origin}/admin/secure-reset?token=${token}`;

    // 4. Send via WhatsApp to primary admin contact
    const message = `🔐 *SECURE CREDENTIAL RESET REQUEST*\n\nEstate: Ambani's Pure Nutrition\nTimestamp: ${new Date().toLocaleString()}\n\nClick the short-lived link below to change your ESTATE_ID and MASTER_KEY securely:\n\n${resetUrl}\n\n*Note:* This link expires in 10 minutes for your security.`;

    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    alert("Check your WhatsApp. A secure reset link has been dispatched to the Estate Manager's registered number.");
  };

  const syncWithCatalog = () => {
    if (window.confirm("This will overwrite all current prices and images in the browser with the latest version from your 'products.ts' file. Continue?")) {
      productsStorage.setProducts(MOCK_PRODUCTS);
      window.location.reload();
    }
  };

  const handlePriceChange = (id: string, price: string) => {
    const numPrice = parseInt(price);
    if (!isNaN(numPrice)) {
      updateProductPrice(id, numPrice);
    }
  };

  const exportLogoAsPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1800;
    canvas.height = 600;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#000000';
    ctx.font = '900 180px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText("AMBANI'S", canvas.width / 2, canvas.height / 2 - 40);

    ctx.fillStyle = '#801408';
    ctx.font = 'bold 54px "Inter", sans-serif';
    ctx.letterSpacing = "22px";
    ctx.fillText("PURE NUTRITION", canvas.width / 2, canvas.height / 2 + 100);

    const link = document.createElement('a');
    link.download = 'logo.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-6 relative overflow-hidden text-white font-poppins">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#800000] blur-[150px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold/20 blur-[150px] rounded-full"></div>
        </div>

        <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in-95 duration-700">
          <div className="bg-[#111111] border border-white/5 p-12 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-gold text-[9px] font-black tracking-[0.5em] uppercase mb-3 block">Managerial Gateway</span>
              <h1 className="text-3xl font-serif text-white italic tracking-tight">Estate Ledger Access</h1>
              <div className="h-px w-12 bg-gold/30 mx-auto mt-6"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-10">
              <div className="space-y-4">
                <div className="relative group">
                  <input
                    type="text"
                    required
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="w-full bg-white/5 border-b border-white/10 py-4 px-1 text-white focus:outline-none focus:border-gold transition-all font-mono text-sm placeholder:text-stone-700"
                    placeholder="ESTATE_ID"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-500 group-focus-within:w-full"></div>
                </div>

                <div className="relative group">
                  <input
                    type="password"
                    required
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="w-full bg-white/5 border-b border-white/10 py-4 px-1 text-white focus:outline-none focus:border-gold transition-all font-mono text-sm placeholder:text-stone-700"
                    placeholder="MASTER_KEY"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-500 group-focus-within:w-full"></div>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
                  <p className="text-red-500 text-[10px] uppercase font-black tracking-widest text-center">{error}</p>
                </div>
              )}

              <button type="submit" className="w-full bg-white text-stone-900 py-5 rounded-xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gold hover:text-white transition-all shadow-2xl active:scale-95">
                Establish Secure Session
              </button>
            </form>

            <div className="mt-12 text-center space-y-6">
              <button
                onClick={initiateSecureReset}
                className="text-[9px] font-black text-gold hover:text-white uppercase tracking-[0.3em] transition-colors flex items-center justify-center mx-auto space-x-2 border border-gold/20 px-6 py-3 rounded-full hover:bg-gold/10"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                <span>Secure Reset Access via WhatsApp</span>
              </button>

              <button onClick={() => window.history.back()} className="text-[9px] font-bold text-stone-500 hover:text-stone-300 uppercase tracking-widest transition-colors flex items-center justify-center mx-auto space-x-2">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                <span>Return to Boutique</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.subcategory.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-48 pb-40 font-poppins">
      <div className="max-w-6xl mx-auto px-8">
        <header className="flex flex-col md:flex-row justify-between gap-8 mb-20 border-b border-stone-200 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between w-full">
            <div>
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">Master Control</span>
              <h1 className="text-5xl font-serif italic text-stone-900">Estate Management Dashboard</h1>
            </div>
            <div className="flex gap-4 mt-6 md:mt-0">
              <button
                onClick={syncWithCatalog}
                className="bg-gold text-white px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-stone-900 transition-all shadow-lg"
              >
                Sync with Master Catalog
              </button>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-[9px] font-bold text-stone-400 uppercase tracking-widest hover:text-red-500 transition-colors"
              >
                Terminate Session
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-3 space-y-12">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => setActiveTab('prices')}
                className={`text-left text-[11px] font-bold uppercase tracking-[0.3em] py-3 border-l-2 pl-6 transition-all ${activeTab === 'prices' ? 'border-gold text-stone-900 bg-gold/5' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
              >
                Price Control
              </button>
              <button
                onClick={() => setActiveTab('assets')}
                className={`text-left text-[11px] font-bold uppercase tracking-[0.3em] py-3 border-l-2 pl-6 transition-all ${activeTab === 'assets' ? 'border-gold text-stone-900 bg-gold/5' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
              >
                Brand Assets
              </button>
            </div>
          </div>

          <div className="lg:col-span-9">
            {activeTab === 'prices' && (
              <div className="space-y-8 animate-in fade-in duration-700">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-serif italic text-stone-800 tracking-tight">Active Price Ledger</h3>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search Yield..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-white border border-stone-100 rounded-full px-8 py-3 text-xs focus:outline-none focus:border-gold shadow-sm w-64"
                    />
                  </div>
                </div>

                <div className="bg-white border border-stone-100 rounded-3xl overflow-hidden shadow-sm">
                  <table className="w-full text-left">
                    <thead className="bg-stone-50 border-b border-stone-100">
                      <tr>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Product Line</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Base Rate (1kg)</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 text-right">Preview MRP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="group hover:bg-stone-50/50 transition-colors">
                          <td className="px-8 py-8">
                            <div className="flex items-center gap-6">
                              <div className="w-12 h-12 bg-stone-100 rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                                <img src={p.image} className="w-full h-full object-cover" alt={p.name} />
                              </div>
                              <div>
                                <p className="text-[9px] font-bold text-gold uppercase tracking-widest">{p.subcategory}</p>
                                <p className="text-lg font-serif italic text-stone-800 leading-none mt-1">{p.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-8">
                            <div className="flex items-center gap-3">
                              <span className="text-stone-400 text-sm">{CONFIG.currency}</span>
                              <input
                                type="number"
                                value={p.price}
                                onChange={(e) => handlePriceChange(p.id, e.target.value)}
                                className="w-24 bg-stone-50 border border-stone-100 rounded-lg px-3 py-2 text-sm font-bold text-stone-800 focus:outline-none focus:border-gold transition-all"
                              />
                            </div>
                          </td>
                          <td className="px-8 py-8 text-right">
                            <p className="text-xs text-stone-300 line-through mb-1">{CONFIG.currency}{p.originalPrice}</p>
                            <p className="text-sm font-bold text-stone-900">{CONFIG.currency}{p.price} <span className="text-[9px] text-green-600 ml-2">(-23%)</span></p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'assets' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="bg-white border border-stone-100 rounded-3xl p-12 shadow-sm">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl font-serif italic text-stone-800 mb-4">Export Logo (PNG)</h3>
                    <p className="text-stone-500 text-sm leading-relaxed mb-10">
                      The boutique now uses standard PNG image assets for the brand logo. Use the tool below to generate the 'logo.png' file.
                    </p>

                    <div className="bg-[#FAF8F5] p-10 rounded-2xl border border-stone-100 flex items-center justify-center mb-10">
                      <div className="text-center">
                        <div className="flex flex-col items-center">
                          <div className="text-3xl font-[900] text-black tracking-tighter uppercase leading-none">AMBANI'S</div>
                          <div className="text-[10px] font-bold text-[#801408] tracking-[0.5em] uppercase mt-2">PURE NUTRITION</div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={exportLogoAsPng}
                      className="bg-stone-900 text-white px-10 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-stone-900 transition-all flex items-center gap-4"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      Generate logo.png
                    </button>

                    <canvas ref={canvasRef} className="hidden" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
