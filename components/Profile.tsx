
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Camera, 
  MapPin, 
  Briefcase, 
  Settings, 
  LogOut, 
  Shield, 
  Edit3, 
  Crown,
  Maximize2,
  ChevronLeft,
  Heart,
  Calendar,
  ArrowRight,
  X,
  Plus,
  CheckCircle2,
  Star,
  Save,
  Trash2
} from 'lucide-react';

interface ProfileProps {
  onLogout: () => void;
}

const MOCK_MEMBER_DATA: Record<string, any> = {
  'me': {
    name: 'Angelina',
    location: 'Paris, France',
    role: 'Global Philanthropist',
    tier: 'Elite',
    joinedDate: 'Oct 2022',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '12', label: 'Journeys' }, { value: '9', label: 'Countries' }],
    bio: '"Seeking authentic connections in the world\'s most preserved sanctuaries. I value stillness as much as social harmony."',
    tags: [
      { label: 'Culture', color: 'text-purple-600 border-purple-100 bg-purple-50/50' },
      { label: 'Wellness', color: 'text-emerald-600 border-emerald-100 bg-emerald-50/50' },
      { label: 'Art', color: 'text-blue-600 border-blue-100 bg-blue-50/50' },
      { label: 'Culinary', color: 'text-rose-600 border-rose-100 bg-rose-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=800', location: 'Venice, Italy', date: 'Sept 2023' },
      { id: 2, url: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&q=80&w=800', location: 'Kyoto, Japan', date: 'April 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800', location: 'Maldives', date: 'Jan 2023' },
    ]
  },
  'sophia': {
    name: 'Sophia Laurent',
    location: 'Paris, France',
    role: 'Art Collector',
    tier: 'Elite',
    joinedDate: 'Jan 2023',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '15', label: 'Journeys' }, { value: '11', label: 'Countries' }],
    bio: '"Passionate about finding the overlap between high-art and travel. Always searching for the next gallery opening or hidden studio."',
    tags: [
      { label: 'Art', color: 'text-blue-600 border-blue-100 bg-blue-50/50' },
      { label: 'Gourmet', color: 'text-amber-600 border-amber-100 bg-amber-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&q=80&w=800', location: 'Louvre, France', date: 'Oct 2023' },
      { id: 2, url: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&q=80&w=800', location: 'Berlin Gallery', date: 'Aug 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=800', location: 'Oslo Studio', date: 'May 2023' },
    ]
  },
  'elena': {
    name: 'Elena Chen',
    location: 'San Francisco, USA',
    role: 'Tech Executive',
    tier: 'Elite',
    joinedDate: 'March 2023',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '8', label: 'Journeys' }, { value: '6', label: 'Countries' }],
    bio: '"Balancing a high-stakes career with deep immersion in nature and adventure. I travel to reset my soul and push my limits."',
    tags: [
      { label: 'Adventure', color: 'text-cyan-600 border-cyan-100 bg-cyan-50/50' },
      { label: 'Wellness', color: 'text-emerald-600 border-emerald-100 bg-emerald-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800', location: 'Swiss Alps', date: 'Dec 2023' },
      { id: 2, url: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&q=80&w=800', location: 'Kauai Coast', date: 'Sept 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800', location: 'Icelandic Caves', date: 'June 2023' },
    ]
  },
  'aria': {
    name: 'Aria Van de Berg',
    location: 'Amsterdam, NL',
    role: 'Documentary Photographer',
    tier: 'Vetted',
    joinedDate: 'Feb 2024',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '5', label: 'Journeys' }, { value: '3', label: 'Countries' }],
    bio: '"I see the world through a lens of history and humanity. Every trip is a story waiting to be captured and told."',
    tags: [
      { label: 'History', color: 'text-stone-600 border-stone-100 bg-stone-50/50' },
      { label: 'Photography', color: 'text-orange-600 border-orange-100 bg-orange-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800', location: 'Taj Mahal, India', date: 'Nov 2023' },
      { id: 2, url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800', location: 'Fes, Morocco', date: 'Oct 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800', location: 'Giza, Egypt', date: 'Jan 2023' },
    ]
  },
  'isabella': {
    name: 'Isabella Rossi',
    location: 'Milan, Italy',
    role: 'Luxury Fashion Consultant',
    tier: 'Elite',
    joinedDate: 'Dec 2021',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1540200049848-d9813ea0e120?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '15', label: 'Journeys' }, { value: '12', label: 'Countries' }],
    bio: '"Travel is my greatest muse. I find inspiration in the textiles of Morocco and the tailoring of London. Style is the universal language."',
    tags: [
      { label: 'Fashion', color: 'text-pink-600 border-pink-100 bg-pink-50/50' },
      { label: 'Design', color: 'text-indigo-600 border-indigo-100 bg-indigo-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', location: 'London Fashion', date: 'Feb 2024' },
      { id: 2, url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800', location: 'Milan Boutique', date: 'July 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1504198266287-1659872e6590?auto=format&fit=crop&q=80&w=800', location: 'Paris Fashion', date: 'March 2023' },
    ]
  },
  'maya': {
    name: 'Maya Sharma',
    location: 'Mumbai, India',
    role: 'Wellness Architect',
    tier: 'Elite',
    joinedDate: 'June 2022',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '10', label: 'Journeys' }, { value: '8', label: 'Countries' }],
    bio: '"I design spaces and experiences that breathe. My journeys are always centered around holistic healing and spiritual depth."',
    tags: [
      { label: 'Yoga', color: 'text-teal-600 border-teal-100 bg-teal-50/50' },
      { label: 'Holistic', color: 'text-green-600 border-green-100 bg-teal-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800', location: 'Himalayan Yoga', date: 'Dec 2023' },
      { id: 2, url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', location: 'Zen Sanctuary', date: 'Oct 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800', location: 'Luxury Wellness', date: 'May 2023' },
    ]
  },
  'camille': {
    name: 'Camille Dubois',
    location: 'Geneva, CH',
    role: 'Private Equity Partner',
    tier: 'Vetted',
    joinedDate: 'Sept 2023',
    avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1472712739516-7ad2b786e1f7?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '7', label: 'Journeys' }, { value: '5', label: 'Countries' }],
    bio: '"Efficiency in life, leisure in travel. I prefer high-altitude sanctuaries and the quiet precision of Swiss landscapes."',
    tags: [
      { label: 'Skiing', color: 'text-blue-400 border-blue-50 bg-blue-50/20' },
      { label: 'Finance', color: 'text-slate-600 border-slate-100 bg-slate-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1472712739516-7ad2b786e1f7?auto=format&fit=crop&q=80&w=800', location: 'St. Moritz, CH', date: 'Jan 2024' },
      { id: 2, url: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=800', location: 'Courchevel, FR', date: 'Dec 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&q=80&w=800', location: 'Zermatt, CH', date: 'March 2023' },
    ]
  },
  'zahra': {
    name: 'Zahra Al-Sayed',
    location: 'Dubai, UAE',
    role: 'Contemporary Art Curator',
    tier: 'Elite',
    joinedDate: 'May 2022',
    avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800',
    banner: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=2400',
    stats: [{ value: '9', label: 'Journeys' }, { value: '7', label: 'Countries' }],
    bio: '"Bridging the gap between tradition and modernity. I travel to find the pulse of emerging art scenes globally."',
    tags: [
      { label: 'Art', color: 'text-red-600 border-red-100 bg-red-50/50' },
      { label: 'Archery', color: 'text-stone-800 border-stone-200 bg-stone-50/50' },
    ],
    pastPhotos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800', location: 'Abu Dhabi Louvre', date: 'Feb 2024' },
      { id: 2, url: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800', location: 'Sharjah Biennial', date: 'Nov 2023' },
      { id: 3, url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800', location: 'Grand Palais, Paris', date: 'May 2023' },
    ]
  }
};

