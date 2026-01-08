import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, UserCheck, ShieldCheck, Ticket, Copy, Check, RefreshCw, XCircle, UserPlus, Send, Crown } from 'lucide-react';

const MOCK_MEMBERS = [
  { id: 'sophia', name: 'Sophia Laurent', location: 'Paris, France', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400', tags: ['Culture', 'Wellness'], tripCount: 12, tier: 'Elite' },
  { id: 'elena', name: 'Elena Chen', location: 'San Francisco, USA', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400', tags: ['Adventure', 'Gourmet'], tripCount: 8, tier: 'Elite' },
  { id: 'aria', name: 'Aria Van de Berg', location: 'Amsterdam, NL', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400', tags: ['History', 'Photography'], tripCount: 5, tier: 'Vetted' },
  { id: 'isabella', name: 'Isabella Rossi', location: 'Milan, Italy', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400', tags: ['Fashion', 'Design'], tripCount: 15, tier: 'Elite' },
  { id: 'maya', name: 'Maya Sharma', location: 'Mumbai, India', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400', tags: ['Yoga', 'Holistic'], tripCount: 10, tier: 'Elite' },
  { id: 'camille', name: 'Camille Dubois', location: 'Geneva, CH', avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400', tags: ['Skiing', 'Finance'], tripCount: 7, tier: 'Vetted' },
  { id: 'zahra', name: 'Zahra Al-Sayed', location: 'Dubai, UAE', avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800', tags: ['Art', 'Archery'], tripCount: 9, tier: 'Elite' },
];

const Community: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());

  // Filter members based on name, location, or vibe (tags)
  const filteredMembers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return MOCK_MEMBERS;

    return MOCK_MEMBERS.filter(member => {
      const nameMatch = member.name.toLowerCase().includes(query);
      const locationMatch = member.location.toLowerCase().includes(query);
      const tagMatch = member.tags.some(tag => tag.toLowerCase().includes(query));
      
      return nameMatch || locationMatch || tagMatch;
    });
  }, [searchQuery]);

  const handleConnect = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSentRequests(prev => new Set(prev).add(id));
  };

  const generateInviteCode = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const segment1 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
      const segment2 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
      setInviteCode(`ÉLYSIUM-${segment1}-${segment2}`);
      setIsGenerating(false);
      setCopied(false);
    }, 800);
  };

  const copyToClipboard = () => {
    if (inviteCode) {
      navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-8 pb-32 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h2 className="text-4xl font-bold text-stone-900 serif">Verified Circle</h2>
        <p className="text-stone-500 font-medium">Connect with women who share your vibe and standard of travel.</p>
      </div>

      <div className="relative group">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by location, vibe, or interest..."
          className="w-full bg-white border border-stone-100 rounded-[2rem] py-5 pl-14 pr-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#AF8E4D]/10 focus:border-[#AF8E4D]/30 transition-all text-stone-800 placeholder:text-stone-300 font-medium"
        />
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-[#AF8E4D] transition-colors" size={22} />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-stone-200 hover:text-stone-500 transition-colors"
          >
            <RefreshCw size={18} className={isGenerating ? 'animate-spin' : ''} />
          </button>
        )}
      </div>

      <div className="bg-[#FAF7F2] rounded-[2.5rem] p-8 flex items-center gap-8 border border-stone-100 shadow-sm">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#AF8E4D] border border-stone-100 shrink-0 shadow-sm">
          <ShieldCheck size={32} strokeWidth={1.5} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-stone-900 text-lg serif">100% Verified Community</h4>
          <p className="text-sm text-stone-500 leading-relaxed font-medium">Every member undergoes identity verification before joining the circle</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredMembers.map(member => (
          <div key={member.id} className="bg-white rounded-[2.5rem] p-8 border border-stone-100 shadow-sm flex flex-col sm:flex-row gap-8 hover:shadow-xl hover:border-[#AF8E4D]/20 transition-all duration-500 group">
            <div 
              className="relative shrink-0 cursor-pointer self-start"
              onClick={() => navigate(`/profile/${member.id}`)}
            >
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-lg group-hover:scale-[1.02] transition-transform duration-500">
                <img src={member.avatar} className="w-full h-full object-cover" alt={member.name} />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-xl shadow-lg">
                <div className="bg-[#AF8E4D]/10 text-[#AF8E4D] p-1.5 rounded-lg">
                  <UserCheck size={16} />
                </div>
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div 
                  className="cursor-pointer space-y-1"
                  onClick={() => navigate(`/profile/${member.id}`)}
                >
                  <h4 className="text-2xl font-bold text-stone-900 group-hover:text-[#AF8E4D] transition-colors serif">{member.name}</h4>
                  <p className="text-xs text-stone-400 flex items-center gap-1.5 font-bold tracking-tight">
                    <MapPin size={14} className="text-[#AF8E4D]" /> {member.location}
                  </p>
                </div>
                {member.tripCount > 10 && (
                  <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm bg-stone-900 text-stone-100 border border-white/10">
                    <Crown size={10} className="text-[#AF8E4D]" />
                    Elite
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {member.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-stone-50 text-stone-500 px-3 py-1.5 rounded-full border border-stone-100 group-hover:border-[#AF8E4D]/20 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-stone-50 flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-[0.1em] font-black text-stone-300">{member.tripCount} JOURNEYS</span>
                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => navigate(`/profile/${member.id}`)}
                    className="text-[10px] uppercase tracking-[0.2em] font-black text-[#AF8E4D] hover:text-stone-900 transition-colors underline underline-offset-4"
                  >
                    View Profile
                  </button>
                  <button 
                    onClick={(e) => handleConnect(e, member.id)}
                    disabled={sentRequests.has(member.id)}
                    className={`flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black transition-all ${
                      sentRequests.has(member.id) 
                        ? 'text-emerald-500' 
                        : 'text-stone-900 hover:text-[#AF8E4D]'
                    }`}
                  >
                    {sentRequests.has(member.id) ? (
                      <>
                        <Check size={14} strokeWidth={3} />
                        Connection Request Sent
                      </>
                    ) : (
                      <>
                        <UserPlus size={14} />
                        Connect
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="py-24 text-center space-y-6 bg-white rounded-[3rem] border border-dashed border-stone-200 luxury-shadow">
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-stone-200">
            <XCircle size={40} strokeWidth={1} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-stone-800 serif italic">No matches in current circle</h3>
            <p className="text-stone-400 max-w-xs mx-auto text-sm font-medium">Try broadening your search or speak with a concierge for a curated introduction.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-[#AF8E4D] text-[10px] font-black uppercase tracking-widest pt-4"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}

      {/* Invite Section */}
      <div className={`p-12 border-2 rounded-[3.5rem] text-center space-y-8 transition-all duration-700 mt-12 ${inviteCode ? 'border-[#AF8E4D] bg-[#AF8E4D]/5 shadow-2xl shadow-[#AF8E4D]/5' : 'border-dashed border-stone-200'}`}>
        {!inviteCode ? (
          <div className="max-w-lg mx-auto space-y-6">
            <h4 className="text-3xl font-light text-stone-900 serif leading-tight">Find Your <span className="italic">Perfect Match</span></h4>
            <p className="text-stone-400 text-sm font-medium leading-relaxed">
              Invite friends to join or let our proprietary compatibility engine assist with matching for your next journey.
            </p>
            <button 
              onClick={generateInviteCode}
              disabled={isGenerating}
              className="group bg-white text-stone-900 font-black uppercase tracking-[0.3em] text-[10px] py-5 px-12 border border-stone-100 rounded-2xl hover:border-[#AF8E4D] hover:text-[#AF8E4D] transition-all flex items-center gap-4 mx-auto disabled:opacity-50 shadow-sm"
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <Ticket size={20} className="group-hover:rotate-12 transition-transform text-[#AF8E4D]" />
                  Issue Referral Invitation
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="animate-in zoom-in-95 duration-700 space-y-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#AF8E4D] border border-[#AF8E4D]/20 shadow-xl mb-4">
                <Ticket size={32} />
              </div>
              <h4 className="text-3xl font-bold text-stone-900 serif">Referral Credential Issued</h4>
              <p className="text-stone-500 text-sm font-medium">Share this unique entry code with a trusted companion.</p>
            </div>
            
            <div className="max-w-md mx-auto relative group">
              <div className="w-full bg-white border border-[#AF8E4D]/30 rounded-[2rem] py-8 px-6 flex items-center justify-center gap-6 shadow-2xl">
                <span className="text-2xl font-black tracking-[0.3em] text-stone-900 uppercase font-mono">
                  {inviteCode}
                </span>
                <button 
                  onClick={copyToClipboard}
                  className={`p-4 rounded-2xl transition-all shadow-lg ${copied ? 'bg-emerald-500 text-white' : 'bg-stone-900 text-white hover:bg-[#AF8E4D]'}`}
                >
                  {copied ? <Check size={22} /> : <Copy size={22} />}
                </button>
              </div>
              {copied && (
                <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em] animate-in fade-in slide-in-from-top-2">
                  Credential Copied
                </p>
              )}
            </div>

            <div className="pt-10">
              <button 
                onClick={generateInviteCode}
                className="text-[10px] font-black text-stone-300 hover:text-stone-900 uppercase tracking-[0.4em] transition-colors"
              >
                Generate New Invitation Code
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;