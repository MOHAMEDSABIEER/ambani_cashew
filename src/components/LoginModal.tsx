
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User } from '../types/index';
import { userStorage } from '../utils/storage';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthStep = 'choice' | 'email' | 'syncing' | 'phone' | 'otp';

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { setUser } = useApp();
  const [step, setStep] = useState<AuthStep>('choice');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [syncStatus, setSyncStatus] = useState('Initiating Google Identity Sync...');

  useEffect(() => {
    if (isOpen) {
      setStep('choice');
      setEmail('');
      setName('');
      setPhone('');
      setOtp('');
    }
  }, [isOpen]);

  const handleSimulatedGoogleLogin = () => {
    setStep('syncing');

    const sequences = [
      { delay: 800, msg: "Verifying credentials..." },
      { delay: 1800, msg: "Connecting to secure gateway..." },
      { delay: 2800, msg: "Authentication successful." },
      { delay: 3500, msg: "Welcome to the Estate." }
    ];

    sequences.forEach(({ delay, msg }) => {
      setTimeout(() => setSyncStatus(msg), delay);
    });

    setTimeout(() => {
      const mockGoogleUser: User = {
        id: 'google_sim_' + Math.random().toString(36).substr(2, 9),
        name: 'Mohammed Sabieer',
        email: 'mohammedsabieer2502@gmail.com',
        picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sabieer'
      };
      completeLogin(mockGoogleUser);
    }, 4000);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    const user: User = {
      id: 'email_' + Date.now(),
      name: name,
      email: email,
      picture: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`
    };

    completeLogin(user);
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    // Simulate sending OTP
    setStep('otp');
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '1234') {
      alert('Invalid OTP. Use 1234 for demo.');
      return;
    }

    const user: User = {
      id: 'phone_' + phone,
      name: 'Valued Guest',
      email: '', // Phone users might not have email initially
      picture: `https://api.dicebear.com/7.x/initials/svg?seed=${phone}`
    };
    completeLogin(user);
  };

  const completeLogin = (userData: User) => {
    setUser(userData);
    userStorage.setUser(userData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#FFFDD0]/90 backdrop-blur-md" onClick={onClose} />

      <div className="bg-white max-w-lg w-full relative z-10 shadow-2xl overflow-hidden rounded-2xl animate-in zoom-in-95 fade-in duration-500 border border-[#DAA520]/20">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#8B4513] via-[#DAA520] to-[#8B4513]"></div>

        <button onClick={onClose} className="absolute top-6 right-6 text-stone-300 hover:text-[#8B4513] transition-all duration-300 z-20">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="p-12 md:p-16 relative">

          {step === 'choice' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="text-center mb-10">
                <span className="text-[10px] font-bold text-[#DAA520] tracking-[0.4em] uppercase mb-4 block">IDENTIFICATION</span>
                <h2 className="text-4xl font-serif text-[#8B4513] italic font-bold">Boutique Access</h2>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setStep('phone')}
                  className="w-full flex items-center justify-center space-x-4 px-8 py-4 bg-[#8B4513] text-[#FFFDD0] hover:bg-[#6B3410] transition-all duration-300 rounded-xl shadow-lg border border-[#DAA520]/30"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  <span className="text-xs font-bold uppercase tracking-widest">Sign in with Phone</span>
                </button>

                <button
                  onClick={handleSimulatedGoogleLogin}
                  className="w-full flex items-center justify-center space-x-4 px-8 py-4 bg-white text-stone-600 hover:bg-stone-50 transition-all duration-300 rounded-xl border border-stone-200 shadow-sm"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-widest">Continue via Google</span>
                </button>

                <div className="flex items-center py-4 opacity-50">
                  <div className="h-px flex-grow bg-[#D2B48C]"></div>
                  <span className="px-4 text-[9px] font-bold text-[#8B4513] uppercase tracking-widest italic">Or</span>
                  <div className="h-px flex-grow bg-[#D2B48C]"></div>
                </div>

                <button
                  onClick={() => setStep('email')}
                  className="w-full py-4 text-[#8B4513] hover:text-[#DAA520] transition-colors text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  Continue as Guest
                </button>

                <div className="pt-6 text-center border-t border-[#FFFDD0] mt-4">
                  <Link to="/admin" onClick={onClose} className="text-[9px] font-bold text-[#D2B48C] hover:text-[#8B4513] uppercase tracking-[0.3em] transition-colors">
                    Staff & Estate Manager Login
                  </Link>
                </div>
              </div>
            </div>
          )}

          {step === 'syncing' && (
            <div className="animate-in fade-in zoom-in-95 duration-700 text-center py-8">
              <div className="mb-10 relative flex justify-center">
                <div className="w-16 h-16 border-2 border-[#DAA520] border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-xl font-serif italic text-[#8B4513] mb-2">{syncStatus}</h3>
              <p className="text-[9px] font-bold text-[#DAA520] tracking-[0.3em] uppercase opacity-80">Identity Sync In Progress</p>
            </div>
          )}

          {step === 'phone' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="mb-8">
                <button onClick={() => setStep('choice')} className="text-[#DAA520] text-[9px] font-bold uppercase tracking-widest flex items-center space-x-2 mb-4 hover:text-[#8B4513] transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                  <span>Back</span>
                </button>
                <h2 className="text-3xl font-serif italic text-[#8B4513] font-bold leading-none">Mobile Entry</h2>
                <p className="text-stone-500 text-xs mt-2">Enter your number to receive a verification code.</p>
              </div>

              <form onSubmit={handlePhoneSubmit} className="space-y-8">
                <div className="relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 text-sm font-bold text-stone-400 border-r border-stone-200 pr-3">+91</div>
                  <input
                    type="tel" required value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} maxLength={10}
                    className="w-full bg-transparent border-b border-stone-200 py-3 pl-12 text-lg font-bold text-[#8B4513] focus:outline-none focus:border-[#DAA520] transition-all placeholder:text-stone-300 tracking-widest"
                    placeholder="99999 99999"
                  />
                </div>
                <button type="submit" className="w-full py-4 bg-[#8B4513] text-[#FFFDD0] text-xs font-bold uppercase tracking-[0.3em] hover:bg-[#6B3410] transition-all rounded-xl shadow-lg btn-primary">
                  Get OTP
                </button>
              </form>
            </div>
          )}

          {step === 'otp' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="mb-8">
                <button onClick={() => setStep('phone')} className="text-[#DAA520] text-[9px] font-bold uppercase tracking-widest flex items-center space-x-2 mb-4 hover:text-[#8B4513] transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                  <span>Change Number</span>
                </button>
                <h2 className="text-3xl font-serif italic text-[#8B4513] font-bold leading-none">Verify</h2>
                <p className="text-stone-500 text-xs mt-2">Enter the 4-digit code sent to +91 {phone}</p>
              </div>

              <form onSubmit={handleOtpVerify} className="space-y-8">
                <div className="flex justify-center gap-4">
                  <input
                    type="text" autoFocus maxLength={4}
                    value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full text-center text-3xl font-black tracking-[0.5em] text-[#8B4513] border-b-2 border-stone-200 focus:border-[#DAA520] py-4 bg-transparent focus:outline-none transition-colors"
                    placeholder="••••"
                  />
                </div>

                <button type="submit" className="w-full py-4 bg-[#8B4513] text-[#FFFDD0] text-xs font-bold uppercase tracking-[0.3em] hover:bg-[#6B3410] transition-all rounded-xl shadow-lg btn-primary">
                  Verify Access
                </button>
                <p className="text-center text-[10px] text-stone-400">Didn't receive code? <button type="button" className="text-[#DAA520] font-bold hover:underline" onClick={() => alert("OTP resent!")}>Resend</button></p>
                <p className="text-center text-[9px] text-stone-300 uppercase tracking-widest">(Demo OTP: 1234)</p>
              </form>
            </div>
          )}

          {step === 'email' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="mb-10">
                <button onClick={() => setStep('choice')} className="text-[#DAA520] text-[8px] font-bold uppercase tracking-widest flex items-center space-x-2 mb-4">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                  <span>Back</span>
                </button>
                <h2 className="text-3xl font-serif italic text-[#8B4513] font-medium leading-none">Guest Entry</h2>
              </div>

              <form onSubmit={handleEmailLogin} className="space-y-8">
                <div className="relative">
                  <input
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border-b border-stone-200 py-3 text-sm focus:outline-none focus:border-[#DAA520] transition-all"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-3 text-[9px] font-bold uppercase tracking-[0.2em] text-stone-400 pointer-events-none transition-all">Full Name</label>
                </div>
                <div className="relative">
                  <input
                    type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b border-stone-200 py-3 text-sm focus:outline-none focus:border-[#DAA520] transition-all"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-3 text-[9px] font-bold uppercase tracking-[0.2em] text-stone-400 pointer-events-none transition-all">Email Address</label>
                </div>
                <button type="submit" className="w-full py-4 bg-[#8B4513] text-[#FFFDD0] text-[9px] font-bold uppercase tracking-[0.3em] hover:bg-[#6B3410] transition-all shadow-xl rounded-xl">
                  Identify
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
