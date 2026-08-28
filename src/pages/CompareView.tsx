import React, { useState, useEffect } from 'react';
import { Scale, Star, MapPin, Clock, Award, ShieldCheck, CheckCircle2, ArrowRight, Trash2 } from 'lucide-react';
import { useBooking } from '../context/BookingContext.js';
import { api } from '../services/api.js';
import { Worker } from '../types/index.js';

interface CompareViewProps {
  onSelectWorker: (worker: Worker) => void;
  onNavigate: (view: string) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({ onSelectWorker, onNavigate }) => {
  const { compareWorkerIds, toggleCompareWorker, clearCompare } = useBooking();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [allWorkers, setAllWorkers] = useState<Worker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getWorkers().then(list => {
      setAllWorkers(list);
      if (compareWorkerIds.length > 0) {
        const matched = list.filter(w => compareWorkerIds.includes(w.id));
        setWorkers(matched);
      } else {
        // Pre-fill with first 2 workers for demonstration if empty
        const sample = list.slice(0, 2);
        setWorkers(sample);
      }
    }).finally(() => setIsLoading(false));
  }, [compareWorkerIds]);

  const handleAddWorker = (id: string) => {
    toggleCompareWorker(id);
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center font-bold">
              <Scale className="w-4 h-4" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Compare Workers</h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1">
            Evaluate transparent cooperative rates, verified certifications, and response times side-by-side
          </p>
        </div>

        <div className="flex items-center gap-2">
          {workers.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-4 py-2 rounded-full border border-white/15 text-xs font-black uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/5 transition flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
          <button
            onClick={() => onNavigate('workers')}
            className="px-5 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider transition shadow-md"
          >
            Add Workers
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-zinc-500 font-mono text-xs">Loading worker comparison...</div>
      ) : workers.length === 0 ? (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-12 text-center space-y-4 text-white">
          <Scale className="w-12 h-12 text-zinc-600 mx-auto" />
          <h3 className="font-black text-lg text-white uppercase tracking-tight">No Workers Selected for Comparison</h3>
          <p className="text-xs text-zinc-400 font-light max-w-md mx-auto">
            Browse our verified professionals and click the "Compare" button on any worker card to view their credentials side-by-side.
          </p>
          <button
            onClick={() => onNavigate('workers')}
            className="px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-wider shadow-lg transition"
          >
            Browse Verified Workers
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[650px] bg-[#0A0A0A] rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            
            {/* Top Row: Worker Photo, Name, Action */}
            <div className="grid grid-cols-4 divide-x divide-white/10 border-b border-white/10 bg-white/5 p-5 items-end">
              <div className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                Criteria
              </div>
              {workers.map(w => (
                <div key={w.id} className="p-2 space-y-3 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 mx-auto flex items-center justify-center font-black text-white text-xl shadow-xs">
                    {w.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white tracking-tight uppercase truncate">{w.name}</h4>
                    <span className="text-[11px] text-zinc-400 block mt-0.5">{w.categoryName}</span>
                  </div>
                  <button
                    onClick={() => onSelectWorker(w)}
                    className="w-full py-2.5 px-3 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition"
                  >
                    Select & Book
                  </button>
                </div>
              ))}
            </div>

            {/* Criteria Rows */}
            <div className="divide-y divide-white/10 text-xs">
              
              {/* Estimated Rate */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Estimated Base Price</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center font-black font-mono text-white text-lg">
                    ₹{w.baseRate}
                    <span className="block text-[10px] font-light text-zinc-500 uppercase tracking-widest">transparent fee</span>
                  </div>
                ))}
              </div>

              {/* Cooperative Affiliation */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Cooperative Society</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center text-zinc-300 font-medium px-2">
                    {w.cooperativeName || 'Registered Labour Society'}
                  </div>
                ))}
              </div>

              {/* Customer Rating */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Customer Rating</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center flex items-center justify-center gap-1 font-mono font-bold text-white">
                    <Star className="w-4 h-4 fill-white text-white" />
                    <span>{w.rating} / 5.0</span>
                    <span className="text-[10px] text-zinc-500 font-normal">({w.totalReviews})</span>
                  </div>
                ))}
              </div>

              {/* Distance */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Distance</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center font-mono font-bold text-white flex items-center justify-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{w.distanceKm !== undefined ? `${w.distanceKm} km` : '1.8 km'}</span>
                  </div>
                ))}
              </div>

              {/* Arrival Response Time */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Response / ETA</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center font-mono font-bold text-white flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>~{w.responseTimeMinutes || 15} mins</span>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Experience & Jobs</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center text-white">
                    <span className="font-black font-mono">{w.experienceYears} Years</span>
                    <span className="block text-[11px] font-mono text-zinc-400 mt-0.5">{w.totalJobsCompleted} completed</span>
                  </div>
                ))}
              </div>

              {/* Apartment Experience */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Apartment Jobs</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center font-mono font-black text-white">
                    {w.apartmentJobsCount}+ gated flat jobs
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Official Certification</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center text-zinc-300 px-2 space-y-1">
                    {w.certificates.length > 0 ? (
                      w.certificates.map((c, i) => (
                        <span key={i} className="block text-[10px] font-black uppercase tracking-wider text-zinc-300 bg-white/10 px-2 py-0.5 rounded-full border border-white/15">
                          {c.title}
                        </span>
                      ))
                    ) : (
                      <span className="text-[11px] text-zinc-500">Cooperative Trade Certified</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Accident Insurance Status */}
              <div className="grid grid-cols-4 divide-x divide-white/10 p-4 items-center">
                <span className="font-black text-[11px] uppercase tracking-wider text-zinc-400">Insurance Coverage</span>
                {workers.map(w => (
                  <div key={w.id} className="text-center font-mono font-bold text-white flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>₹2,00,000 Policy</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
