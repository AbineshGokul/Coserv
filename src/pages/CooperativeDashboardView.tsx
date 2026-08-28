import React, { useState, useEffect } from 'react';
import {
  Building2, Users, ShieldCheck, HeartHandshake, Sparkles,
  TrendingUp, Award, CheckCircle2, AlertCircle, ArrowRight
} from 'lucide-react';
import { api } from '../services/api.js';
import { Cooperative, Worker } from '../types/index.js';

export const CooperativeDashboardView: React.FC = () => {
  const [cooperatives, setCooperatives] = useState<Cooperative[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [allocationApproved, setAllocationApproved] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'welfare' | 'allocation'>('members');

  useEffect(() => {
    Promise.all([
      api.getCooperatives(),
      api.getWorkers()
    ]).then(([coops, wrks]) => {
      setCooperatives(coops);
      setWorkers(wrks);
    });
  }, []);

  const activeCoop = cooperatives[0] || {
    id: 'coop-1',
    name: 'Ponmar Labour & Artisan Cooperative Society',
    registrationNumber: 'TN-COOP-CHEN-2021-894',
    zone: 'Ponmar & Medavakkam',
    totalWorkers: 28,
    activeWorkersToday: 24,
    welfareFundBalance: 124500,
    insuranceCoverAmount: 200000,
    averageRating: 4.84
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Society Header */}
      <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-black tracking-[0.2em] bg-white/10 text-white px-3 py-1 rounded-full inline-block border border-white/15">
              State-Registered Labor Cooperative Portal
            </span>
            <h2 className="text-xl sm:text-3xl font-black uppercase tracking-tight text-white">
              {activeCoop.name}
            </h2>
            <p className="text-xs text-zinc-400 font-light">
              Registration No: <strong className="font-mono text-white">{activeCoop.registrationNumber}</strong> • Jurisdiction: {activeCoop.zone}
            </p>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/15 text-center shrink-0">
            <span className="text-[9px] uppercase font-black tracking-widest text-zinc-400 block">Welfare Fund Pool</span>
            <span className="text-2xl sm:text-3xl font-black font-mono text-white">₹{activeCoop.welfareFundBalance.toLocaleString()}</span>
            <span className="text-[10px] text-zinc-400 font-light block">Accident & Health Safety Net</span>
          </div>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Registered Artisans</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1 block">{activeCoop.totalWorkers}</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">{activeCoop.activeWorkersToday} active on duty</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Average Rating</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1 block">{activeCoop.averageRating} ★</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">Across 420+ jobs</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Accident Policy</span>
          <span className="text-xl sm:text-2xl font-black font-mono text-white mt-1 block">₹2 Lakhs</span>
          <span className="text-[11px] font-mono text-emerald-400 mt-1 block font-bold">100% Enrollment</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Direct Payout Share</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-1 block">85.4%</span>
          <span className="text-[11px] font-mono text-zinc-400 mt-1 block">Highest in TN sector</span>
        </div>
      </div>

      {/* AI Worker Allocation Recommendation */}
      <div className="bg-white/5 border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white text-black flex items-center justify-center font-bold shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-sm uppercase tracking-wider text-white">
                AI Workforce Allocation
              </h4>
              <p className="text-xs text-zinc-400 font-light mt-0.5">
                Surge detected in Medavakkam high-rises (+38% plumbing queries). Dynamic deployment advised.
              </p>
            </div>
          </div>

          <button
            onClick={() => setAllocationApproved(!allocationApproved)}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition whitespace-nowrap shadow-md self-start sm:self-auto ${
              allocationApproved
                ? 'bg-emerald-400 text-black'
                : 'bg-white hover:bg-zinc-200 text-black'
            }`}
          >
            {allocationApproved ? '✓ Shift Approved' : 'Approve Dynamic Shift'}
          </button>
        </div>

        {allocationApproved && (
          <div className="p-3.5 bg-white/10 rounded-2xl border border-white/20 text-xs text-zinc-200 font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
            <span>3 Plumbers and 2 Electricians reassigned to Medavakkam priority buffer. Mobile app notifications dispatched.</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-xs">
        <button
          onClick={() => setActiveTab('members')}
          className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
            activeTab === 'members'
              ? 'bg-white text-black shadow-lg'
              : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
          }`}
        >
          Society Roster ({workers.length})
        </button>
        <button
          onClick={() => setActiveTab('welfare')}
          className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
            activeTab === 'welfare'
              ? 'bg-white text-black shadow-lg'
              : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
          }`}
        >
          Welfare Ledger
        </button>
      </div>

      {/* TAB 1: Member Roster */}
      {activeTab === 'members' && (
        <div className="space-y-3">
          {workers.map(w => (
            <div key={w.id} className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-5 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-black text-white text-base">
                  {w.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-black text-base text-white tracking-tight uppercase">{w.name}</h4>
                    <span className="text-[9px] font-black uppercase tracking-widest bg-white/10 text-white border border-white/15 px-2.5 py-0.5 rounded-full">
                      {w.categoryName}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    {w.experienceYears} Years Exp • {w.totalJobsCompleted} jobs • {w.apartmentJobsCount} gated units serviced
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-right sm:self-center">
                <div>
                  <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest block">Rating</span>
                  <span className="text-sm font-black font-mono text-white">{w.rating} ★ ({w.totalReviews})</span>
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest block">Base Rate</span>
                  <span className="text-lg font-black font-mono text-white">₹{w.baseRate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Welfare Fund Ledger */}
      {activeTab === 'welfare' && (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 shadow-2xl space-y-4 text-white text-xs">
          <h4 className="font-black text-base text-white uppercase tracking-tight">Recent Welfare Grants & Claims Paid Out</h4>

          <div className="divide-y divide-white/10">
            {[
              { title: 'Tool Modernization Grant (Cordless Rotary Drill Kit)', worker: 'Murugan R', amount: '₹4,500', date: 'Yesterday' },
              { title: 'Child Higher Education Scholarship Grant', worker: 'Arumugam K', amount: '₹10,000', date: '3 days ago' },
              { title: 'Emergency Hospitalization Medical Aid', worker: 'Kavitha S', amount: '₹15,000', date: '1 week ago' },
              { title: 'Personal Safety Harness & Insulated Glove Kit', worker: 'Senthil V', amount: '₹2,800', date: '2 weeks ago' }
            ].map((grant, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between">
                <div>
                  <h5 className="font-black text-sm text-white uppercase tracking-tight">{grant.title}</h5>
                  <p className="text-[11px] text-zinc-400 font-light mt-0.5">Beneficiary: {grant.worker} • Date: {grant.date}</p>
                </div>
                <span className="font-black font-mono text-base text-white">{grant.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
