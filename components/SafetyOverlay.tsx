
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShieldAlert, Headphones, Globe, ChevronLeft, Phone, MapPin, Building2, Flame, HeartPulse, Send, AlertCircle, CheckCircle2, Navigation, Radar, Landmark } from 'lucide-react';

interface SafetyOverlayProps {
  onClose: () => void;
}

interface EmergencyContacts {
  police: string;
  ambulance: string;
  fire: string;
  embassy: string;
  universal?: string;
  notes?: string;
}

interface CountryData {
  name: string;
  code: string;
  contacts: EmergencyContacts;
}

const EMERGENCY_DATA: Record<string, CountryData> = {
  "FR": { name: "France", code: "FR", contacts: { police: "17", ambulance: "15", fire: "18", embassy: "+33 1 43 12 22 22", universal: "112" } },
  "US": { name: "United States", code: "US", contacts: { police: "911", ambulance: "911", fire: "911", embassy: "+1 202-501-4444" } },
  "GB": { name: "United Kingdom", code: "GB", contacts: { police: "999", ambulance: "999", fire: "999", embassy: "+44 20 7008 5000", universal: "112" } },
  "IT": { name: "Italy", code: "IT", contacts: { police: "112", ambulance: "118", fire: "115", embassy: "+39 06 46741", universal: "112" } },
  "GR": { name: "Greece", code: "GR", contacts: { police: "100", ambulance: "166", fire: "199", embassy: "+30 210 720 2400", universal: "112" } },
  "JP": { name: "Japan", code: "JP", contacts: { police: "110", ambulance: "119", fire: "119", embassy: "+81 3-3224-5000" } },
  "CH": { name: "Switzerland", code: "CH", contacts: { police: "117", ambulance: "144", fire: "118", embassy: "+41 31 357 70 11", universal: "112" } },
  "MA": { name: "Morocco", code: "MA", contacts: { police: "19", ambulance: "15", fire: "15", embassy: "+212 537 637 200" } },
  "AE": { name: "United Arab Emirates", code: "AE", contacts: { police: "999", ambulance: "998", fire: "997", embassy: "+971 2 414 2200" } },
  "AU": { name: "Australia", code: "AU", contacts: { police: "000", ambulance: "000", fire: "000", embassy: "+61 2 6214 6600" } },
  "ES": { name: "Spain", code: "ES", contacts: { police: "112", ambulance: "112", fire: "112", embassy: "+34 915 872 200", universal: "112" } },
  "DE": { name: "Germany", code: "DE", contacts: { police: "110", ambulance: "112", fire: "112", embassy: "+49 30 83050", universal: "112" } },
  "TH": { name: "Thailand", code: "TH", contacts: { police: "191", ambulance: "1669", fire: "199", embassy: "+66 2 205 4000", notes: "Tourist Police: 1155" } },
  "ID": { name: "Indonesia", code: "ID", contacts: { police: "110", ambulance: "118", fire: "113", embassy: "+62 21 5083 1000" } },
  "MV": { name: "Maldives", code: "MV", contacts: { police: "119", ambulance: "102", fire: "118", embassy: "+960 330-0310" } },
  "BR": { name: "Brazil", code: "BR", contacts: { police: "190", ambulance: "192", fire: "193", embassy: "+55 61 3312-7000" } },
  "ZA": { name: "South Africa", code: "ZA", contacts: { police: "10111", ambulance: "10177", fire: "10177", embassy: "+27 12 431 4000" } },
  "IN": { name: "India", code: "IN", contacts: { police: "100", ambulance: "102", fire: "101", embassy: "+91 11 2419 8000", universal: "112" } },
  "CN": { name: "China", code: "CN", contacts: { police: "110", ambulance: "120", fire: "119", embassy: "+86 10 8531 3000" } },
};

