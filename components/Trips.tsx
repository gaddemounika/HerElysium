
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ChevronRight, Clock, Briefcase, MessageSquare, Camera, Star } from 'lucide-react';
import { UserStatus } from '../types';

interface TripsProps {
  userStatus: UserStatus;
  onApplyAccess?: () => void;
}

const MOCK_PAST_JOURNEYS = [
  { id: 'p1', title: 'Arctic Aurora Sanctuary', location: 'Lapland, Finland', dates: 'Dec 15-21, 2025', image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=800' },
  { id: 'p2', title: 'Atacama Stargazing', location: 'Chile', dates: 'Oct 14-23, 2025', image: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=800' },
  { id: 'p3', title: 'The Cyclades Spirit', location: 'Santorini, Greece', dates: 'July 10-18, 2025', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800' },
  { id: 'p4', title: 'Kyoto Sanctuary', location: 'Kyoto, Japan', dates: 'April 2-9, 2025', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800' },
  { id: 'p5', title: 'Swiss Alpinism', location: 'St. Moritz, Switzerland', dates: 'Jan 10-15, 2025', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800' },
  { id: 'p6', title: 'Bali Spirit & Soul', location: 'Ubud, Indonesia', dates: 'Oct 20-27, 2024', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800' },
  { id: 'p7', title: 'Tuscany Harvest Table', location: 'Siena, Italy', dates: 'Sept 5-12, 2024', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800' },
  { id: 'p8', title: 'Parisian Spring Muse', location: 'Paris, France', dates: 'May 1-5, 2024', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800' },
  { id: 'p9', title: 'Namib Skeleton Coast', location: 'Swakopmund, Namibia', dates: 'Jan 8-16, 2024', image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800' },
  { id: 'p10', title: 'Marrakesh Nights', location: 'Marrakesh, Morocco', dates: 'May 14-20, 2023', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800' },
  { id: 'p11', title: 'Maldives Overwater Bliss', location: 'Male, Maldives', dates: 'Nov 8-16, 2022', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800' },
  { id: 'p12', title: 'Patagonia Glacier Trek', location: 'El Calafate, Argentina', dates: 'Nov 5-15, 2023', image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=800' },
  { id: 'p13', title: 'Serengeti Dawn Safari', location: 'Tanzania', dates: 'Aug 20-30, 2023', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
  { id: 'p14', title: 'Amalfi Coast Serenity', location: 'Positano, Italy', dates: 'June 1-8, 2023', image: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&q=80&w=800' }
];

const MEMBER_AVATARS = [
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', // Sophia
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100', // Elena
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100', // Aria
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=100', // Isabella
  'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=100', // Maya
];

const Trips: React.FC<TripsProps> = ({ userStatus, onApplyAccess }) => {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const navigate = useNavigate();
  const isGuest = userStatus === UserStatus.GUEST;

  const tripDates = "Dec 1-7, 2026";

  const handleOpenChat = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/concierge?tab=reykjavik');
  };

  const EmptyState = ({ title, desc }: { title: string, desc: string }) => (
    <div className="py-24 text-center space-y-6 animate-in fade-in zoom-in-95 duration-700">
      <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-300">
        <Briefcase size={40} strokeWidth={1.5} />
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-stone-800 serif">{title}</h3>
        <p className="text-stone-400 max-w-xs mx-auto text-sm font-medium leading-relaxed">{desc}</p>
      </div>
      {isGuest && (
        <div className="pt-4">
          <p className="text-[10px] font-black text-[#AF8E4D] uppercase tracking-[0.3em] mb-4">Verification Required</p>
          <button 
            onClick={onApplyAccess}
            className="bg-stone-900 text-white px-8 py-4 rounded-full font-black text-[10px] tracking-[0.3em] hover:bg-[#AF8E4D] transition-all shadow-xl"
          >
            APPLY FOR FULL ACCESS
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-bold text-stone-900 serif leading-none">My Journeys</h2>
          <p className="text-stone-400 text-sm font-medium">Your curated itinerary and travel history</p>
        </div>
        {!isGuest && (
          <div className="bg-white/50 backdrop-blur-xl p-1.5 rounded-2xl flex border border-stone-100 shadow-sm">
            <button 
              onClick={() => setTab('upcoming')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab === 'upcoming' ? 'bg-stone-900 shadow-lg text-white' : 'text-stone-400 hover:text-stone-600'}`}
            >
              Upcoming
            </button>
            <button 
              onClick={() => setTab('past')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab === 'past' ? 'bg-stone-900 shadow-lg text-white' : 'text-stone-400 hover:text-stone-600'}`}
            >
              Past
            </button>
          </div>
        )}
      </div>

      {(tab === 'upcoming' || isGuest) ? (
        <div className="space-y-6">
          {!isGuest ? (
            <div 
              className="bg-white rounded-[3rem] border border-stone-100 luxury-shadow overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-700"
              onClick={() => navigate('/trip/5')}
            >
              <div className="h-64 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000" alt="Reykjavik trip" />
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-8 left-8 flex gap-3">
                  <span className="bg-white/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-[10px] font-black tracking-widest text-stone-900 uppercase shadow-lg">Confirmed</span>
                  <span className="bg-emerald-500 px-4 py-2 rounded-full text-[10px] font-black tracking-widest text-white uppercase shadow-lg shadow-emerald-500/20">Vetted</span>
                </div>
                
                {/* Floating Chat Button on Image */}
                <button 
                  onClick={handleOpenChat}
                  className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-md px-6 py-3 rounded-2xl text-[10px] font-black tracking-widest text-stone-900 uppercase shadow-2xl flex items-center gap-2 hover:bg-[#AF8E4D] hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 z-20"
                >
                  <MessageSquare size={16} className="text-[#AF8E4D] group-hover:text-white" />
                  Circle Group Chat
                </button>
              </div>
              <div className="p-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-stone-900 serif">Reykjavik Wellness</h3>
                    <div className="flex items-center gap-6 text-stone-400 text-[11px] font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-2"><MapPin size={16} className="text-[#AF8E4D]" /> Iceland</span>
                      <span className="flex items-center gap-2"><Calendar size={16} className="text-[#AF8E4D]" /> {tripDates}</span>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-[10px] text-stone-400 font-black uppercase tracking-[0.3em] mb-2">Circle Vibe Match</p>
                    <div className="flex items-center gap-2 text-[#AF8E4D] font-black text-xl tracking-tighter">
                      <Clock size={18} /> 99% Compatibility
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <EmptyState 
              title="No upcoming journeys" 
              desc="Explore our curated portfolio and request an invitation to start your next odyssey."
            />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {MOCK_PAST_JOURNEYS.map((trip, tripIdx) => (
            <div 
              key={trip.id} 
              className="bg-white rounded-[2.5rem] border border-stone-100 luxury-shadow overflow-hidden group hover:shadow-xl transition-all duration-500"
            >
              <div className="h-56 relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={trip.image} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000" alt={trip.title} />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-6 left-6">
                  <span className="bg-stone-900/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-[9px] font-black tracking-widest text-white uppercase">Completed</span>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-stone-900 serif leading-none">{trip.title}</h3>
                    <p className="text-stone-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 pt-1">
                      <MapPin size={12} className="text-[#AF8E4D]" /> {trip.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-stone-300 uppercase tracking-widest">{trip.dates}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-stone-50 flex justify-between items-center">
                  <div className="flex -space-x-2">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-stone-100 overflow-hidden">
                        <img src={MEMBER_AVATARS[(tripIdx + i) % MEMBER_AVATARS.length]} className="w-full h-full object-cover" alt="Vetted Member" />
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-stone-50 flex items-center justify-center text-[8px] font-black text-stone-400">
                      +8
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-[#AF8E4D] hover:text-stone-900 transition-colors">
                    <Camera size={14} /> View Memory Log
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trips;
