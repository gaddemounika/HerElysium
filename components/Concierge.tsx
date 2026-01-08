
import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Sparkles, MapPin, Calendar, MoreHorizontal, ShieldCheck, Shield, Plane, Coffee, Info, ShieldAlert } from 'lucide-react';
import { getConciergeResponse } from '../services/geminiService';
import { Message } from '../types';

type ChatType = 'concierge' | 'reykjavik';

interface GroupMessage extends Message {
  senderName?: string;
  senderAvatar?: string;
}

const Concierge: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeChat, setActiveChat] = useState<ChatType>('concierge');
  
  // Concierge State
  const [conciergeMessages, setConciergeMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Hello! I'm your personal travel concierge. How may I assist you today? Your safety and comfort are my top priorities, and I am available 24/7 to ensure your journey is flawless.", 
      timestamp: new Date() 
    }
  ]);
  const [conciergeInput, setConciergeInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Reykjavik Trip State
  const [reykjavikMessages, setReykjavikMessages] = useState<GroupMessage[]>([
    { 
      role: 'model', 
      senderName: 'Sophia Laurent',
      senderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      text: "Bonjour everyone! So excited for our Reykjavik journey. Has anyone checked the aurora forecast for early December?", 
      timestamp: new Date(Date.now() - 3600000 * 5) 
    },
    { 
      role: 'model', 
      senderName: 'Elena Chen',
      senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
      text: "I just checked! KP levels are high. I'm packing my thermal layers as we speak. Can't wait for our first dip in the Retreat Spa lagoon.", 
      timestamp: new Date(Date.now() - 3600000 * 2) 
    },
    { 
      role: 'model', 
      senderName: 'HER Concierge',
      senderAvatar: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=100',
      text: "Welcome to your group channel, ladies. I have verified all private luxury transfers from Keflavík International (KEF). Your chauffeurs will be positioned outside the VIP arrival lounge.", 
      timestamp: new Date(Date.now() - 3600000) 
    }
  ]);
  const [reykjavikInput, setReykjavikInput] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  // Handle URL tab parameter
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'concierge' || tab === 'reykjavik') {
      setActiveChat(tab as ChatType);
    }
  }, [searchParams]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conciergeMessages, reykjavikMessages, activeChat]);

  const handleConciergeSend = async (textOverride?: string) => {
    const messageText = textOverride || conciergeInput;
    if (!messageText.trim() || loading) return;

    const userMsg: Message = { role: 'user', text: messageText, timestamp: new Date() };
    setConciergeMessages(prev => [...prev, userMsg]);
    if (!textOverride) setConciergeInput('');
    setLoading(true);

    try {
      const history = conciergeMessages.map(m => ({ role: m.role, text: m.text }));
      const response = await getConciergeResponse(history, messageText);
      setConciergeMessages(prev => [...prev, { role: 'model', text: response || "I'm having trouble connecting. Please try again.", timestamp: new Date() }]);
    } catch (error) {
      console.error(error);
      setConciergeMessages(prev => [...prev, { role: 'model', text: "I apologize, Madame, but I encountered a slight technical delay. Please re-state your request.", timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  const handleReykjavikSend = () => {
    if (!reykjavikInput.trim()) return;
    const userMsg: GroupMessage = { 
      role: 'user', 
      // Fixed typo: changed reykkjavikInput to reykjavikInput on line 95
      text: reykjavikInput, 
      timestamp: new Date() 
    };
    setReykjavikMessages(prev => [...prev, userMsg]);
    setReykjavikInput('');
  };

  const conciergeOptions = [
    { label: 'Safety Briefing', icon: <Shield size={14} /> },
    { label: 'Modify Itinerary', icon: <Calendar size={14} /> },
    { label: 'Dining Reservations', icon: <Coffee size={14} /> },
    { label: 'Private Transport', icon: <Plane size={14} /> },
  ];

  const reykjavikOptions = [
    { label: 'Meet-up Logistics', icon: <MapPin size={14} /> },
    { label: 'Packing Advice', icon: <Info size={14} /> },
  ];

  const switchChat = (type: ChatType) => {
    setActiveChat(type);
    setSearchParams({ tab: type });
  };

  return (
    <div className="flex flex-col bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden luxury-shadow h-[80vh] min-h-[600px] md:h-[calc(100vh-220px)] animate-in fade-in duration-700">
      
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Sidebar Navigation - Chat List */}
        <div className="w-full md:w-80 flex flex-col bg-stone-50/50 border-r border-stone-100 overflow-y-auto no-scrollbar shrink-0">
          <div className="p-6 space-y-6 flex-1">
            <div className="space-y-2">
              <p className="text-[9px] font-black text-stone-300 uppercase tracking-[0.3em] px-4">Direct Concierge</p>
              <button 
                onClick={() => switchChat('concierge')}
                className={`w-full p-4 rounded-2xl transition-all flex items-center gap-4 text-left border ${
                  activeChat === 'concierge' 
                    ? 'bg-white border-stone-100 shadow-sm' 
                    : 'border-transparent text-stone-400 hover:bg-stone-100/50'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[#AF8E4D] ${activeChat === 'concierge' ? 'bg-stone-900 shadow-md' : 'bg-stone-100'}`}>
                  <Sparkles size={18} />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className={`text-xs font-bold truncate ${activeChat === 'concierge' ? 'text-stone-900' : 'text-stone-500'}`}>Concierge Support</p>
                  <p className="text-[9px] text-stone-400 uppercase tracking-widest mt-0.5">Safety & Logistics</p>
                </div>
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-[9px] font-black text-stone-300 uppercase tracking-[0.3em] px-4">Odyssey Circles</p>
              <button 
                onClick={() => switchChat('reykjavik')}
                className={`w-full p-4 rounded-2xl transition-all flex items-center gap-4 text-left border ${
                  activeChat === 'reykjavik' 
                    ? 'bg-white border-stone-100 shadow-sm' 
                    : 'border-transparent text-stone-400 hover:bg-stone-100/50'
                }`}
              >
                <div className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border ${activeChat === 'reykjavik' ? 'border-[#AF8E4D]' : 'border-transparent'}`}>
                  <img src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className={`text-xs font-bold truncate ${activeChat === 'reykjavik' ? 'text-stone-900' : 'text-stone-500'}`}>Reykjavik Circle</p>
                  <p className="text-[9px] text-stone-400 uppercase tracking-widest mt-0.5">8 Vetted Members</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full bg-white relative overflow-hidden">
          {/* Editorial Header */}
          <div className="px-6 md:px-10 py-5 md:py-6 border-b border-stone-50 flex items-center justify-between relative overflow-hidden shrink-0 bg-white/50 backdrop-blur-md">
            <div className="absolute top-0 right-0 w-32 h-full bg-[#AF8E4D]/5 skew-x-[-20deg] translate-x-10 pointer-events-none"></div>
            
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-[#AF8E4D] shadow-xl overflow-hidden">
                  {activeChat === 'concierge' ? (
                    <Sparkles size={24} strokeWidth={1.5} />
                  ) : (
                    <img src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover opacity-60" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center border border-stone-50 shadow-sm">
                  <ShieldCheck size={12} className="text-emerald-500" />
                </div>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold text-stone-900 serif leading-none">
                  {activeChat === 'concierge' ? 'Private Concierge' : 'Reykjavik Wellness Circle'}
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <p className="text-[9px] text-[#AF8E4D] font-black uppercase tracking-[0.2em]">
                    {activeChat === 'concierge' ? 'Active Assistance' : 'Secure Group Channel'}
                  </p>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                </div>
              </div>
            </div>
            <button className="p-3 text-stone-300 hover:text-stone-600 transition-colors relative z-10">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 no-scrollbar bg-[#FDFCFB]/50">
            {(activeChat === 'concierge' ? conciergeMessages : reykjavikMessages).map((m: GroupMessage, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] md:max-w-[75%] space-y-2 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  
                  {m.role === 'model' && m.senderName && (
                    <div className="flex items-center gap-2 mb-1 px-2">
                      {m.senderAvatar && <img src={m.senderAvatar} className="w-5 h-5 rounded-full object-cover" />}
                      <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">{m.senderName}</span>
                    </div>
                  )}

                  <div className={`p-5 md:p-7 ${
                    m.role === 'user' 
                      ? 'bg-stone-900 text-stone-100 rounded-[2rem] rounded-tr-none shadow-xl shadow-stone-900/10' 
                      : 'bg-white text-stone-800 border border-stone-100 rounded-[2rem] rounded-tl-none font-medium luxury-shadow'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap serif italic">{m.text}</p>
                  </div>
                  <p className={`text-[9px] font-black uppercase tracking-[0.3em] px-4 ${m.role === 'user' ? 'text-stone-300' : 'text-stone-400'}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {loading && activeChat === 'concierge' && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white p-6 rounded-full border border-stone-100 flex gap-1.5 luxury-shadow">
                  <div className="w-1.5 h-1.5 bg-[#AF8E4D] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#AF8E4D] rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-[#AF8E4D] rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 md:p-10 border-t border-stone-50 bg-white shrink-0">
            <div className="flex gap-3 md:gap-4 mb-6 overflow-x-auto no-scrollbar pb-2">
              {(activeChat === 'concierge' ? conciergeOptions : reykjavikOptions).map(option => (
                <button 
                  key={option.label}
                  onClick={() => activeChat === 'concierge' ? handleConciergeSend(option.label) : setReykjavikInput(option.label)}
                  disabled={loading}
                  className="whitespace-nowrap flex items-center gap-2 px-5 md:px-6 py-3 md:py-3.5 rounded-full border border-stone-100 bg-stone-50/50 text-[9px] md:text-[10px] font-bold tracking-[0.2em] text-stone-500 hover:border-[#AF8E4D] hover:text-[#AF8E4D] hover:bg-white transition-all uppercase shadow-sm active:scale-95 disabled:opacity-50"
                >
                  <span className="text-[#AF8E4D]">{option.icon}</span>
                  {option.label}
                </button>
              ))}
            </div>
            <div className="relative group">
              <textarea 
                rows={1}
                placeholder={activeChat === 'concierge' ? "Your request, Madame..." : "Message the circle..."}
                value={activeChat === 'concierge' ? conciergeInput : reykjavikInput}
                onChange={(e) => activeChat === 'concierge' ? setConciergeInput(e.target.value) : setReykjavikInput(e.target.value)}
                onKeyDown={(e) => { 
                  if (e.key === 'Enter' && !e.shiftKey) { 
                    e.preventDefault(); 
                    activeChat === 'concierge' ? handleConciergeSend() : handleReykjavikSend(); 
                  } 
                }}
                className="w-full bg-stone-50/50 border border-stone-100 rounded-[2rem] py-5 px-8 pr-20 focus:outline-none focus:ring-1 focus:ring-[#AF8E4D] shadow-inner resize-none text-stone-800 serif italic text-lg transition-all"
              />
              <button 
                onClick={() => activeChat === 'concierge' ? handleConciergeSend() : handleReykjavikSend()}
                disabled={(activeChat === 'concierge' ? !conciergeInput.trim() : !reykjavikInput.trim()) || loading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 bg-stone-900 text-white rounded-full flex items-center justify-center hover:bg-[#AF8E4D] transition-all disabled:opacity-20 shadow-2xl active:scale-95"
              >
                <Send size={22} strokeWidth={2} />
              </button>
            </div>
            <div className="flex items-center justify-center gap-3 mt-5 text-[9px] font-black tracking-[0.4em] text-stone-300 uppercase">
               <ShieldAlert size={12} /> Priority Encryption Active &bull; Vetted Network
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Concierge;
