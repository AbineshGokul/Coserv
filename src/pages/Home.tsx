import React, { useState, useEffect } from 'react';
import {
  Search, Sparkles, AlertTriangle, ShieldCheck, Clock, Users,
  ArrowRight, CheckCircle2, ChevronRight, Wrench, Zap, Droplets,
  Wind, Hammer, Sparkle, SlidersHorizontal
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.js';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { api } from '../services/api.js';
import { ServiceCategory, ServiceItem, Worker, Booking, ProblemDiagnosis } from '../types/index.js';
import { WorkerCard } from '../components/common/WorkerCard.js';
import { ServiceCard } from '../components/common/ServiceCard.js';

interface HomeProps {
  onNavigate: (view: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectWorker: (worker: Worker) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onSelectService, onSelectWorker }) => {
  const { t } = useLanguage();
  const { activeLocation } = useAuth();
  const { bookingDraft, setBookingDraft } = useBooking();

  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);

  // AI Diagnosis State
  const [aiQuery, setAiQuery] = useState('');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [aiDiagnosis, setAiDiagnosis] = useState<ProblemDiagnosis | null>(null);

  useEffect(() => {
    // Fetch initial catalog and workers
    Promise.all([
      api.getCategories(),
      api.getServices(),
      api.getWorkers(),
      api.getBookings({ customerId: 'cust-1' })
    ]).then(([cats, srvs, wrks, bks]) => {
      setCategories(cats);
      setServices(srvs);
      setWorkers(wrks);
      setRecentBookings(bks.slice(0, 2));
    }).catch(err => console.error('Error fetching home data:', err));
  }, []);

  const handleAiDiagnose = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiQuery.trim()) return;

    setIsDiagnosing(true);
    try {
      const result = await api.diagnoseProblem(aiQuery);
      setAiDiagnosis(result);
    } catch (err) {
      console.error('Diagnosis failed:', err);
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleApplyDiagnosis = (diagnosis: ProblemDiagnosis) => {
    const matchedService = services.find(s => s.id === diagnosis.recommendedServiceId) || services[0];
    if (matchedService) {
      onSelectService(matchedService);
    }
  };

  const getCategoryIcon = (code: string) => {
    switch (code) {
      case 'plumbing': return Droplets;
      case 'electrical': return Zap;
      case 'cleaning': return Sparkle;
      case 'ac_appliances': return Wind;
      case 'carpentry': return Hammer;
      default: return Wrench;
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0c0c0c] border border-white/10 text-white p-6 sm:p-12 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 text-zinc-300 text-[10px] font-black uppercase tracking-[0.2em] border border-white/15">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Serving {activeLocation.name}, {activeLocation.city} • 100% Cooperative</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none text-white">
            {t('heroHeadline')}
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
            {t('heroSub')}
          </p>

          {/* AI Natural Language Diagnosis Search Bar */}
          <div className="pt-2">
            <form onSubmit={handleAiDiagnose} className="flex flex-col sm:flex-row gap-2 bg-black/60 p-2 rounded-2xl backdrop-blur-md border border-white/15">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={e => setAiQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-10 pr-4 py-2.5 bg-transparent text-white placeholder-zinc-500 text-xs sm:text-sm font-medium focus:outline-hidden"
                  id="home-search-input"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isDiagnosing || !aiQuery.trim()}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition disabled:opacity-40 flex items-center justify-center gap-2"
                  id="home-diagnose-btn"
                >
                  <Sparkles className="w-3.5 h-3.5 text-black" />
                  <span>{isDiagnosing ? 'Analyzing...' : t('diagnoseAi')}</span>
                </button>
              </div>
            </form>

            {/* Quick search tags */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Quick issues:</span>
              {[
                'Water tap leakage',
                'MCB tripping & spark',
                'AC gas recharge',
                'Apartment bathroom deep clean',
                'Main door lock stuck'
              ].map((query, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setAiQuery(query);
                    api.diagnoseProblem(query).then(setAiDiagnosis).catch(console.error);
                  }}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 text-[11px] transition border border-white/10 font-mono"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>

          {/* AI Diagnosis Result Card (if generated) */}
          {aiDiagnosis && (
            <div className="mt-4 p-5 rounded-2xl bg-[#0A0A0A] text-[#F5F5F5] shadow-2xl border border-white/20 animate-in fade-in zoom-in-95">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25 mb-1.5">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>AI Problem Diagnosis: {aiDiagnosis.categoryName}</span>
                  </div>
                  <h4 className="font-black text-base text-white tracking-tight">{aiDiagnosis.identifiedProblem}</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{aiDiagnosis.explanation}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[9px] text-zinc-500 uppercase font-black tracking-wider block">Estimated Rate</span>
                  <span className="text-xl font-black text-white tracking-tighter">₹{aiDiagnosis.estimatedPriceMin} - ₹{aiDiagnosis.estimatedPriceMax}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-zinc-400">
                  Recommended: <strong className="text-white font-bold">{aiDiagnosis.recommendedServiceName}</strong>
                </span>
                <button
                  onClick={() => handleApplyDiagnosis(aiDiagnosis)}
                  className="px-4 py-2 rounded-full bg-white text-black hover:bg-zinc-200 font-black text-[11px] uppercase tracking-[0.15em] shadow-sm transition flex items-center gap-1.5"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Hyperlocal Trust Strip */}
        <div className="relative z-10 mt-10 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center font-mono font-black text-base">
              ₹
            </div>
            <div>
              <p className="font-black text-white uppercase tracking-wider text-xs">From ₹199</p>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Fair pricing</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-emerald-400 flex items-center justify-center font-mono font-black text-sm">
              85%
            </div>
            <div>
              <p className="font-black text-white uppercase tracking-wider text-xs">Direct to Worker</p>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">No middleman</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center font-mono font-black text-sm">
              ₹2L
            </div>
            <div>
              <p className="font-black text-white uppercase tracking-wider text-xs">Worker Insurance</p>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Covered by Coop</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-amber-400 flex items-center justify-center font-mono font-black text-sm">
              12m
            </div>
            <div>
              <p className="font-black text-white uppercase tracking-wider text-xs">Emergency ETA</p>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Hyperlocal dispatch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Alert Banner */}
      <section className="bg-[#150808] border border-red-500/30 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-red-950/60">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-base text-white tracking-tight">{t('emergencyBannerTitle')}</h3>
              <span className="text-[9px] font-black text-red-400 bg-red-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider border border-red-500/30">
                Active 24/7
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5 max-w-xl">
              {t('emergencyBannerSub')}
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('emergency')}
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-[0.15em] shadow-lg shadow-red-950/60 transition active:scale-95 whitespace-nowrap"
          id="home-emergency-cta"
        >
          Request Immediate Help
        </button>
      </section>

      {/* Active / Recent Bookings Quick Card (if exists) */}
      {recentBookings.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-lg text-white tracking-tight uppercase">{t('recentBookings')}</h3>
            <button
              onClick={() => onNavigate('bookings')}
              className="text-[11px] font-black uppercase tracking-wider text-zinc-400 hover:text-white flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentBookings.map(bk => (
              <div key={bk.id} className="bg-[#0A0A0A] rounded-2xl border border-white/10 p-5 shadow-lg flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[9px] font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25 uppercase tracking-wider">
                      {bk.status.replace('_', ' ')}
                    </span>
                    <h4 className="font-black text-base text-white mt-2 tracking-tight">{bk.serviceName}</h4>
                    <p className="text-xs text-zinc-400">Worker: {bk.workerName} ({bk.cooperativeName})</p>
                  </div>
                  <span className="text-xl font-black text-white tracking-tighter">₹{bk.totalAmount}</span>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs text-zinc-400">
                    Arrival OTP: <strong className="font-mono text-white text-sm bg-white/10 px-2 py-0.5 rounded font-bold border border-white/10">{bk.arrivalOtp}</strong>
                  </div>
                  <button
                    onClick={() => {
                      setBookingDraft(prev => ({ ...prev, worker: null }));
                      onNavigate('tracking');
                    }}
                    className="text-[11px] font-black uppercase tracking-wider text-white hover:text-zinc-300 flex items-center gap-1"
                  >
                    <span>Track Live</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Popular Categories Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-xl sm:text-2xl text-white tracking-tight">{t('popularServices')}</h3>
            <p className="text-xs text-zinc-500">Transparent rates negotiated with local labor cooperatives</p>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="text-[11px] font-black uppercase tracking-wider text-zinc-400 hover:text-white flex items-center gap-1"
          >
            <span>Explore All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {categories.map(cat => {
            const Icon = getCategoryIcon(cat.code);
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate('services')}
                className="bg-[#0A0A0A] rounded-2xl border border-white/10 hover:border-white/30 p-5 text-left shadow-lg hover:shadow-2xl transition group focus:outline-hidden"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition mb-3 border border-white/10">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-black text-sm text-white tracking-tight group-hover:text-zinc-200 transition">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">
                  {cat.description}
                </p>
                <span className="text-[11px] font-mono font-bold text-zinc-400 group-hover:text-white block mt-2">
                  From ₹199
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Services (Top 4) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-xl sm:text-2xl text-white tracking-tight">Budget-Friendly Home Services</h3>
            <p className="text-xs text-zinc-500">Verified standards • Guaranteed workmanship</p>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="text-[11px] font-black uppercase tracking-wider text-zinc-400 hover:text-white flex items-center gap-1"
          >
            <span>View Catalog</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.slice(0, 4).map(srv => (
            <ServiceCard
              key={srv.id}
              service={srv}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </section>

      {/* Affordable Near You (Worker Showcase) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-xl sm:text-2xl text-white tracking-tight">{t('affordableNearYou')}</h3>
            <p className="text-xs text-zinc-500">Top-rated cooperative professionals in {activeLocation.name}</p>
          </div>
          <button
            onClick={() => onNavigate('workers')}
            className="text-[11px] font-black uppercase tracking-wider text-zinc-400 hover:text-white flex items-center gap-1"
          >
            <span>See All Workers</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workers.slice(0, 3).map(worker => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onBook={onSelectWorker}
            />
          ))}
        </div>
      </section>

      {/* Apartment Services Banner */}
      <section className="bg-[#0c0c0c] border border-white/15 text-white rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2.5 max-w-xl">
          <span className="text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/25">
            For Gated Communities & RWAs
          </span>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
            Apartment Bulk Booking & Common Area Maintenance
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            Organize society AC servicing drives, water pump checks, or plumbing maintenance. Enjoy up to 15% discount for group flat bookings.
          </p>
        </div>

        <button
          onClick={() => onNavigate('apartments')}
          className="px-6 py-3 rounded-full bg-white text-black hover:bg-zinc-200 font-black text-xs uppercase tracking-[0.15em] shadow-lg transition whitespace-nowrap active:scale-95"
        >
          Explore Apartment Portal
        </button>
      </section>

    </div>
  );
};
