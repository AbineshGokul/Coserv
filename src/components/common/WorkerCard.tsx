import React from 'react';
import { ShieldCheck, Star, MapPin, Clock, Award, Building2, Check, Scale } from 'lucide-react';
import { Worker } from '../../types/index.js';
import { useBooking } from '../../context/BookingContext.js';

interface WorkerCardProps {
  worker: Worker;
  onBook: (worker: Worker) => void;
  onViewProfile?: (worker: Worker) => void;
}

export const WorkerCard: React.FC<WorkerCardProps> = ({ worker, onBook, onViewProfile }) => {
  const { compareWorkerIds, toggleCompareWorker } = useBooking();
  const isCompared = compareWorkerIds.includes(worker.id);

  const getProviderBadge = (type: string) => {
    switch (type) {
      case 'cooperative':
        return { label: 'Cooperative Pro', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' };
      case 'apartment_specialist':
        return { label: 'Apartment Specialist', color: 'bg-purple-500/10 text-purple-300 border-purple-500/25' };
      case 'independent':
        return { label: 'Independent Pro', color: 'bg-white/5 text-zinc-300 border-white/15' };
      case 'premium':
        return { label: 'Premium Master', color: 'bg-amber-500/10 text-amber-300 border-amber-500/25' };
      default:
        return { label: 'Certified Pro', color: 'bg-white/5 text-zinc-300 border-white/15' };
    }
  };

  const badge = getProviderBadge(worker.providerType);

  return (
    <div className="bg-[#0A0A0A] rounded-2xl border border-white/10 hover:border-white/25 p-5 shadow-lg transition flex flex-col justify-between group">
      
      <div>
        {/* Top badges & Compare check */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full border ${badge.color}`}>
            {badge.label}
          </span>
          <button
            onClick={() => toggleCompareWorker(worker.id)}
            className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border transition ${
              isCompared
                ? 'bg-white text-black border-white'
                : 'border-white/15 text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
            title="Add to side-by-side comparison"
          >
            <Scale className="w-3 h-3" />
            <span>{isCompared ? 'Comparing' : 'Compare'}</span>
          </button>
        </div>

        {/* Worker Header */}
        <div className="flex items-start gap-3.5">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/15 flex items-center justify-center font-black text-white text-base shadow-sm">
              {worker.name.split(' ').map(n => n[0]).join('')}
            </div>
            {worker.isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0A0A0A]" title="Online now" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="font-black text-white text-base tracking-tight truncate">{worker.name}</h4>
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" title="Verified Professional" />
            </div>

            {worker.cooperativeName && (
              <p className="text-[11px] text-emerald-400/90 font-medium truncate flex items-center gap-1 mt-0.5">
                <Building2 className="w-3 h-3 shrink-0" />
                <span>{worker.cooperativeName}</span>
              </p>
            )}

            <div className="flex items-center gap-2.5 text-xs text-zinc-400 mt-1">
              <div className="flex items-center gap-1 font-bold text-white">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{worker.rating}</span>
                <span className="font-mono text-[10px] text-zinc-500">({worker.totalReviews})</span>
              </div>
              <span className="text-zinc-600">•</span>
              <span className="font-mono text-[11px]">{worker.experienceYears}y exp</span>
              <span className="text-zinc-600">•</span>
              <span className="font-mono text-[11px]">{worker.totalJobsCompleted} jobs</span>
            </div>
          </div>
        </div>

        {/* Stats Row: Distance, Response Time, Apartment Exp */}
        <div className="grid grid-cols-3 gap-2 py-3 my-3.5 border-y border-white/10 text-center text-xs">
          <div className="bg-white/5 rounded-xl p-2 border border-white/5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block">Distance</span>
            <span className="font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <MapPin className="w-3 h-3 text-zinc-400" />
              {worker.distanceKm !== undefined ? `${worker.distanceKm} km` : '1.8 km'}
            </span>
          </div>

          <div className="bg-white/5 rounded-xl p-2 border border-white/5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block">ETA</span>
            <span className="font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <Clock className="w-3 h-3 text-zinc-400" />
              ~{worker.responseTimeMinutes || 15}m
            </span>
          </div>

          <div className="bg-white/5 rounded-xl p-2 border border-white/5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block">Apt Jobs</span>
            <span className="font-mono font-bold text-purple-400 flex items-center justify-center gap-0.5 mt-0.5">
              <Award className="w-3 h-3 text-purple-400" />
              {worker.apartmentJobsCount}+
            </span>
          </div>
        </div>

        {/* Skills Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {worker.skills.slice(0, 3).map((skill, i) => (
            <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-zinc-300 border border-white/10">
              {skill}
            </span>
          ))}
          {worker.skills.length > 3 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-zinc-500 border border-white/10">
              +{worker.skills.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer: Transparent Rate & Book Action */}
      <div className="flex items-center justify-between pt-3 border-t border-white/10">
        <div>
          <span className="text-[9px] uppercase font-black tracking-[0.2em] text-zinc-500 block">Coop Rate</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-white tracking-tighter">₹{worker.baseRate}</span>
            <span className="text-[10px] text-zinc-500 font-mono">base</span>
          </div>
        </div>

        <button
          onClick={() => onBook(worker)}
          className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-[11px] font-black uppercase tracking-[0.15em] transition shadow-md flex items-center gap-1.5"
          id={`book-worker-${worker.id}`}
        >
          <span>Book Now</span>
        </button>
      </div>

    </div>
  );
};
