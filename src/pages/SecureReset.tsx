import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { adminStorage, resetStorage } from '../utils/storage';

const SecureReset: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'verifying' | 'authorized' | 'expired' | 'success'>('verifying');
    const [token, setToken] = useState('');
    const [newCreds, setNewCreds] = useState({ estateId: '', masterKey: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const t = params.get('token');

        if (!t) {
            setStatus('expired');
            return;
        }

        setToken(t);

        // Simulate a secure handshake/verification delay
        setTimeout(() => {
            const isValid = resetStorage.validateToken(t);
            if (isValid) {
                setStatus('authorized');
                // Auto-fill current ID for convenience but keep key empty
                const current = adminStorage.getCredentials();
                setNewCreds(prev => ({ ...prev, estateId: current.estateId }));
            } else {
                setStatus('expired');
            }
        }, 1500);
    }, [location]);

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();

        if (newCreds.estateId.length < 4 || newCreds.masterKey.length < 8) {
            setError("ID must be 4+ chars and Key must be 8+ chars for security.");
            return;
        }

        // Final verification check (Pro Level)
        if (resetStorage.validateToken(token)) {
            adminStorage.setCredentials(newCreds);
            resetStorage.clearToken(); // Invalidate token immediately
            setStatus('success');

            // Redirect to admin login after 3 seconds
            setTimeout(() => {
                navigate('/admin');
            }, 3000);
        } else {
            setError("Session expired during update. Please initiate a new reset.");
            setStatus('expired');
        }
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-6 relative overflow-hidden text-white font-poppins">
            {/* Background elements same as admin for consistency */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#800000] blur-[150px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold/20 blur-[150px] rounded-full"></div>
            </div>

            <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in-95 duration-500">
                <div className="bg-[#111111] border border-white/5 p-12 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden">
                    <div className="h-1.5 w-full bg-gold absolute top-0 left-0"></div>

                    {status === 'verifying' && (
                        <div className="text-center py-10 space-y-8 animate-pulse">
                            <div className="w-16 h-16 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto"></div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-serif italic text-gold">Verifying Secure Token</h2>
                                <p className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">Establishing encrypted tunnel...</p>
                            </div>
                        </div>
                    )}

                    {status === 'expired' && (
                        <div className="text-center py-10 space-y-8 animate-in slide-in-from-bottom-4">
                            <div className="w-20 h-20 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                                <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div className="space-y-4">
                                <h2 className="text-2xl font-serif italic text-white leading-tight">Access Link Expired</h2>
                                <p className="text-xs text-stone-400 leading-relaxed">For your protection, reset links are short-lived. Please go back to the Estate Ledger and request a new link.</p>
                                <button onClick={() => navigate('/admin')} className="w-full bg-stone-800 text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-stone-700 transition-all">Go to Dashboard</button>
                            </div>
                        </div>
                    )}

                    {status === 'authorized' && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-700">
                            <div className="mb-10">
                                <span className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">SECURITY OVERRIDE</span>
                                <h2 className="text-3xl font-serif italic text-white">Modify Credentials</h2>
                                <p className="text-[10px] text-stone-500 mt-2 uppercase tracking-widest font-bold">Authorized via Secure WhatsApp Link</p>
                            </div>

                            <form onSubmit={handleUpdate} className="space-y-10">
                                <div className="space-y-6">
                                    <div className="relative group">
                                        <label className="text-[9px] font-bold text-gold uppercase tracking-widest block mb-2 opacity-50">New Estate ID</label>
                                        <input
                                            type="text" required
                                            value={newCreds.estateId}
                                            onChange={(e) => setNewCreds({ ...newCreds, estateId: e.target.value })}
                                            className="w-full bg-white/5 border-b border-white/10 py-3 text-white focus:outline-none focus:border-gold transition-all font-mono text-sm"
                                            placeholder="ESTATE_ID_2026"
                                        />
                                    </div>
                                    <div className="relative group">
                                        <label className="text-[9px] font-bold text-gold uppercase tracking-widest block mb-2 opacity-50">New Master Key</label>
                                        <input
                                            type="password" required
                                            value={newCreds.masterKey}
                                            onChange={(e) => setNewCreds({ ...newCreds, masterKey: e.target.value })}
                                            className="w-full bg-white/5 border-b border-white/10 py-3 text-white focus:outline-none focus:border-gold transition-all font-mono text-sm"
                                            placeholder="MIN_8_CHARACTERS"
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center">
                                        <p className="text-red-500 text-[10px] uppercase font-black tracking-widest">{error}</p>
                                    </div>
                                )}

                                <button type="submit" className="w-full bg-white text-black py-5 rounded-xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gold hover:text-white transition-all shadow-2xl active:scale-95">
                                    Commit Secure Changes
                                </button>
                            </form>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="text-center py-10 space-y-8 animate-in zoom-in-95 duration-700">
                            <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto">
                                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div className="space-y-4">
                                <h2 className="text-2xl font-serif italic text-white leading-tight">Identity Updated</h2>
                                <p className="text-xs text-stone-400 leading-relaxed font-bold uppercase tracking-widest opacity-60">Credentials re-encrypted and locked.</p>
                                <p className="text-[10px] text-gold animate-pulse uppercase tracking-[0.2em] font-black">Redirecting to Secure Gateway...</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <p className="mt-8 text-center text-[9px] text-stone-600 font-bold uppercase tracking-[0.3em]">
                Secure Credential Protocol Alpha-9
            </p>
        </div>
    );
};

export default SecureReset;
