import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Compass, Briefcase, Users, MessageSquare, User, ShieldAlert } from 'lucide-react';
import SafetyOverlay from './SafetyOverlay';
import { UserStatus } from '../types';

interface LayoutProps {
  userStatus: UserStatus;
}

const Layout: React.FC<LayoutProps> = ({ userStatus }) => {
  const [showSafety, setShowSafety] = useState(false);
  const isGuest = userStatus === UserStatus.GUEST;

  return (
    <div className="relative min-h-screen bg-teal-50 overflow-x-hidden">
      {/* Shared Background Image - Synchronized with Landing Page aesthetic */}
      <div className="fixed inset-0 z-0 h-full w-full pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=2400" 
          alt="Luxury Sanctuary Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-teal-50/90 backdrop-blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-teal-50/40 backdrop-blur-2xl border-b border-teal-100/30 px-6 md:px-8 py-4 md:py-5 flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter text-stone-900 leading-none">
            HER <span className="text-[#C5A059] serif italic font-medium">Élysium</span>
          </h1>
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] font-semibold text-teal-600/40 mt-1">Private Travel Circle</span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          {!isGuest && (
            <button 
              onClick={() => setShowSafety(true)}
              className="p-3 md:p-3.5 rounded-full bg-rose-50/80 backdrop-blur-sm text-rose-600 hover:bg-rose-100 transition-all border border-rose-100 shadow-sm"
              aria-label="Safety Assistance"
            >
              <ShieldAlert size={20} />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 pb-44 max-w-5xl mx-auto w-full px-6 pt-6 md:pt-10">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-stone-900/95 backdrop-blur-2xl px-6 md:px-10 py-3 md:py-4 flex items-center gap-8 md:gap-12 rounded-full border border-teal-500/10 shadow-2xl w-max max-w-[95vw] transition-all duration-500">
        <NavItem to="/" icon={<Compass size={22} />} label="Discover" />
        <NavItem to="/trips" icon={<Briefcase size={22} />} label="Trips" />
        {!isGuest && (
          <>
            <NavItem to="/community" icon={<Users size={22} />} label="Circle" />
            <NavItem to="/concierge" icon={<MessageSquare size={22} />} label="Message" />
            <NavItem to="/profile" icon={<User size={22} />} label="Profile" />
          </>
        )}
      </nav>

      {/* Safety Modal */}
      {showSafety && <SafetyOverlay onClose={() => setShowSafety(false)} />}
    </div>
  );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex flex-col items-center gap-1 transition-all group ${isActive ? 'text-[#C5A059]' : 'text-white/40 hover:text-white'}`
    }
  >
    <div className="transition-transform group-hover:scale-110 duration-300">
      {icon}
    </div>
    <span className="text-[7px] md:text-[8px] font-bold uppercase tracking-[0.2em]">{label}</span>
  </NavLink>
);

export default Layout;