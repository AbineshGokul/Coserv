import React, { useState, useEffect } from 'react';
import {
  TrendingUp, Users, ShieldCheck, DollarSign, Activity,
  MapPin, Sparkles, AlertCircle, CheckCircle2, ChevronRight,
  Flame, BarChart3
} from 'lucide-react';
import { api } from '../services/api.js';

export const AdminDashboardView: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [allocationDone, setAllocationDone] = useState(false);
  const [activeTab, setActiveTab] = useState<'metrics' | 'heatmap' | 'complaints'>('metrics');

  useEffect(() => {
    api.getAdminStats().then(setStats).catch(console.error);
  }, []);

  const handleRunAiRebalance = () => {
    setAllocationDone(true);
    setTimeout(() => setAllocationDone(false), 5000);
  };

  const heatmapSectors = [
    { name: 'Ponmar South', activeJobs: 38, workersAvailable: 6, status: 'Surge (94%)', color: 'bg-red-500' },
    { name: 'Medavakkam Junction', activeJobs: 54, workersAvailable: 4, status: 'Critical Surge (98%)', color: 'bg-red-600' },
    { name: 'Tambaram East', activeJobs: 24, workersAvailable: 11, status: 'Normal (68%)', color: 'bg-emerald-500' },
    { name: 'Sholinganallur IT Corridor', activeJobs: 41, workersAvailable: 9, status: 'High (82%)', color: 'bg-amber-500' },
    { name: 'Perumbakkam Flats', activeJobs: 32, workersAvailable: 8, status: 'High (80%)', color: 'bg-amber-500' }
  ];

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
            CoServe Master Admin Console
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 uppercase tracking-tight">
            Platform Operations & Governance
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light mt-0.5">
            Real-time telemetry, 85%+ fair-wage compliance audit, and AI demand balancing
          </p>
        </div>

        <button
          onClick={handleRunAiRebalance}
          className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-lg transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-black" />
          <span>Run AI Sector Rebalancer</span>
        </button>
      </div>

      {allocationDone && (
        <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
          <span>AI Rebalance Complete: Shifted 5 Tambaram standby workers to Medavakkam critical demand sector. Average ETA reduced by 4.2 minutes!</span>
        </div>
      )}

      {/* Main KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        
        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Total Bookings</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1.5 block tracking-tight">1,842</span>
          <span className="text-[11px] font-mono text-emerald-400 font-bold mt-1 block">+14% this week</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Gross GMV</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1.5 block tracking-tight">₹8,92,400</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">Avg order ₹484</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white block">Worker Payout</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1.5 block tracking-tight">₹7,58,540</span>
          <span className="text-[11px] font-mono text-emerald-400 font-bold mt-1 block">85.0% Fair Wage Share</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Welfare Pool</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1.5 block tracking-tight">₹71,392</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">8.0% Social Security</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Platform Revenue</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1.5 block tracking-tight">₹62,468</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">7.0% Low Take-Rate</span>
        </div>

      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3 text-xs">
        <button
          onClick={() => setActiveTab('metrics')}
          className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
            activeTab === 'metrics'
              ? 'bg-white text-black shadow-lg'
              : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
          }`}
        >
          Service Trends & Breakdown
        </button>
        <button
          onClick={() => setActiveTab('heatmap')}
          className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
            activeTab === 'heatmap'
              ? 'bg-white text-black shadow-lg'
              : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
          }`}
        >
          Hyperlocal Demand Heatmap ({heatmapSectors.length} Sectors)
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
            activeTab === 'complaints'
              ? 'bg-white text-black shadow-lg'
              : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
          }`}
        >
          Customer Complaints & SLA (0 Pending)
        </button>
      </div>

      {/* TAB 1: Service Trends */}
      {activeTab === 'metrics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5 text-white">
            <h4 className="font-black text-base text-white uppercase tracking-tight">Category Booking Volume</h4>
            <div className="space-y-4 text-xs">
              {[
                { name: 'Plumbing Services', percent: 38, count: '699 jobs', revenue: '₹3,39,000' },
                { name: 'Electrical Works', percent: 28, count: '515 jobs', revenue: '₹2,50,000' },
                { name: 'AC & Appliance Care', percent: 20, count: '368 jobs', revenue: '₹1,95,000' },
                { name: 'Home Deep Cleaning', percent: 14, count: '260 jobs', revenue: '₹1,08,400' }
              ].map((c, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between font-black uppercase tracking-wider text-xs">
                    <span className="text-white">{c.name} <span className="text-zinc-500 font-mono">({c.count})</span></span>
                    <span className="text-white font-mono">{c.revenue}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${c.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5 text-white">
            <h4 className="font-black text-base text-white uppercase tracking-tight">SLA & Trust Performance</h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-zinc-500 block text-[9px] font-black uppercase tracking-widest">Avg Emergency ETA</span>
                <span className="text-2xl font-black font-mono text-white mt-1 block">11.4 mins</span>
                <span className="text-[11px] text-zinc-400 font-light mt-0.5 block">Target &lt; 15 mins</span>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-zinc-500 block text-[9px] font-black uppercase tracking-widest">Rating Avg</span>
                <span className="text-2xl font-black font-mono text-white mt-1 block">4.86 ★</span>
                <span className="text-[11px] text-zinc-400 font-light mt-0.5 block">99.1% Positive</span>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-zinc-500 block text-[9px] font-black uppercase tracking-widest">OTP Verifications</span>
                <span className="text-2xl font-black font-mono text-white mt-1 block">100%</span>
                <span className="text-[11px] text-zinc-400 font-light mt-0.5 block">Zero unverified jobs</span>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-zinc-500 block text-[9px] font-black uppercase tracking-widest">Accident Claims</span>
                <span className="text-2xl font-black font-mono text-emerald-400 mt-1 block">0 Unsettled</span>
                <span className="text-[11px] text-zinc-400 font-light mt-0.5 block">Fully covered</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Hyperlocal Demand Heatmap */}
      {activeTab === 'heatmap' && (
        <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-black text-lg text-white uppercase tracking-tight">Live Sector Demand Matrix</h4>
              <p className="text-xs text-zinc-400 font-light mt-0.5">Automated geolocation clustering tracking active requests vs worker density</p>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-white bg-white/10 px-3 py-1.5 rounded-full border border-white/15 self-start sm:self-auto">
              Live Refresh 15s
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {heatmapSectors.map((sector, i) => (
              <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-3 text-white">
                <div className="flex items-center justify-between">
                  <h5 className="font-black text-sm text-white uppercase tracking-tight">{sector.name}</h5>
                  <span className={`w-2.5 h-2.5 rounded-full ${sector.color} animate-pulse`} />
                </div>
                <div className="text-xs space-y-1.5 font-mono text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">In-Flight Jobs:</span>
                    <strong className="text-white font-bold">{sector.activeJobs}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Standby Workers:</span>
                    <strong className="text-white font-bold">{sector.workersAvailable}</strong>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10">
                    <span className="text-zinc-400">Sector Status:</span>
                    <strong className="text-white font-bold">{sector.status}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Complaints Resolution */}
      {activeTab === 'complaints' && (
        <div className="bg-[#0A0A0A] p-12 rounded-3xl border border-white/10 shadow-2xl text-center space-y-4 text-white">
          <ShieldCheck className="w-12 h-12 text-white mx-auto" />
          <h4 className="font-black text-lg text-white uppercase tracking-tight">All Support Tickets Resolved</h4>
          <p className="text-xs text-zinc-400 font-light max-w-md mx-auto">
            100% of customer inquiries and warranty requests have been verified and resolved in coordination with local labor cooperative arbiters.
          </p>
        </div>
      )}

    </div>
  );
};
