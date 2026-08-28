import React, { useState } from 'react';
import {
  ShieldCheck, MapPin, Globe, AlertTriangle, User,
  CheckCircle, ChevronDown, SlidersHorizontal, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.js';
import { useLanguage } from '../../context/LanguageContext.js';
import { useBooking } from '../../context/BookingContext.js';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { user, activeLocation, locations, setActiveLocation, switchRole } = useAuth();
  const { currentLanguage, setLanguage, languages, t } = useLanguage();
  const { compareWorkerIds, setActiveModal } = useBooking();
  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'worker':
        return { label: 'Worker Mode', color: 'bg-amber-500/10 text-amber-300 border-amber-500/30' };
      case 'cooperative_admin':
        return { label: 'Cooperative Admin', color: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' };
      case 'apartment_admin':
        return { label: 'Apartment RWA Admin', color: 'bg-purple-500/10 text-purple-300 border-purple-500/30' };
      case 'platform_admin':
        return { label: 'Platform Operations', color: 'bg-blue-500/10 text-blue-300 border-blue-500/30' };
      default:
        return { label: 'Customer View', color: 'bg-white/5 text-zinc-300 border-white/15' };
    }
  };

  const badge = user ? getRoleBadge(user.role) : null;

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left focus:outline-hidden group"
              id="coserve-logo-btn"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center font-black shadow-sm group-hover:bg-zinc-200 transition">
                <ShieldCheck className="w-5 h-5 text-black" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-xl sm:text-2xl text-white tracking-tighter">COSERVE</span>
                  <span className="text-[9px] uppercase font-black tracking-[0.2em] px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 border border-white/15">Coop</span>
                </div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest hidden sm:block font-bold">
                  {t('tagline')}
                </p>
              </div>
            </button>

            {/* Location Selector */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowLocationMenu(!showLocationMenu)}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-300 transition"
                id="location-picker-btn"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{activeLocation.name}, {activeLocation.city}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
              </button>

              {showLocationMenu && (
                <div className="absolute left-0 mt-2 w-60 bg-[#0A0A0A] rounded-2xl shadow-2xl border border-white/15 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3.5 py-1.5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                    Service Areas (Chennai)
                  </div>
                  {locations.map(loc => (
                    <button
                      key={loc.id}
                      onClick={() => {
                        setActiveLocation(loc);
                        setShowLocationMenu(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between hover:bg-white/5 transition ${
                        activeLocation.id === loc.id ? 'bg-white/10 text-white font-bold' : 'text-zinc-400'
                      }`}
                    >
                      <div>
                        <span className="block font-bold text-white">{loc.name}</span>
                        <span className="text-[10px] font-mono text-zinc-500">{loc.pincode} • {loc.radiusKm}km radius</span>
                      </div>
                      {activeLocation.id === loc.id && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {[
              { id: 'home', label: t('navHome') },
              { id: 'services', label: t('navServices') },
              { id: 'workers', label: t('navWorkers') },
              { id: 'apartments', label: t('navApartments') },
              { id: 'budget', label: t('myBudget'), icon: SlidersHorizontal },
              { id: 'bookings', label: t('navBookings') }
            ].map(item => {
              const isActive = currentView === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-white text-black font-black'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Compare Counter Button */}
            {compareWorkerIds.length > 0 && (
              <button
                onClick={() => onNavigate('compare')}
                className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition"
              >
                <span>Compare</span>
                <span className="w-4 h-4 rounded-full bg-white text-black text-[10px] flex items-center justify-center font-black">
                  {compareWorkerIds.length}
                </span>
              </button>
            )}

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[11px] font-black uppercase tracking-wider text-zinc-300 hover:bg-white/10 transition"
                id="lang-selector-btn"
                title="Change language"
              >
                <Globe className="w-3.5 h-3.5 text-zinc-400" />
                <span>{currentLanguage}</span>
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-[#0A0A0A] rounded-2xl shadow-2xl border border-white/15 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3.5 py-1 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                    Language
                  </div>
                  {languages.map(l => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-white/5 transition ${
                        currentLanguage === l.code ? 'bg-white/10 text-white font-bold' : 'text-zinc-400'
                      }`}
                    >
                      <span className="font-bold">{l.nativeName}</span>
                      <span className="text-[10px] font-mono text-zinc-500">{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Emergency Button */}
            <button
              onClick={() => onNavigate('emergency')}
              className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-[11px] sm:text-xs font-black uppercase tracking-[0.15em] shadow-lg shadow-red-950/50 transition transform active:scale-95"
              id="navbar-emergency-btn"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{t('emergencyHelp')}</span>
            </button>

            {/* Role Switcher Pill / User Avatar */}
            <div className="relative">
              <button
                onClick={() => setActiveModal('role_switcher')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition ${badge?.color || 'bg-white/5 text-zinc-300 border-white/15'}`}
                id="role-switcher-btn"
                title="Switch demo persona"
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{badge?.label}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
