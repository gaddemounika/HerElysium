import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Shield, 
  Sparkles, 
  Users, 
  X, 
  Fingerprint, 
  MapPin, 
  Key, 
  Ticket, 
  CreditCard, 
  Upload,
  Crown,
  Star
} from 'lucide-react';
import { UserStatus } from '../types';

interface LandingPageProps {
  onAuthSuccess: (status: UserStatus) => void;
  initialView?: 'hero' | 'login' | 'signup' | 'invite';
}

const LandingPage: React.FC<LandingPageProps> = ({ onAuthSuccess, initialView = 'hero' }) => {
  const [view, setView] = useState<'hero' | 'login' | 'signup' | 'invite'>(initialView);
  const [isLoading, setIsLoading] = useState(false);
  const [idType, setIdType] = useState<'dl' | 'passport'>('passport');
  const navigate = useNavigate();

  // Update view if initialView changes (e.g., when coming from Trips/Discover "Apply" buttons)
  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onAuthSuccess(UserStatus.VERIFIED);
      navigate('/');
    }, 1500);
  };

  const handleGuestEntry = () => {
    onAuthSuccess(UserStatus.GUEST);
    navigate('/');
  };

  const AuthForm = () => (
    <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-700 py-6 md:py-12">
      <div className="bg-black/60 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#C5A059] opacity-80"></div>
        
        <button 
          onClick={() => setView('hero')}
          className="absolute top-8 right-8 p-2 text-white/40 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-10 space-y-2">
          <h2 className="text-3xl font-light text-white serif tracking-tight">
            {view === 'login' && 'Welcome Back'}
            {view === 'signup' && 'Join our global trusted circle'}
            {view === 'invite' && 'Exclusive Entry'}
          </h2>
          <p className="text-[10px] text-white/50 uppercase font-black tracking-[0.3em]">
            {view === 'login' && 'Continue your journey, Madame'}
            {view === 'invite' && 'Redeem your referral invitation'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {(view === 'signup' || view === 'invite') && (
            <div className="space-y-2">
              <label className="text-[9px] uppercase font-black text-white/30 tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#C5A059] transition-colors" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="Madame's Name"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#C5A059]/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[9px] uppercase font-black text-white/30 tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#C5A059] transition-colors" size={18} />
              <input 
                type="email" 
                required
                placeholder="name@exclusive.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#C5A059]/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          {view === 'signup' && (
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest ml-1">Identity Verification</label>
              </div>
              <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setIdType('passport')}
                  className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${idType === 'passport' ? 'bg-[#C5A059] text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Passport
                </button>
                <button
                  type="button"
                  onClick={() => setIdType('dl')}
                  className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${idType === 'dl' ? 'bg-[#C5A059] text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Driver's License
                </button>
              </div>
              
              <div className="relative group cursor-pointer">
                <input 
                  type="file" 
                  accept="image/*,.pdf"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="w-full bg-white/5 border-2 border-dashed border-white/10 rounded-2xl py-8 px-4 flex flex-col items-center justify-center gap-3 group-hover:bg-white/10 group-hover:border-[#C5A059]/30 transition-all">
                  <Upload className="text-white/20 group-hover:text-[#C5A059] transition-colors" size={24} />
                  <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Upload Document Scan</p>
                    <p className="text-[8px] text-white/20 mt-1 uppercase tracking-widest">PDF, JPG or PNG (Max 10MB)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'invite' ? (
             <div className="space-y-2">
                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest ml-1">Invitation Code</label>
                <div className="relative group">
                  <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#C5A059] transition-colors" size={18} />
                  <input 
                    type="text" 
                    required
                    placeholder="ÉLYSIUM-XXXX-XXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#C5A059]/50 focus:bg-white/10 transition-all tracking-[0.2em] uppercase"
                  />
                </div>
              </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest ml-1">Secure Password</label>
                {view === 'login' && (
                  <button type="button" className="text-[8px] font-bold text-white/30 uppercase hover:text-white transition-colors">Forgot?</button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#C5A059] transition-colors" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#C5A059]/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#C5A059] text-white py-5 rounded-2xl font-black text-[10px] tracking-[0.4em] uppercase hover:brightness-110 transition-all shadow-2xl flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {view === 'login' && 'Authenticate'}
                {view === 'signup' && 'Submit Application'}
                {view === 'invite' && 'Validate Invitation'}
                {view === 'login' ? <Fingerprint size={16} /> : <Ticket size={16} />}
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-white/5 text-center space-y-4">
          {view === 'login' ? (
            <p className="text-[10px] text-white/30 font-medium">
              Have a referral code? 
              <button 
                onClick={() => setView('invite')}
                className="ml-2 text-[#C5A059] font-black uppercase tracking-widest hover:text-white transition-colors"
              >
                Redeem Code
              </button>
            </p>
          ) : (
            <p className="text-[10px] text-white/30 font-medium">
              Already a verified member?
              <button 
                onClick={() => setView('login')}
                className="ml-2 text-[#C5A059] font-black uppercase tracking-widest hover:text-white transition-colors"
              >
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative flex flex-col bg-stone-900 overflow-x-hidden">
      {/* Background Image - Aerial turquoise sanctuary with boats */}
      <div className="fixed inset-0 z-0 h-full w-full">
        <img 
          src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=2400" 
          alt="Luxury Sanctuary Coastline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Header */}
      <header className="relative w-full p-6 md:p-10 z-20 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-xl">
            <Crown className="text-[#C5A059]" size={20} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-normal text-white tracking-wide serif uppercase leading-none">
              HER Élysium
            </h1>
            <span className="text-[9px] uppercase tracking-[0.4em] font-medium text-white/60 mt-1">TRAVELS</span>
          </div>
        </div>
        
        {view === 'hero' && (
          <button 
            onClick={() => setView('login')}
            className="px-8 py-2.5 bg-transparent border border-white/30 rounded-lg text-white font-bold text-sm hover:bg-white/10 transition-all backdrop-blur-md"
          >
            Sign In
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center justify-center px-6 py-6 md:py-12 text-center">
        {view === 'hero' ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-4xl">
            <div className="space-y-6">
              <p className="text-[10px] md:text-[12px] uppercase font-bold tracking-[0.5em] text-[#C5A059]">AN INVITATION TO WANDER</p>
              <h2 className="text-4xl md:text-[5.5rem] font-normal text-white serif leading-tight tracking-tight">
                Where Luxury Meets<br />
                <span className="text-[#C5A059] italic">Liberation</span>
              </h2>
              <p className="text-sm md:text-xl text-white/80 max-w-2xl mx-auto font-medium leading-relaxed tracking-wide mt-8 px-4">
                A sanctuary of trust designed exclusively for women. <br className="hidden md:block" />
                Bespoke journeys, uncompromising safety and the freedom to roam the world on your own terms
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
                <button 
                  onClick={() => setView('signup')}
                  className="bg-[#C5A059] w-full sm:w-auto px-10 py-5 rounded-lg text-white font-bold text-sm tracking-wide shadow-2xl hover:brightness-110 transition-all flex items-center justify-center gap-3 group"
                >
                  Apply for Access
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white font-bold text-sm hover:bg-white/20 transition-all"
                  onClick={handleGuestEntry}
                >
                  Explore Journeys
                </button>
              </div>
              
              <button 
                onClick={() => setView('invite')}
                className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors flex items-center gap-2 group py-2"
              >
                Have referral code
              </button>
            </div>
          </div>
        ) : (
          <AuthForm />
        )}
      </main>

      {/* Bottom Pillars - Forces exactly 3 pillars in a single row */}
      <section className="relative z-20 w-full px-4 pb-12 pt-12 md:pb-16 flex flex-row items-start justify-center gap-4 sm:gap-12 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
        <Pillar 
          icon={<Shield size={24} strokeWidth={1.2} />} 
          title="Safety" 
          desc="Vetted experiences and 24/7 concierge protection" 
        />
        <Pillar 
          icon={<Star size={24} strokeWidth={1.2} />} 
          title="Exclusivity" 
          desc="Access reserved for discerning travelers" 
        />
        <Pillar 
          icon={<Users size={24} strokeWidth={1.2} />} 
          title="Freedom" 
          desc="Modular journeys tailored to your rhythm" 
        />
      </section>
    </div>
  );
};

const Pillar: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center text-center space-y-3 group cursor-default flex-1 max-w-[200px]">
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059]/20 transition-all duration-500 shadow-lg">
      {icon}
    </div>
    <div className="space-y-2">
      <h4 className="text-white font-medium serif text-lg md:text-xl tracking-tight leading-none">{title}</h4>
      <p className="text-white/50 text-[10px] md:text-[11px] leading-relaxed font-medium transition-colors group-hover:text-white/70">
        {desc}
      </p>
    </div>
  </div>
);

export default LandingPage;