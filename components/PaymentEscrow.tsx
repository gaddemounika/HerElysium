
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  ChevronLeft, 
  ArrowRight, 
  CheckCircle2, 
  Building, 
  Globe, 
  Info,
  ShieldAlert,
  Calendar,
  MapPin,
  Fingerprint
} from 'lucide-react';

const TRIP_DATA_MINI: Record<string, any> = {
  '1': { title: 'Tuscany Harvest', price: 6500, deposit: 1500, location: 'Italy', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800' },
  '2': { title: 'Kyoto Sanctuary', price: 9200, deposit: 2500, location: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800' },
  '5': { title: 'Reykjavik Wellness', price: 5900, deposit: 1500, location: 'Iceland', image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=800' }
};

const PaymentEscrow: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [stage, setStage] = useState<'details' | 'processing' | 'success'>('details');
  const [method, setMethod] = useState<'card' | 'wire'>('card');
  
  const trip = useMemo(() => TRIP_DATA_MINI[id || '1'] || TRIP_DATA_MINI['1'], [id]);

  const handlePayment = () => {
    setStage('processing');
    setTimeout(() => {
      setStage('success');
    }, 2500);
  };

  if (stage === 'success') {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-10 animate-in zoom-in-95 duration-700">
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-100">
            <CheckCircle2 size={64} />
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-emerald-200 animate-ping opacity-20"></div>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-stone-900 serif italic">Deposit Secured</h2>
          <p className="text-stone-500 font-medium max-w-md mx-auto leading-relaxed">
            Your invitation request is now being prioritized. Funds are held in our secure Élysium Escrow and will only be released upon peer vetting and itinerary confirmation.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-stone-100 luxury-shadow space-y-6 text-left">
          <div className="flex justify-between items-center pb-4 border-b border-stone-50">
            <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Transaction Reference</span>
            <span className="text-xs font-mono font-bold text-stone-900">ELY-INV-8821-XP</span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center text-[#AF8E4D]">
                 <ShieldCheck size={20} />
               </div>
               <div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Next Step</p>
                 <p className="text-sm font-bold text-stone-900">Personal Concierge Vetting Interview</p>
               </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate(`/trip/${id || '1'}`)}
          className="w-full bg-stone-900 text-white py-6 rounded-full font-black text-[11px] uppercase tracking-[0.4em] hover:bg-[#AF8E4D] transition-all shadow-2xl"
        >
          Return to Journey Details
        </button>
      </div>
    );
  }

  if (stage === 'processing') {
    return (
      <div className="max-w-2xl mx-auto py-32 text-center space-y-12">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-[#AF8E4D]/20 border-t-[#AF8E4D] rounded-full animate-spin mx-auto"></div>
          <Lock className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#AF8E4D]" size={32} />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-stone-900 serif">Securing Funds</h2>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 text-[10px] font-black text-stone-400 uppercase tracking-[0.3em]">
               <Globe size={14} className="animate-pulse" /> Global Clearing Active
            </div>
            <p className="text-stone-400 text-sm italic serif">Awaiting banking handshake...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-40 animate-in fade-in duration-700">
      <div className="flex items-center gap-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white border border-stone-100 rounded-full text-stone-400 hover:text-stone-900 transition-all shadow-sm"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-stone-900 serif">Request Invitation</h2>
          <p className="text-stone-400 text-sm font-medium">Secure your place in the circle</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white p-10 rounded-[3rem] border border-stone-100 luxury-shadow space-y-8">
            <div className="flex items-center justify-between border-b border-stone-50 pb-6">
              <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Payment Method</h3>
              <div className="flex items-center gap-2 text-[9px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full">
                <ShieldCheck size={12} /> Encrypted
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <PaymentOption 
                active={method === 'card'} 
                onClick={() => setMethod('card')}
                icon={<CreditCard size={20} />}
                label="Premium Card"
                desc="Amex, Visa Infinite"
               />
               <PaymentOption 
                active={method === 'wire'} 
                onClick={() => setMethod('wire')}
                icon={<Building size={20} />}
                label="Bank Transfer"
                desc="Direct Wire / SWIFT"
               />
            </div>

            {method === 'card' ? (
              <div className="space-y-6 pt-4 animate-in fade-in duration-500">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-stone-300 ml-2">Cardholder Name</label>
                  <input type="text" placeholder="Madame's Full Name" className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-[#AF8E4D] font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-stone-300 ml-2">Card Details</label>
                  <div className="relative">
                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-[#AF8E4D] font-medium" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                       <div className="w-8 h-5 bg-stone-200 rounded opacity-50"></div>
                       <div className="w-8 h-5 bg-[#AF8E4D] rounded opacity-50"></div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-stone-300 ml-2">Expiry</label>
                    <input type="text" placeholder="MM / YY" className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-[#AF8E4D] font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-stone-300 ml-2">CVV</label>
                    <input type="text" placeholder="•••" className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-[#AF8E4D] font-medium" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 bg-stone-50 rounded-[2rem] space-y-4 animate-in fade-in duration-500">
                <div className="flex items-start gap-4">
                  <Info className="text-[#AF8E4D] mt-1 shrink-0" size={18} />
                  <p className="text-xs text-stone-500 leading-relaxed font-medium">
                    Bank transfers require a 24-hour clearing period. Our concierge will provide unique SWIFT/IBAN instructions via your secure message channel once the request is initiated.
                  </p>
                </div>
              </div>
            )}
            
            <div className="pt-6">
              <button 
                onClick={handlePayment}
                className="w-full bg-stone-900 text-white py-6 rounded-full font-black text-[11px] uppercase tracking-[0.4em] hover:bg-[#AF8E4D] transition-all shadow-xl flex items-center justify-center gap-3 group"
              >
                Secure Deposit Funds
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center justify-center gap-3 mt-6 text-[9px] font-black text-stone-300 uppercase tracking-widest">
                <Lock size={12} /> ISO-27001 Certified &bull; Funds Held in Escrow
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <section className="bg-stone-900 rounded-[3rem] overflow-hidden text-white luxury-shadow flex flex-col">
             <div className="h-48 relative">
               <img src={trip.image} className="w-full h-full object-cover opacity-50" alt={trip.title} />
               <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
               <div className="absolute bottom-6 left-8">
                  <h4 className="text-2xl font-bold serif leading-none">{trip.title}</h4>
                  <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-1 flex items-center gap-1.5">
                    <MapPin size={12} className="text-[#AF8E4D]" /> {trip.location}
                  </p>
               </div>
             </div>
             
             <div className="p-10 space-y-8 flex-1">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-medium">
                    <span className="text-stone-400">Estimated Total</span>
                    <span>${trip.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#AF8E4D]">Initiation Deposit</p>
                      <p className="text-3xl font-black tracking-tighter">${trip.deposit.toLocaleString()}</p>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-stone-500 pb-1">Due Now</span>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5 space-y-6">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-stone-500">Escrow Philosophy</h5>
                  <div className="space-y-4">
                    <EscrowFeature icon={<ShieldCheck size={16} />} text="100% Refundable until vetting is confirmed" />
                    <EscrowFeature icon={<Fingerprint size={16} />} text="Peer compatibility verification active" />
                    <EscrowFeature icon={<ShieldAlert size={16} />} text="Zero funds released until arrival" />
                  </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const PaymentOption: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string, desc: string }> = ({ active, onClick, icon, label, desc }) => (
  <button 
    onClick={onClick}
    className={`p-6 rounded-[2rem] border text-left transition-all group ${
      active 
        ? 'bg-stone-900 border-stone-900 text-white shadow-xl scale-[1.02]' 
        : 'bg-white border-stone-100 text-stone-400 hover:border-stone-300'
    }`}
  >
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${active ? 'bg-white/10 text-[#AF8E4D]' : 'bg-stone-50 text-stone-300 group-hover:text-stone-900'}`}>
      {icon}
    </div>
    <p className="text-xs font-black uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-[10px] font-medium ${active ? 'text-stone-400' : 'text-stone-300'}`}>{desc}</p>
  </button>
);

const EscrowFeature: React.FC<{ icon: React.ReactNode, text: string }> = ({ icon, text }) => (
  <div className="flex items-start gap-3 text-[10px] font-medium text-stone-300">
    <div className="text-[#AF8E4D] shrink-0 mt-0.5">{icon}</div>
    {text}
  </div>
);

export default PaymentEscrow;
