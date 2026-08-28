import React from 'react';
import { Home, Wrench, AlertTriangle, Calendar, SlidersHorizontal, UserCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.js';
import { useAuth } from '../../context/AuthContext.js';
import { useBooking } from '../../context/BookingContext.js';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { setActiveModal } = useBooking();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050505]/95 backdrop-blur border-t border-white/10 px-2 py-1 shadow-2xl pb-safe">
      <div className="flex items-center justify-around h-15">
        
        {/* Home */}
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center flex-1 h-full min-h-[48px] py-1 px-1 rounded-xl transition ${
            currentView === 'home' ? 'text-white font-black' : 'text-zinc-500 hover:text-zinc-300'
          }`}
          id="mobile-nav-home"
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] uppercase font-bold tracking-wider leading-tight">{t('navHome')}</span>
        </button>

        {/* Services */}
        <button
          onClick={() => onNavigate('services')}
          className={`flex flex-col items-center justify-center flex-1 h-full min-h-[48px] py-1 px-1 rounded-xl transition ${
            currentView === 'services' ? 'text-white font-black' : 'text-zinc-500 hover:text-zinc-300'
          }`}
          id="mobile-nav-services"
        >
          <Wrench className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] uppercase font-bold tracking-wider leading-tight">{t('navServices')}</span>
        </button>

        {/* Emergency Center Button */}
        <button
          onClick={() => onNavigate('emergency')}
          className="flex flex-col items-center justify-center -mt-5 flex-1 min-h-[48px]"
          id="mobile-nav-emergency"
        >
          <div className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-lg shadow-red-950/60 active:scale-95 transition border border-white/20">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <span className="text-[9px] font-black uppercase tracking-wider text-red-400 mt-1">{t('navEmergency')}</span>
        </button>

        {/* Bookings */}
        <button
          onClick={() => onNavigate('bookings')}
          className={`flex flex-col items-center justify-center flex-1 h-full min-h-[48px] py-1 px-1 rounded-xl transition ${
            currentView === 'bookings' ? 'text-white font-black' : 'text-zinc-500 hover:text-zinc-300'
          }`}
          id="mobile-nav-bookings"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] uppercase font-bold tracking-wider leading-tight">{t('navBookings')}</span>
        </button>

        {/* Budget / Role Menu */}
        <button
          onClick={() => setActiveModal('role_switcher')}
          className={`flex flex-col items-center justify-center flex-1 h-full min-h-[48px] py-1 px-1 rounded-xl transition ${
            currentView.includes('admin') || currentView.includes('worker') ? 'text-amber-300 font-black' : 'text-zinc-500 hover:text-zinc-300'
          }`}
          id="mobile-nav-persona"
        >
          <UserCheck className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] uppercase font-bold tracking-wider leading-tight">Role</span>
        </button>

      </div>
    </div>
  );
};
