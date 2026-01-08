
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Clock, Search, SlidersHorizontal, ChevronRight, Sparkles, Calendar, X, Check, Compass, MessageSquare } from 'lucide-react';
import { UserStatus } from '../types';

interface AllJourneysProps {
  userStatus: UserStatus;
  onApplyAccess?: () => void;
}

const EXTENSIVE_JOURNEYS = [
  { 
    id: '1', title: 'Tuscany Harvest', location: 'Italy', duration: '7 days', dates: 'Oct 12-19, 2026', category: 'Cultural',
    interested: 3, going: 8, image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1200', price: '$6,500' 
  },
  { 
    id: '2', title: 'Kyoto Sanctuary', location: 'Japan', duration: '10 days', dates: 'Mar 25 - Apr 3, 2026', category: 'Wellness',
    interested: 5, going: 12, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200', price: '$9,200' 
  },
  { 
    id: '3', title: 'The Cyclades', location: 'Greece', duration: '8 days', dates: 'June 10-18, 2026', category: 'Island',
    interested: 12, going: 15, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200', price: '$7,800' 
  },
  { 
    id: '4', title: 'Arctic Aurora', location: 'Finland', duration: '6 days', dates: 'Dec 15-21, 2026', category: 'Polar',
    interested: 18, going: 6, image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=1200', price: '$8,900' 
  },
  { 
    id: '5', title: 'Reykjavik Wellness', location: 'Iceland', duration: '6 days', dates: 'Dec 1-7, 2026', category: 'Polar',
    interested: 9, going: 11, image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=1200', price: '$5,900' 
  },
  { 
    id: '8', title: 'Atacama Stargazing', location: 'Chile', duration: '9 days', dates: 'Nov 14-23, 2026', category: 'Oasis',
    interested: 14, going: 5, image: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1200', price: '$8,400' 
  },
  { 
    id: '9', title: 'Swiss Alpinism', location: 'Switzerland', duration: '5 days', dates: 'Feb 10-15, 2026', category: 'Adventure',
    interested: 22, going: 4, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1200', price: '$11,000' 
  },
  { 
    id: '10', title: 'Provence Bloom', location: 'France', duration: '6 days', dates: 'June 20-26, 2026', category: 'Cultural',
    interested: 31, going: 10, image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=1200', price: '$5,800' 
  },
  { 
    id: '11', title: 'Marrakesh Nights', location: 'Morocco', duration: '6 days', dates: 'Oct 5-11, 2026', category: 'Oasis',
    interested: 45, going: 12, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200', price: '$4,200' 
  },
  { 
    id: '12', title: 'Bora Bora Azure', location: 'Polynesia', duration: '9 days', dates: 'Jan 15-24, 2026', category: 'Island',
    interested: 19, going: 3, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200', price: '$15,000' 
  },
  { 
    id: '13', title: 'Parisian Muse', location: 'France', duration: '4 days', dates: 'May 12-16, 2026', category: 'City',
    interested: 82, going: 25, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200', price: '$3,800' 
  },
  { 
    id: '14', title: 'Namib Silence', location: 'Namibia', duration: '8 days', dates: 'July 8-16, 2026', category: 'Oasis',
    interested: 26, going: 5, image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=1200', price: '$9,800' 
  }
];

