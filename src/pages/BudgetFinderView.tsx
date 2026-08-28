import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ShieldCheck, Tag, ArrowRight, Star, Clock, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api.js';
import { ServiceItem, Worker } from '../types/index.js';
import { ServiceCard } from '../components/common/ServiceCard.js';
import { WorkerCard } from '../components/common/WorkerCard.js';

interface BudgetFinderViewProps {
  onSelectService: (service: ServiceItem) => void;
  onSelectWorker: (worker: Worker) => void;
}

export const BudgetFinderView: React.FC<BudgetFinderViewProps> = ({ onSelectService, onSelectWorker }) => {
  const [budget, setBudget] = useState<number>(350);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getServices(),
      api.getWorkers()
    ]).then(([srvs, wrks]) => {
      setServices(srvs);
      setWorkers(wrks);
    }).finally(() => setIsLoading(false));
  }, []);

  const budgetServices = services.filter(s => s.budgetPrice <= budget);
  const budgetWorkers = workers.filter(w => w.baseRate <= budget);

  return (
    <div className="space-y-8 pb-20">
      
      {/* Interactive Budget Header Banner */}
      <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-[10px] uppercase font-black tracking-[0.2em] bg-white/10 text-white px-3 py-1 rounded-full inline-block border border-white/15">
            Affordability-First Architecture
          </span>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Budget Service Finder
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            Tell us what you can afford, and we will match you with verified cooperative professionals and guaranteed fixed-fee packages with zero hidden markups.
          </p>
        </div>

        {/* Big Interactive Slider */}
        <div className="bg-white/5 border border-white/15 p-6 rounded-3xl space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em]">
              Selected Ceiling:
            </span>
            <span className="text-3xl sm:text-5xl font-black font-mono text-white tracking-tight">
              ₹{budget}
            </span>
          </div>

          <input
            type="range"
            min="199"
            max="800"
            step="50"
            value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            className="w-full h-2.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-white"
          />

          <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
            <span>₹199 (Essential)</span>
            <span>₹350 (Standard)</span>
            <span>₹500 (Comprehensive)</span>
            <span>₹800+ (Master)</span>
          </div>
        </div>

        {/* Quick Summary Strip */}
        <div className="flex flex-wrap gap-4 text-xs pt-1">
          <div className="flex items-center gap-2 font-bold text-white font-mono">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>{budgetServices.length} Fixed-Fee Services fit this budget</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-white font-mono">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>{budgetWorkers.length} Cooperative Workers available</span>
          </div>
        </div>
      </div>

      {/* Matching Services Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-xl text-white uppercase tracking-tight">Services Within ₹{budget}</h3>
            <p className="text-xs text-zinc-400 font-light mt-0.5">All prices include cooperative labor and essential tooling</p>
          </div>
          <span className="text-xs font-mono font-black text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
            {budgetServices.length} Available
          </span>
        </div>

        {budgetServices.length === 0 ? (
          <div className="p-8 text-center bg-[#0A0A0A] rounded-3xl border border-white/10 text-zinc-400 text-xs font-light">
            No services listed below ₹{budget}. Increase the slider above to discover options starting from ₹199.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgetServices.map(srv => (
              <ServiceCard
                key={srv.id}
                service={srv}
                onSelect={onSelectService}
              />
            ))}
          </div>
        )}
      </div>

      {/* Matching Cooperative Professionals */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-black text-xl text-white uppercase tracking-tight">Cooperative Workers Within ₹{budget}</h3>
            <p className="text-xs text-zinc-400 font-light mt-0.5">Regulated base rates negotiated with labor societies</p>
          </div>
          <span className="text-xs font-mono font-black text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
            {budgetWorkers.length} Professionals
          </span>
        </div>

        {budgetWorkers.length === 0 ? (
          <div className="p-8 text-center bg-[#0A0A0A] rounded-3xl border border-white/10 text-zinc-400 text-xs font-light">
            No workers available below ₹{budget}.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgetWorkers.map(w => (
              <WorkerCard
                key={w.id}
                worker={w}
                onBook={onSelectWorker}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
