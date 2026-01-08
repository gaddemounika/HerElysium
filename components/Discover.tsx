
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Users, ArrowRight, Sparkles, ChevronRight, Calendar, Heart, Compass, Globe, Clock, Plus, X, AlertCircle, Send, LayoutPanelLeft, User } from 'lucide-react';
import { discoverTrips } from '../services/geminiService';
import { UserStatus } from '../types';

const STABLE_LUXURY_IMAGES = [
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200', // Bali
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200', // Santorini
  'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=1200', // Desert
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200', // Paris
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200', // Wellness
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200', // Adventure
];

const MOCK_RECOMMENDED = [
  { 
    id: '1', 
    title: 'Tuscany Harvest & Wellness', 
    location: 'Italy', 
    duration: '7 days',
    dates: 'Oct 12-19, 2026',
    interested: 3, 
    going: 8,
    summary: 'Perfect for lovers of culture, fine cuisine, and a balanced travel pace',
    tags: [
      { label: 'Culture', color: 'bg-purple-50 text-purple-600 border-purple-100' },
      { label: 'Culinary', color: 'bg-rose-50 text-rose-600 border-rose-100' },
      { label: 'Relaxation', color: 'bg-blue-50 text-blue-600 border-blue-100' }
    ],
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1200', 
    price: '$6,500' 
  },
  { 
    id: '2', 
    title: 'Kyoto Sanctuary', 
    location: 'Japan', 
    duration: '10 days',
    dates: 'Mar 25 - Apr 3, 2026',
    interested: 5, 
    going: 12,
    summary: 'A deep immersion into Zen aesthetics, tea rituals, and ancient temple gardens',
    tags: [
      { label: 'Heritage', color: 'bg-amber-50 text-amber-600 border-amber-100' },
      { label: 'Zen', color: 'bg-stone-50 text-stone-600 border-stone-100' },
      { label: 'Luxury', color: 'bg-[#AF8E4D]/10 text-[#AF8E4D] border-[#AF8E4D]/20' }
    ],
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200', 
    price: '$9,200' 
  },
  { 
    id: '10', 
    title: 'Provence Bloom', 
    location: 'France', 
    duration: '6 days',
    dates: 'June 20-26, 2026',
    interested: 31, 
    going: 10,
    summary: 'Exclusive access to family-owned lavender distilleries and private hilltop villas.',
    tags: [
      { label: 'Boutique', color: 'bg-amber-50 text-amber-600 border-amber-100' },
      { label: 'Cultural', color: 'bg-purple-50 text-purple-600 border-purple-100' }
    ],
    image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=1200', 
    price: '$5,800' 
  }
];