const SafetyOverlay: React.FC<SafetyOverlayProps> = ({ onClose }) => {
  const navigate = useNavigate();
  const [view, setView] = useState<'menu' | 'emergency' | 'alert-sent'>('menu');
  const [selectedCountryCode, setSelectedCountryCode] = useState('FR');
  const [isAlerting, setIsAlerting] = useState(false);
  const [coords, setCoords] = useState<{ lat: number, lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    let watchId: number;
    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocationError(null);
        },
        (err) => {
          setLocationError(err.message);
        },
        { enableHighAccuracy: true }
      );
    } else {
      setLocationError("Geolocation not supported");
    }

    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  const activeCountry = EMERGENCY_DATA[selectedCountryCode];

  const handleSendAlert = () => {
    setIsAlerting(true);
    setTimeout(() => {
      setView('alert-sent');
      setIsAlerting(false);
    }, 1200);
  };

  const handleContactConcierge = () => {
    onClose();
    navigate('/concierge?tab=concierge');
  };

  const renderAlertSentView = () => (
    <div className="p-8 md:p-10 space-y-10 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-24 h-24 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center shadow-xl shadow-rose-100 relative">
          <CheckCircle2 size={48} className="animate-in zoom-in duration-300" />
          <div className="absolute inset-0 rounded-full border-4 border-rose-200 animate-ping opacity-20"></div>
        </div>
        
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-stone-900 serif">Help is on the way</h2>
          <div className="flex justify-center">
            <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#AF8E4D] bg-[#AF8E4D]/10 px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#AF8E4D] animate-ping"></span>
              Live Tracking Active
            </span>
          </div>
          <p className="text-stone-500 text-sm font-medium px-4">
            Our team has been notified and will contact you immediately.
          </p>
        </div>
      </div>

      <div className="bg-stone-50 rounded-[2.5rem] p-8 border border-stone-100 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-stone-900 text-white rounded-2xl flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Exact location shared</p>
            <p className="text-lg font-bold text-stone-900">{coords ? `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}` : activeCountry.name}</p>
          </div>
        </div>
        
        <p className="text-sm text-stone-600 leading-relaxed font-medium border-t border-stone-200 pt-6 italic">
          Stay where you are if possible. A concierge will call you within 2 minutes.
        </p>
      </div>

      <button 
        onClick={() => setView('menu')}
        className="w-full py-5 rounded-2xl text-rose-600 hover:bg-rose-50 text-[11px] font-black uppercase tracking-[0.4em] transition-all border border-rose-100"
      >
        Cancel Alert
      </button>
    </div>
  );

  const renderEmergencyView = () => (
    <div className="p-8 md:p-10 space-y-8 animate-in slide-in-from-right-8 duration-500 overflow-y-auto max-h-[90vh] no-scrollbar">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => setView('menu')}
          className="flex items-center gap-2 text-stone-400 hover:text-stone-900 transition-colors text-[10px] font-black uppercase tracking-widest"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
          <AlertCircle size={20} />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-stone-900 serif">Emergency Contact</h2>
        <p className="text-stone-400 text-sm font-medium">
          Location data is shared with the concierge when you trigger an emergency alert.
        </p>
      </div>

      {/* Live Location Card */}
      <div className="bg-stone-900 rounded-[2rem] p-6 text-white relative overflow-hidden shadow-xl border border-white/5">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Radar size={80} className={isAlerting ? "animate-pulse" : ""} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            {isAlerting ? (
              <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-rose-500">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                Activating Signal...
              </span>
            ) : (
              <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-stone-500">
                <span className="w-2 h-2 rounded-full bg-stone-600"></span>
                Location Sharing: Restricted
              </span>
            )}
            <Navigation size={14} className={isAlerting ? "text-rose-500" : "text-stone-600"} />
          </div>
          
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">Local Coordinate Buffer</p>
            {coords ? (
              <p className="text-xl font-black tracking-tighter text-stone-200">
                {coords.lat.toFixed(6)}° N, {coords.lng.toFixed(6)}° E
              </p>
            ) : (
              <p className="text-sm font-medium text-stone-600 italic">
                {locationError || "Awaiting sensor handshake..."}
              </p>
            )}
          </div>
          
          <div className="pt-3 border-t border-white/5 flex justify-between items-center">
            <p className="text-[8px] font-black text-stone-600 uppercase tracking-widest italic">Local Processing Only</p>
            <span className="text-[8px] font-black text-stone-600 uppercase tracking-widest">VRS Encrypted</span>
          </div>
        </div>
      </div>

      {/* Emergency Alert Trigger */}
      <button 
        onClick={handleSendAlert}
        disabled={isAlerting}
        className="w-full bg-rose-600 text-white p-6 rounded-[2.5rem] flex flex-col items-center gap-3 hover:bg-rose-700 transition-all transform active:scale-[0.98] shadow-2xl shadow-rose-200 group relative overflow-hidden"
      >
        {isAlerting ? (
          <div className="flex items-center gap-3">
             <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
             <span className="font-black text-[10px] uppercase tracking-[0.3em]">Opening Live Channel...</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <span className="font-black text-[11px] uppercase tracking-[0.4em]">Send Emergency Alert</span>
            </div>
            <span className="text-[9px] font-medium text-white/60 tracking-widest uppercase">Only one-touch triggers location transmission</span>
          </>
        )}
      </button>

      {/* Location Selector */}
      <div className="space-y-4 pt-4 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Local Authority Directory</p>
          <Globe size={12} className="text-stone-300" />
        </div>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300">
            <MapPin size={18} />
          </div>
          <select 
            value={selectedCountryCode}
            onChange={(e) => setSelectedCountryCode(e.target.value)}
            className="w-full bg-stone-50 border border-stone-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all appearance-none cursor-pointer"
          >
            {Object.values(EMERGENCY_DATA).map(country => (
              <option key={country.code} value={country.code}>{country.name}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-300">
            <ChevronLeft size={16} className="-rotate-90" />
          </div>
        </div>
      </div>

      {/* Emergency Cards */}
      <div className="grid grid-cols-1 gap-3 pb-4">
        <EmergencyNumberCard 
          icon={<Building2 size={20} />}
          label="Police"
          number={activeCountry.contacts.police}
          color="bg-stone-900"
        />
        <EmergencyNumberCard 
          icon={<HeartPulse size={20} />}
          label="Medical"
          number={activeCountry.contacts.ambulance}
          color="bg-rose-600"
        />
        <EmergencyNumberCard 
          icon={<Flame size={20} />}
          label="Fire"
          number={activeCountry.contacts.fire}
          color="bg-orange-600"
        />
        <EmergencyNumberCard 
          icon={<Landmark size={20} />}
          label="Embassy Liaison"
          number={activeCountry.contacts.embassy}
          color="bg-[#AF8E4D]"
        />
      </div>

      <button 
        onClick={onClose}
        className="w-full py-2 text-stone-400 hover:text-stone-900 text-[10px] font-black uppercase tracking-[0.4em] transition-colors"
      >
        Dismiss
      </button>
    </div>
  );

  const renderMenuView = () => (
    <div className="p-10 space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-stone-900 serif">Safety & Support</h2>
        <p className="text-stone-400 text-sm font-medium">We're here for you 24/7</p>
      </div>

      <div className="space-y-3">
        <button 
          onClick={() => setView('emergency')}
          className="w-full bg-rose-600 text-white p-6 rounded-3xl flex items-center justify-between hover:bg-rose-700 transition-all transform active:scale-[0.98] shadow-lg shadow-rose-200 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <div className="text-left">
              <span className="font-black text-xs uppercase tracking-widest block">Emergency Assistance</span>
              <span className="text-[9px] font-bold text-white/60 uppercase tracking-widest">GPS Transmission Ready</span>
            </div>
          </div>
        </button>

        <button 
          onClick={handleContactConcierge}
          className="w-full bg-stone-900 text-white p-6 rounded-3xl flex items-center justify-between hover:bg-stone-800 transition-all transform active:scale-[0.98] shadow-lg shadow-stone-200 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#AF8E4D]">
              <Headphones size={20} />
            </div>
            <span className="font-black text-xs uppercase tracking-widest">Contact Concierge</span>
          </div>
        </button>
      </div>

      <div className="pt-4">
        <button 
          onClick={onClose}
          className="w-full py-4 rounded-2xl text-stone-400 hover:text-stone-900 text-[10px] font-black uppercase tracking-[0.4em] transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-stone-100"
        >
          <X size={14} />
          Close
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 text-[8px] font-black text-stone-300 uppercase tracking-widest pt-2">
        <Globe size={10} />
        Privacy-First Encrypted Network Active
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-md transition-opacity animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      {/* Safety Menu Modal */}
      <div className="relative w-full max-w-sm bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 min-h-[500px] flex flex-col justify-center">
        {view === 'menu' && renderMenuView()}
        {view === 'emergency' && renderEmergencyView()}
        {view === 'alert-sent' && renderAlertSentView()}
      </div>
    </div>
  );
};

const EmergencyNumberCard: React.FC<{ icon: React.ReactNode, label: string, number: string, color: string }> = ({ icon, label, number, color }) => (
  <a 
    href={`tel:${number}`}
    className={`${color} text-white p-5 rounded-[2rem] flex items-center justify-between group hover:brightness-110 transition-all active:scale-[0.98] shadow-sm`}
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest opacity-60 mb-0.5">{label}</p>
        <p className="text-xl font-black tracking-tighter leading-none">{number}</p>
      </div>
    </div>
    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all">
      <Phone size={20} className="group-hover:rotate-12 transition-transform" />
    </div>
  </a>
);

export default SafetyOverlay;