const Profile: React.FC<ProfileProps> = ({ onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [savedTrips, setSavedTrips] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'memories' | 'saved'>('memories');
  const [isEditing, setIsEditing] = useState(false);

  const memberId = id || 'me';
  const data = useMemo(() => MOCK_MEMBER_DATA[memberId] || MOCK_MEMBER_DATA['me'], [memberId]);
  
  const isMe = memberId === 'me' || !id;

  // Track state locally
  const [avatar, setAvatar] = useState(data.avatar);
  const [memories, setMemories] = useState<any[]>(data.pastPhotos || []);
  const [bio, setBio] = useState(data.bio);
  const [tags, setTags] = useState<any[]>(data.tags);
  const [location, setLocation] = useState(data.location);
  const [role, setRole] = useState(data.role);
  const [newTagInput, setNewTagInput] = useState('');

  // Update when data changes (e.g. switching profiles)
  useEffect(() => {
    setAvatar(data.avatar);
    setMemories(data.pastPhotos || []);
    setBio(data.bio);
    setTags(data.tags);
    setLocation(data.location);
    setRole(data.role);
    setIsEditing(false);
  }, [data]);

  const journeyCount = useMemo(() => {
    const stat = data.stats.find((s: any) => s.label === 'Journeys');
    return stat ? parseInt(stat.value, 10) : 0;
  }, [data]);

  useEffect(() => {
    if (isMe) {
      const savedIdsRaw = localStorage.getItem('saved_trips');
      const storedTripsRaw = localStorage.getItem('trip_metadata_store');
      
      if (savedIdsRaw && storedTripsRaw) {
        const savedIds = JSON.parse(savedIdsRaw);
        const storedTrips = JSON.parse(storedTripsRaw);
        const trips = savedIds.map((id: string) => storedTrips[id]).filter(Boolean);
        setSavedTrips(trips);
      }
    }
  }, [isMe]);

  const removeSavedTrip = (e: React.MouseEvent, tripId: string) => {
    e.stopPropagation();
    const newSaved = savedTrips.filter(t => t.id !== tripId);
    setSavedTrips(newSaved);
    
    const savedIds = newSaved.map(t => t.id);
    localStorage.setItem('saved_trips', JSON.stringify(savedIds));
    
    const storedTripsRaw = localStorage.getItem('trip_metadata_store');
    const storedTrips = storedTripsRaw ? JSON.parse(storedTripsRaw) : {};
    delete storedTrips[tripId];
    localStorage.setItem('trip_metadata_store', JSON.stringify(storedTrips));
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarClick = () => {
    if (isMe) {
      avatarInputRef.current?.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        const newPhoto = {
          id: Date.now(),
          url: result,
          location: 'New Destination',
          date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        };
        setMemories(prev => [newPhoto, ...prev]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatar(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTag = () => {
    if (newTagInput.trim()) {
      const colors = [
        'text-purple-600 border-purple-100 bg-purple-50/50',
        'text-emerald-600 border-emerald-100 bg-emerald-50/50',
        'text-blue-600 border-blue-100 bg-blue-50/50',
        'text-rose-600 border-rose-100 bg-rose-50/50',
        'text-amber-600 border-amber-100 bg-amber-50/50'
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      setTags(prev => [...prev, { label: newTagInput.trim(), color: randomColor }]);
      setNewTagInput('');
    }
  };

  const handleRemoveTag = (index: number) => {
    setTags(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    setShowSettingsMenu(false);
  };

  const TierBadge = () => {
    if (journeyCount > 10) {
      return (
        <div className="px-4 py-2 bg-stone-900 text-white rounded-2xl shadow-xl flex items-center gap-2 border border-white/10 group">
          <Crown size={14} className="text-[#AF8E4D] fill-[#AF8E4D]/10 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Elite Member</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-5xl mx-auto -mt-10 pb-32 animate-in fade-in duration-700">
      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
      <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />

      <div className="relative">
        <div className="h-80 md:h-96 w-full bg-stone-100 rounded-[3rem] overflow-hidden relative shadow-2xl">
          <img src={data.banner} className="w-full h-full object-cover opacity-60" alt="Profile Banner" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent"></div>
          <div className="absolute top-8 left-8 z-30">
            {!isMe && (
              <button onClick={() => navigate(-1)} className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white border border-white/20 hover:bg-white/40 transition-all shadow-lg">
                <ChevronLeft size={22} />
              </button>
            )}
          </div>
          <div className="absolute top-8 right-8 flex gap-3 z-30">
             {isMe && (
               <div className="relative">
                 <button onClick={() => setShowSettingsMenu(!showSettingsMenu)} className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white border border-white/20 hover:bg-white/20 transition-all shadow-lg">
                    <Settings size={22} />
                 </button>
                 {showSettingsMenu && (
                   <div className="absolute top-16 right-0 w-64 bg-white rounded-3xl shadow-2xl border border-stone-100 py-4 z-50 animate-in zoom-in-95 duration-200">
                      <div className="px-6 py-2 border-b border-stone-50 mb-2">
                        <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Account Controls</p>
                      </div>
                      <button onClick={() => { setIsEditing(true); setShowSettingsMenu(false); }} className="w-full text-left px-6 py-4 text-sm font-bold text-stone-700 hover:bg-stone-50 flex items-center gap-3 transition-all">
                        <Edit3 size={18} className="text-stone-400" /> Edit Profile
                      </button>
                      <button className="w-full text-left px-6 py-4 text-sm font-bold text-stone-700 hover:bg-stone-50 flex items-center gap-3 transition-all">
                        <Shield size={18} className="text-stone-400" /> Privacy Settings
                      </button>
                      <button onClick={onLogout} className="w-full text-left px-6 py-4 text-sm font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-3 transition-all">
                        <LogOut size={18} /> Sign Out
                      </button>
                   </div>
                 )}
               </div>
             )}
          </div>
        </div>

        <div className="px-10 pt-10 relative z-20 flex flex-col md:flex-row items-end gap-8 pb-12">
          <div className="relative group -mt-20 md:-mt-24">
            <div className="w-44 h-44 rounded-[2.5rem] border-8 border-white bg-stone-50 overflow-hidden shadow-2xl">
              <img src={avatar} className="w-full h-full object-cover" alt="Profile" />
            </div>
            {isMe && (
              <button onClick={handleAvatarClick} className="absolute bottom-4 right-4 p-2.5 bg-[#AF8E4D] text-white rounded-2xl shadow-lg border-4 border-white transform hover:scale-110 transition-transform cursor-pointer z-10">
                <Camera size={18} />
              </button>
            )}
          </div>
          <div className="flex-1 pb-2 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 serif leading-none">{data.name}</h2>
              <TierBadge />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-stone-400 font-medium text-sm">
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-[#AF8E4D]" /> {location}</span>
              <span className="flex items-center gap-1.5"><Briefcase size={16} className="text-[#AF8E4D]" /> {role}</span>
              <span className="flex items-center gap-1.5"><Calendar size={16} className="text-[#AF8E4D]" /> Member since {data.joinedDate}</span>
            </div>
          </div>
          <div className="flex items-center gap-8 md:gap-10 pb-2">
            {data.stats.map((stat: any, i: number) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-black text-stone-900 tracking-tighter leading-none">{stat.value}</p>
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 px-10">
        <div className="lg:col-span-4 space-y-8">
          <section className="space-y-6 bg-white p-10 rounded-[2.5rem] border border-stone-100 luxury-shadow relative overflow-hidden">
            {isEditing && (
              <div className="absolute top-0 right-0 p-4 z-10">
                 <button onClick={handleSaveProfile} className="p-2 bg-emerald-500 text-white rounded-xl shadow-lg hover:bg-emerald-600 transition-all flex items-center gap-2 px-4">
                   <Save size={14} />
                   <span className="text-[10px] font-black uppercase tracking-widest">Save</span>
                 </button>
              </div>
            )}
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Lifestyle Vibe</h3>
              {isMe && !isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-stone-300 hover:text-stone-900 transition-colors">
                  <Edit3 size={16} />
                </button>
              )}
            </div>
            {isEditing ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-3">
                  <p className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Identity Details</p>
                  <div className="space-y-2">
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={14} />
                      <input 
                        type="text" 
                        placeholder="Location" 
                        className="w-full bg-stone-50 border border-stone-100 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-[#AF8E4D] font-medium" 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)} 
                      />
                    </div>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={14} />
                      <input 
                        type="text" 
                        placeholder="Occupation" 
                        className="w-full bg-stone-50 border border-stone-100 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-[#AF8E4D] font-medium" 
                        value={role} 
                        onChange={(e) => setRole(e.target.value)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Interests & Vibe Tags</p>
                  <div className="flex flex-wrap gap-2 min-h-[40px] p-4 bg-stone-50 rounded-2xl border border-stone-100">
                    {tags.map((tag, i) => (
                      <span key={i} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold border ${tag.color}`}>
                        {tag.label}
                        <button onClick={() => handleRemoveTag(i)} className="hover:text-stone-900"><X size={10} /></button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Add tag (e.g. Sailing)" className="flex-1 bg-white border border-stone-100 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#AF8E4D]" value={newTagInput} onChange={(e) => setNewTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAddTag()} />
                    <button onClick={handleAddTag} className="p-2 bg-stone-900 text-white rounded-xl hover:bg-[#AF8E4D] transition-all"><Plus size={16} /></button>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Bio & Philosophy</p>
                  <textarea className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 text-sm text-stone-800 focus:outline-none focus:border-[#AF8E4D] transition-all resize-none italic" rows={6} value={bio} onChange={(e) => setBio(e.target.value)} />
                </div>
                <div className="flex gap-3 pt-4">
                  <button onClick={handleSaveProfile} className="flex-1 bg-stone-900 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#AF8E4D] transition-all">Update Vibe</button>
                  <button onClick={() => { setIsEditing(false); setBio(data.bio); setTags(data.tags); setLocation(data.location); setRole(data.role); }} className="px-6 py-3 border border-stone-100 rounded-xl text-stone-400 font-black text-[10px] uppercase tracking-widest hover:bg-stone-50">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag: any, i: number) => (
                    <span key={i} className={`px-4 py-2 rounded-full text-xs font-bold border ${tag.color}`}>{tag.label}</span>
                  ))}
                </div>
                <p className="text-sm text-stone-500 leading-relaxed italic border-t border-stone-50 pt-6 mt-6">{bio}</p>
              </div>
            )}
          </section>
        </div>

        <div className="lg:col-span-8 space-y-10">
          <div className="flex items-center justify-between border-b border-stone-100 pb-6">
            <div className="flex gap-8">
              <button onClick={() => setActiveTab('memories')} className={`text-2xl font-bold serif transition-all ${activeTab === 'memories' ? 'text-stone-900' : 'text-stone-300 hover:text-stone-50'}`}>Memories</button>
              {isMe && (
                <button onClick={() => setActiveTab('saved')} className={`text-2xl font-bold serif transition-all flex items-center gap-3 ${activeTab === 'saved' ? 'text-stone-900' : 'text-stone-300 hover:text-stone-50'}`}>
                  Saved Sanctuaries
                  {savedTrips.length > 0 && <span className="bg-[#AF8E4D] text-white text-[10px] font-black px-2 py-1 rounded-full">{savedTrips.length}</span>}
                </button>
              )}
            </div>
            {isMe && activeTab === 'memories' && (
              <button onClick={handleImportClick} className="flex items-center gap-2 px-6 py-3 bg-stone-50 rounded-full text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-all border border-stone-100 group">
                <Plus size={14} className="text-[#AF8E4D] group-hover:rotate-90 transition-transform" />
                Import Photos
              </button>
            )}
          </div>
          {activeTab === 'memories' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {memories.map((photo: any) => (
                <div key={photo.id} className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-stone-50 shadow-sm cursor-pointer border border-stone-100">
                  <img src={photo.url} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={photo.location} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-[10px] font-black text-[#AF8E4D] uppercase tracking-widest mb-1">{photo.date}</p>
                    <p className="text-white font-bold text-sm flex items-center gap-1.5"><MapPin size={12} className="text-[#AF8E4D]" />{photo.location}</p>
                  </div>
                  <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 size={16} /></button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {savedTrips.length > 0 ? (
                savedTrips.map((trip) => (
                  <div key={trip.id} onClick={() => navigate(`/trip/${trip.id.replace('ai-', '')}`)} className="group bg-white rounded-[2.5rem] p-6 border border-stone-100 luxury-shadow flex items-center gap-8 hover:border-[#AF8E4D]/20 transition-all cursor-pointer overflow-hidden relative">
                    <div className="w-40 h-32 rounded-[1.5rem] overflow-hidden shrink-0 shadow-md bg-stone-50">
                      <img src={trip.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={trip.title} />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="text-2xl font-bold text-stone-900 serif leading-none">{trip.title}</h4>
                        <button onClick={(e) => removeSavedTrip(e, trip.id)} className="p-2 text-stone-200 hover:text-rose-500 transition-colors"><X size={20} /></button>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#AF8E4D]" /> {trip.location}</span>
                        <span className="flex items-center gap-1.5"><Calendar size={12} className="text-[#AF8E4D]" /> {trip.dates}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-[11px] font-black tracking-tight text-[#AF8E4D] uppercase">Starting From {trip.price}</span>
                        <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-stone-300 group-hover:text-stone-900 transition-colors">VIEW ITINERARY <ArrowRight size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-24 text-center space-y-6 bg-stone-50 rounded-[3rem] border border-dashed border-stone-200">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto text-stone-200 shadow-sm"><Heart size={32} /></div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-stone-800 serif">Your wishlist is empty</h3>
                    <p className="text-stone-400 text-sm max-w-xs mx-auto">Explore our portfolio and bookmark destinations that capture your imagination.</p>
                    <button onClick={() => navigate('/')} className="text-[#AF8E4D] text-[10px] font-black uppercase tracking-widest mt-4">DISCOVER JOURNEYS</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