const MOCK_TRENDING = [
  { 
    id: '3', 
    title: 'The Cyclades', 
    location: 'Greece', 
    duration: '8 days',
    dates: 'June 10-18, 2026',
    interested: 12, 
    going: 15,
    summary: 'Private island hopping with a focus on sunset meditation and local craftsmanship',
    tags: [
      { label: 'Adventure', color: 'bg-cyan-50 text-cyan-600 border-cyan-100' },
      { label: 'Meditation', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' }
    ],
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200', 
    price: '$7,800' 
  },
  { 
    id: '4', 
    title: 'Arctic Aurora', 
    location: 'Lapland, Finland', 
    duration: '6 days',
    dates: 'Dec 15-21, 2026',
    interested: 24, 
    going: 8,
    summary: 'Glass igloos and private aurora hunts in the heart of the Finnish wilderness.',
    image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=1200', 
    price: '$8,900',
    tags: [
      { label: 'Wilderness', color: 'bg-blue-50 text-blue-600 border-blue-100' },
      { label: 'Stargazing', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' }
    ]
  },
  { 
    id: '9', 
    title: 'Swiss Alpinism', 
    location: 'St. Moritz, Switzerland', 
    duration: '5 days', 
    dates: 'Feb 10-15, 2026',
    interested: 22, 
    going: 4, 
    summary: 'High-altitude luxury involving private ski instructors and glacier-view wellness suites.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1200', 
    price: '$11,000',
    tags: [
      { label: 'Adventure', color: 'bg-blue-50 text-blue-600 border-blue-100' },
      { label: 'Elite', color: 'bg-stone-900 text-white' }
    ]
  },
  { 
    id: '14', 
    title: 'Namib Silence', 
    location: 'Namibia', 
    duration: '8 days', 
    dates: 'July 8-16, 2026',
    interested: 26, 
    going: 5, 
    summary: 'Traverse the skeleton coast and the towers of Sossusvlei in absolute isolation.',
    image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=1200', 
    price: '$9,800',
    tags: [
      { label: 'Isolation', color: 'bg-stone-50 text-stone-600 border-stone-100' },
      { label: 'Oasis', color: 'bg-amber-50 text-amber-600 border-amber-100' }
    ]
  }
];

const JourneyCard: React.FC<{ 
  trip: any, 
  onClick: () => void, 
  isFavorited: boolean, 
  onToggleFavorite: (e: React.MouseEvent) => void 
}> = ({ trip, onClick, isFavorited, onToggleFavorite }) => (
  <div onClick={onClick} className="group cursor-pointer space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden shadow-sm">
      <img src={trip.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={trip.title} />
      <div className="absolute inset-0 bg-black/5"></div>
      
      {/* Favorite Button */}
      <button 
        onClick={onToggleFavorite}
        className="absolute top-4 right-4 p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/40 transition-all z-20 group/fav"
      >
        <Heart 
          size={18} 
          className={`transition-all ${isFavorited ? 'fill-[#AF8E4D] text-[#AF8E4D] scale-110' : 'text-white group-hover/fav:scale-110'}`} 
        />
      </button>

      {/* Interested & Going Badge */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-bold text-stone-600 shadow-sm border border-white/50">
        <Users size={12} className="text-[#AF8E4D]" /> 
        <span>{trip.interested} interested</span>
        <span className="opacity-30">•</span>
        <span>{trip.going} going</span>
      </div>

      {/* Price Badge */}
      <div className="absolute bottom-4 right-4 bg-white px-5 py-2 rounded-full text-[11px] font-black tracking-tight text-stone-900 shadow-xl border border-stone-100">
        From {trip.price}
      </div>
    </div>

    <div className="px-1 space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h4 className="text-2xl font-bold text-stone-900 serif leading-none">{trip.title}</h4>
          <div className="flex items-center gap-3">
            <p className="text-sm text-stone-400 font-medium flex items-center gap-1.5">
              <MapPin size={14} className="text-[#AF8E4D]" /> {trip.location}
            </p>
            {trip.dates && (
              <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest flex items-center gap-1.5">
                <span className="opacity-30">|</span>
                <Calendar size={12} className="text-[#AF8E4D]" /> {trip.dates}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 text-stone-400 text-xs font-medium">
          <Clock size={14} /> {trip.duration}
        </div>
      </div>

      {/* Summary Box */}
      <div className="bg-[#FAF7F2] border border-stone-100/50 rounded-2xl p-4 flex items-center gap-4">
        <Sparkles size={16} className="text-[#AF8E4D] shrink-0" />
        <p className="text-stone-500 text-xs font-medium leading-relaxed italic">{trip.summary}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-1">
        {trip.tags.map((tag: any, idx: number) => (
          <span 
            key={idx} 
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold border ${tag.color}`}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  </div>
);

interface DiscoverProps {
  userStatus: UserStatus;
  onApplyAccess?: () => void;
}

const Discover: React.FC<DiscoverProps> = ({ userStatus, onApplyAccess }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [pref, setPref] = useState('');
  const [time, setTime] = useState('2 weeks in spring');
  const [vibe, setVibe] = useState('Wellness focused');
  const [social, setSocial] = useState('Solo adventure');
  const [depth, setDepth] = useState('Cultural immersion');
  
  const [loading, setLoading] = useState(false);
  const [aiTrips, setAiTrips] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [showAllTrending, setShowAllTrending] = useState(false);
  
  // State for favorites sync
  const [favoritedIds, setFavoritedIds] = useState<string[]>([]);

  const resultsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const isGuest = userStatus === UserStatus.GUEST;

  // Initialize favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('saved_trips');
    if (saved) {
      setFavoritedIds(JSON.parse(saved));
    }
  }, []);

  const toggleFavorite = (e: React.MouseEvent, trip: any) => {
    e.stopPropagation();
    if (isGuest && onApplyAccess) {
      onApplyAccess();
      return;
    }

    const tripId = trip.id;
    let newFavorites: string[];

    if (favoritedIds.includes(tripId)) {
      newFavorites = favoritedIds.filter(id => id !== tripId);
    } else {
      newFavorites = [...favoritedIds, tripId];
      
      // Also update metadata store for AI results and mock data consistency
      const storedTripsRaw = localStorage.getItem('trip_metadata_store');
      const storedTrips = storedTripsRaw ? JSON.parse(storedTripsRaw) : {};
      storedTrips[tripId] = {
        id: tripId,
        title: trip.title,
        location: trip.location,
        dates: trip.dates || 'Flexible dates',
        price: trip.price,
        image: trip.image
      };
      localStorage.setItem('trip_metadata_store', JSON.stringify(storedTrips));
    }

    setFavoritedIds(newFavorites);
    localStorage.setItem('saved_trips', JSON.stringify(newFavorites));
  };

  const handleAISearch = async () => {
    const combinedPrompt = `${pref}. 
    Time preference: ${time}. 
    Vibe: ${vibe}. 
    Social: ${social}. 
    Focus: ${depth}.`;
    
    setLoading(true);
    setHasSearched(true);
    setIsExpanded(false); 

    try {
      const results = await discoverTrips(combinedPrompt);
      setAiTrips(results);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      console.error("Discovery error", error);
      setAiTrips([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setPref('');
    setAiTrips([]);
    setHasSearched(false);
  };

  const handleJourneyClick = (id: string) => {
    if (isGuest && onApplyAccess) {
      // Guests see the list but can't see specific info/detail pages
      onApplyAccess();
    } else {
      navigate(`/trip/${id}`);
    }
  };

  const handleJourneysNavigation = () => {
    // Guests can browse the full list of journeys
    navigate('/journeys');
  };

  const recommendedToDisplay = isGuest ? MOCK_RECOMMENDED.slice(0, 2) : MOCK_RECOMMENDED;
  const trendingToDisplay = showAllTrending ? MOCK_TRENDING : MOCK_TRENDING.slice(0, 2);

  return (
    <div className="space-y-10 animate-in fade-in duration-1000 pb-32">
      {/* Search and Hero Section */}
      <section className="space-y-8">
        {!isExpanded ? (
          <div 
            onClick={() => setIsExpanded(true)}
            className="bg-white rounded-[2rem] p-6 luxury-shadow border border-stone-50 flex items-center justify-between cursor-pointer group transition-all hover:border-[#AF8E4D]/20 animate-in fade-in duration-500"
          >
            <div className="flex items-center gap-6 flex-1">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-all duration-500 ${loading ? 'bg-stone-900 animate-pulse' : 'bg-[#AF8E4D]'}`}>
                <Sparkles size={24} className={loading ? 'animate-spin-slow' : ''} />
              </div>
              <div className="flex-1 relative">
                <h2 className="text-xl font-bold text-stone-900 serif leading-none mb-1">Where shall we go?</h2>
                <p className="text-stone-300 font-medium text-sm">Tell me your travel dreams...</p>
              </div>
            </div>
            <div className="p-4 text-stone-300 group-hover:text-[#AF8E4D] transition-all">
              <ChevronRight size={28} strokeWidth={1.5} />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] p-10 luxury-shadow border border-stone-100 animate-in zoom-in-95 duration-500 space-y-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#AF8E4D]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

             <div className="flex justify-between items-start relative z-10">
               <div className="space-y-2">
                 <h2 className="text-3xl font-bold text-stone-900 serif">Describe your perfect trip</h2>
                 <p className="text-stone-400 text-sm font-medium">Time, vibe, budget, social preferences — tell me everything</p>
               </div>
               <button 
                onClick={() => setIsExpanded(false)}
                className="p-3 text-stone-300 hover:text-stone-900 transition-colors"
               >
                 <X size={24} />
               </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-stone-300 ml-4">Time</label>
                  <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-[#AF8E4D]" size={18} />
                    <input 
                      type="text" 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-stone-300 ml-4">Vibe</label>
                  <div className="relative">
                    <Sparkles className="absolute left-6 top-1/2 -translate-y-1/2 text-[#AF8E4D]" size={18} />
                    <input 
                      type="text" 
                      value={vibe}
                      onChange={(e) => setVibe(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-stone-300 ml-4">Social</label>
                  <div className="relative">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 text-[#AF8E4D]" size={18} />
                    <input 
                      type="text" 
                      value={social}
                      onChange={(e) => setSocial(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-stone-300 ml-4">Depth</label>
                  <div className="relative">
                    <Compass className="absolute left-6 top-1/2 -translate-y-1/2 text-[#AF8E4D]" size={18} />
                    <input 
                      type="text" 
                      value={depth}
                      onChange={(e) => setDepth(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all"
                    />
                  </div>
                </div>
             </div>

             <div className="space-y-4 relative z-10">
               <textarea 
                  value={pref}
                  onChange={(e) => setPref(e.target.value)}
                  placeholder="I'm looking for a relaxing 10-day escape in April, somewhere warm with great food and spa treatments. Open to meeting 1-2 like-minded travelers..."
                  rows={4}
                  className="w-full bg-stone-50 border border-stone-100 rounded-[2rem] p-8 text-stone-800 serif italic text-lg focus:outline-none focus:border-[#AF8E4D] transition-all resize-none shadow-inner"
               />
               <button 
                  onClick={handleAISearch}
                  disabled={loading}
                  className="w-full bg-stone-900 text-white py-6 rounded-full font-black text-xs tracking-[0.4em] uppercase hover:bg-[#AF8E4D] transition-all shadow-2xl flex items-center justify-center gap-4 group"
               >
                 {loading ? (
                   <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                 ) : (
                   <>
                    Find My Perfect Trip
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </>
                 )}
               </button>
             </div>
          </div>
        )}
      </section>

      {/* AI Discovery Results */}
      {hasSearched && (
        <section ref={resultsRef} className="space-y-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-black uppercase tracking-[0.4em] text-stone-300">Curated For You</h3>
            <div className="flex-1 h-[1px] bg-stone-100"></div>
          </div>
          
          {loading ? (
            <div className="py-20 text-center space-y-6">
              <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-[#AF8E4D]">
                 <Sparkles size={32} className="animate-pulse" />
              </div>
              <p className="text-stone-400 font-medium italic serif">Consulting our global network of sanctuaries...</p>
            </div>
          ) : aiTrips.length > 0 ? (
            <div className="space-y-16">
              {aiTrips.map((trip, idx) => {
                const fullTripData = {
                  ...trip,
                  id: 'ai-' + idx,
                  interested: Math.floor(Math.random() * 20) + 1,
                  going: Math.floor(Math.random() * 5),
                  duration: 'Bespoke',
                  dates: 'Flexible dates available',
                  summary: trip.description,
                  tags: trip.highlights.map((h: string) => ({ label: h, color: 'bg-stone-50 text-stone-500 border-stone-100' })),
                  image: STABLE_LUXURY_IMAGES[idx % STABLE_LUXURY_IMAGES.length]
                };
                return (
                  <JourneyCard 
                    key={idx} 
                    trip={fullTripData} 
                    isFavorited={favoritedIds.includes(fullTripData.id)}
                    onToggleFavorite={(e) => toggleFavorite(e, fullTripData)}
                    onClick={() => handleJourneyClick(fullTripData.id)} 
                  />
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center bg-white rounded-[3rem] border border-stone-100 luxury-shadow space-y-4">
              <AlertCircle size={40} className="mx-auto text-stone-200" />
              <h4 className="text-xl font-bold text-stone-800 serif">We couldn't find a perfect match</h4>
              <p className="text-stone-400 text-sm max-w-xs mx-auto">Try refining your travel dreams or speak with our live concierge for a bespoke mapping.</p>
              <button 
                onClick={handleClearSearch}
                className="text-[#AF8E4D] text-[10px] font-black uppercase tracking-widest mt-4"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>
      )}

      {/* Recommended Journeys */}
      <section className="space-y-10">
        <div className="flex justify-between items-end border-b border-stone-100 pb-6">
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-stone-900 serif">Recommended Journeys</h3>
            <p className="text-stone-400 text-sm font-medium">Hand-picked destinations just for you</p>
          </div>
          <button 
            onClick={handleJourneysNavigation}
            className="text-stone-900 font-black tracking-[0.2em] flex items-center gap-2 text-[10px] hover:text-[#AF8E4D] transition-colors pb-1 uppercase"
          >
            ALL JOURNEYS <ArrowRight size={14} />
          </button>
        </div>

        <div className="space-y-16">
          {recommendedToDisplay.map(trip => (
            <JourneyCard 
              key={trip.id} 
              trip={trip} 
              isFavorited={favoritedIds.includes(trip.id)}
              onToggleFavorite={(e) => toggleFavorite(e, trip)}
              onClick={() => handleJourneyClick(trip.id)} 
            />
          ))}
        </div>
      </section>

      {/* Members Exploring */}
      <section className="space-y-10">
        <div className="space-y-1">
          <h3 className="text-3xl font-bold text-stone-900 serif">Members are exploring</h3>
          <p className="text-stone-400 text-sm font-medium">Vetted destinations currently trending within the circle</p>
        </div>
        
        <div className="space-y-16">
          {trendingToDisplay.map(trip => (
            <JourneyCard 
              key={trip.id} 
              trip={trip} 
              isFavorited={favoritedIds.includes(trip.id)}
              onToggleFavorite={(e) => toggleFavorite(e, trip)}
              onClick={() => handleJourneyClick(trip.id)} 
            />
          ))}
        </div>

        {MOCK_TRENDING.length > trendingToDisplay.length && (
          <div className="flex justify-center pt-8">
            <button 
              onClick={() => setShowAllTrending(true)}
              className="px-12 py-5 rounded-full border border-stone-200 text-stone-400 text-[10px] font-black tracking-[0.3em] uppercase hover:border-[#AF8E4D] hover:text-[#AF8E4D] transition-all flex items-center gap-3 bg-white/50 shadow-sm"
            >
              <Plus size={16} /> Show More Trending
            </button>
          </div>
        )}

        {isGuest && (
          <div className="relative h-[300px] mt-10 rounded-[3rem] overflow-hidden bg-stone-900 flex items-center justify-center text-center">
            <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" alt="Guest invitation" />
            <div className="relative z-10 px-8 max-w-2xl space-y-6">
              <h3 className="text-3xl font-light text-white serif leading-tight">Join the <span className="italic">circle</span> of trust.</h3>
              <button 
                onClick={onApplyAccess}
                className="bg-white text-stone-900 px-12 py-5 rounded-full font-black text-xs tracking-[0.3em] hover:bg-[#AF8E4D] hover:text-white transition-all shadow-2xl"
              >
                APPLY FOR ACCESS
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Discover;