const AllJourneys: React.FC<AllJourneysProps> = ({ userStatus, onApplyAccess }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Advanced Filter States
  const [priceFilter, setPriceFilter] = useState<'all' | 'under-5' | '5-10' | 'over-10'>('all');
  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'medium' | 'long'>('all');

  const navigate = useNavigate();
  const isGuest = userStatus === UserStatus.GUEST;

  const categories = ['All', 'Wellness', 'Cultural', 'Adventure', 'Island', 'Oasis', 'Polar', 'City', 'Coastal'];

  const getPriceValue = (priceStr: string) => {
    return parseInt(priceStr.replace(/[$,]/g, ''), 10);
  };

  const getDurationValue = (durationStr: string) => {
    return parseInt(durationStr.split(' ')[0], 10);
  };

  const filteredJourneys = useMemo(() => {
    return EXTENSIVE_JOURNEYS.filter(journey => {
      const matchesSearch = journey.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            journey.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || journey.category === activeCategory;
      
      const priceVal = getPriceValue(journey.price);
      const matchesPrice = priceFilter === 'all' || 
        (priceFilter === 'under-5' && priceVal < 5000) ||
        (priceFilter === '5-10' && priceVal >= 5000 && priceVal <= 10000) ||
        (priceFilter === 'over-10' && priceVal > 10000);

      const durVal = getDurationValue(journey.duration);
      const matchesDuration = durationFilter === 'all' ||
        (durationFilter === 'short' && durVal <= 5) ||
        (durationFilter === 'medium' && durVal > 5 && durVal <= 8) ||
        (durationFilter === 'long' && durVal > 8);

      return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
    });
  }, [searchTerm, activeCategory, priceFilter, durationFilter]);

  const activeFilterCount = (priceFilter !== 'all' ? 1 : 0) + (durationFilter !== 'all' ? 1 : 0);

  const handleJourneyClick = (id: string) => {
    if (isGuest && onApplyAccess) {
      onApplyAccess();
    } else {
      navigate(`/trip/${id}`);
    }
  };

  const clearFilters = () => {
    setPriceFilter('all');
    setDurationFilter('all');
    setActiveCategory('All');
    setSearchTerm('');
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-1000 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-stone-100 pb-10">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-stone-900 serif leading-none">The Élysium Portfolio</h2>
          <p className="text-stone-400 text-sm font-medium">Explore our full registry of curated sanctuaries</p>
        </div>
        <div className="relative group w-full md:w-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-[#AF8E4D] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 bg-white border border-stone-100 rounded-full py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-[#AF8E4D] focus:ring-1 focus:ring-[#AF8E4D]/10 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === cat 
                  ? 'bg-stone-900 text-white shadow-xl' 
                  : 'bg-white text-stone-400 hover:text-stone-900 border border-stone-50'
              }`}
            >
              {cat}
            </button>
          ))}
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`ml-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all border px-5 py-2.5 rounded-full ${
              isFilterOpen || activeFilterCount > 0 
                ? 'bg-[#AF8E4D]/10 border-[#AF8E4D]/20 text-[#AF8E4D]' 
                : 'text-stone-300 hover:text-stone-900 border-transparent'
            }`}
          >
            <SlidersHorizontal size={14} /> 
            More Filters
            {activeFilterCount > 0 && (
              <span className="ml-1 w-4 h-4 rounded-full bg-[#AF8E4D] text-white flex items-center justify-center text-[8px]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filter Laboratory Drawer */}
        {isFilterOpen && (
          <div className="bg-stone-50/80 backdrop-blur-md rounded-[2.5rem] p-10 border border-stone-100 animate-in slide-in-from-top-4 duration-500 luxury-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-300 flex items-center gap-2">
                   Odyssey Valuation
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'under-5', label: 'Under $5k' },
                    { id: '5-10', label: '$5k - $10k' },
                    { id: 'over-10', label: 'Signature ($10k+)' }
                  ].map(opt => (
                    <button 
                      key={opt.id}
                      onClick={() => setPriceFilter(opt.id as any)}
                      className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                        priceFilter === opt.id 
                          ? 'bg-stone-900 text-white border-stone-900 shadow-md' 
                          : 'bg-white text-stone-400 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {priceFilter === opt.id && <Check size={10} />}
                        {opt.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-300">
                   Journey Cadence
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'short', label: 'Short (< 5 days)' },
                    { id: 'medium', label: 'Classic (5-8 days)' },
                    { id: 'long', label: 'Extended (8+ days)' }
                  ].map(opt => (
                    <button 
                      key={opt.id}
                      onClick={() => setDurationFilter(opt.id as any)}
                      className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                        durationFilter === opt.id 
                          ? 'bg-stone-900 text-white border-stone-900 shadow-md' 
                          : 'bg-white text-stone-400 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {durationFilter === opt.id && <Check size={10} />}
                        {opt.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-10 pt-10 border-t border-stone-200/50">
              <p className="text-[10px] font-bold text-stone-400 italic">
                {filteredJourneys.length} sanctuaries match your criteria
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={clearFilters}
                  className="text-[10px] font-black uppercase tracking-widest text-stone-300 hover:text-rose-500 transition-colors flex items-center gap-2"
                >
                  <X size={12} /> Clear All
                </button>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="bg-stone-900 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#AF8E4D] transition-all"
                >
                  View Results
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {filteredJourneys.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-16">
          {filteredJourneys.map((trip) => (
            <div 
              key={trip.id} 
              onClick={() => handleJourneyClick(trip.id)}
              className="group cursor-pointer space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700"
            >
              <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-md">
                <img src={trip.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={trip.title} />
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[9px] font-black tracking-widest text-stone-900 uppercase shadow-sm">
                    {trip.category}
                  </span>
                </div>
                <div className="absolute bottom-6 right-6 bg-white px-5 py-2 rounded-full text-[10px] font-black tracking-tight text-stone-900 shadow-xl">
                  From {trip.price}
                </div>
              </div>

              <div className="px-2 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-bold text-stone-900 serif leading-none">{trip.title}</h4>
                    <div className="flex flex-col gap-2 mt-2">
                      <div className="flex items-center gap-2 text-stone-400 text-xs font-medium">
                        <MapPin size={12} className="text-[#AF8E4D]" /> {trip.location}
                      </div>
                      <div className="flex items-center gap-2 text-stone-500 text-[10px] font-black uppercase tracking-widest">
                        <Calendar size={12} className="text-[#AF8E4D]" /> {trip.dates}
                        <span className="mx-1 opacity-20">|</span>
                        <Clock size={12} className="text-[#AF8E4D]" /> {trip.duration}
                      </div>
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-stone-100 flex items-center justify-center text-[10px] font-bold text-stone-400">
                      <Users size={12} />
                    </div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-[#AF8E4D] flex items-center justify-center text-[10px] font-bold text-white">
                      +{trip.interested}
                    </div>
                  </div>
                </div>
                
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#AF8E4D] opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  View Detailed Narrative <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 px-10 text-center space-y-10 bg-white rounded-[3.5rem] border border-stone-100 luxury-shadow animate-in zoom-in-95 duration-700">
          <div className="space-y-6">
            <div className="w-24 h-24 bg-[#AF8E4D]/5 rounded-full flex items-center justify-center mx-auto text-[#AF8E4D] shadow-inner">
              <Compass size={40} className="animate-spin-slow" />
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-bold text-stone-900 serif italic">A Moment of Quiet</h3>
              <p className="text-stone-400 text-sm max-w-md mx-auto leading-relaxed font-medium">
                Your specific criteria haven't matched our current seasonal portfolio. While these sanctuaries are mapped, our concierge can still curate a bespoke itinerary specifically for your rhythm.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={clearFilters}
              className="w-full sm:w-auto px-10 py-5 bg-stone-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#AF8E4D] transition-all shadow-xl shadow-stone-200"
            >
              Reset Search Parameters
            </button>
            {!isGuest && (
              <button 
                onClick={() => navigate('/concierge?tab=concierge')}
                className="w-full sm:w-auto px-10 py-5 bg-white border border-stone-100 text-stone-500 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:border-[#AF8E4D] hover:text-[#AF8E4D] transition-all flex items-center justify-center gap-3"
              >
                <MessageSquare size={16} className="text-[#AF8E4D]" />
                Consult Concierge
              </button>
            )}
          </div>
          
          <div className="pt-4 flex items-center justify-center gap-3">
             <div className="w-1.5 h-1.5 rounded-full bg-stone-100"></div>
             <p className="text-[9px] font-black text-stone-200 uppercase tracking-[0.5em]">Private Portfolio Discovery</p>
             <div className="w-1.5 h-1.5 rounded-full bg-stone-100"></div>
          </div>
        </div>
      )}

      {isGuest && (
        <div className="mt-20 p-12 bg-stone-900 rounded-[3rem] text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#AF8E4D]/10 rounded-full blur-[80px]"></div>
          <div className="relative z-10 space-y-4">
            <Sparkles className="mx-auto text-[#AF8E4D]" size={32} />
            <h3 className="text-3xl font-light text-white serif">Unlock the <span className="italic">Entire</span> Portfolio</h3>
            <p className="text-white/50 text-sm max-w-lg mx-auto leading-relaxed">
              Verified members enjoy access to all 200+ global sanctuaries, real-time availability, and 1-on-1 concierge matching.
            </p>
            <button 
              onClick={onApplyAccess}
              className="bg-[#AF8E4D] text-white px-12 py-5 rounded-full font-black text-xs tracking-[0.3em] hover:bg-white hover:text-stone-900 transition-all shadow-2xl mt-4"
            >
              START VERIFICATION
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllJourneys;
