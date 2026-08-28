import React, { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, Scale, ArrowRight, ShieldCheck } from 'lucide-react';
import { api } from '../services/api.js';
import { Worker, ProviderType } from '../types/index.js';
import { WorkerCard } from '../components/common/WorkerCard.js';
import { useBooking } from '../context/BookingContext.js';

interface WorkersViewProps {
  onSelectWorker: (worker: Worker) => void;
  onNavigate: (view: string) => void;
}

export const WorkersView: React.FC<WorkersViewProps> = ({ onSelectWorker, onNavigate }) => {
  const { compareWorkerIds } = useBooking();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [providerTypes, setProviderTypes] = useState<ProviderType[]>([]);
  const [selectedProviderType, setSelectedProviderType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxBudget, setMaxBudget] = useState<number>(600);
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'distance' | 'experience'>('rating');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getWorkers(),
      api.getProviderTypes()
    ]).then(([wrks, types]) => {
      setWorkers(wrks);
      setProviderTypes(types);
    }).finally(() => setIsLoading(false));
  }, []);

  const filteredWorkers = workers
    .filter(w => {
      if (selectedProviderType !== 'all' && w.providerType !== selectedProviderType) return false;
      if (w.baseRate > maxBudget) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          w.name.toLowerCase().includes(q) ||
          w.categoryName.toLowerCase().includes(q) ||
          w.skills.some(s => s.toLowerCase().includes(q))
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.baseRate - b.baseRate;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'distance') return (a.distanceKm || 0) - (b.distanceKm || 0);
      return 0;
    });

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tighter uppercase">Verified Professionals</h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-light">
          Cooperative workers earn guaranteed fair wages and carry full accident insurance
        </p>
      </div>

      {/* Filter Panel */}
      <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl space-y-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by worker name, category (plumbing, electrical), or skill..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white text-xs sm:text-sm"
          />
        </div>

        {/* Provider Type Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedProviderType('all')}
            className={`px-4 py-2 rounded-full font-black uppercase text-[11px] tracking-wider whitespace-nowrap transition ${
              selectedProviderType === 'all'
                ? 'bg-white text-black shadow-md'
                : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            All Workers ({workers.length})
          </button>

          {providerTypes.map(pt => (
            <button
              key={pt.code}
              onClick={() => setSelectedProviderType(pt.code)}
              className={`px-4 py-2 rounded-full font-black uppercase text-[11px] tracking-wider whitespace-nowrap transition ${
                selectedProviderType === pt.code
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {pt.name}
            </button>
          ))}
        </div>

        {/* Sliders and Sorting */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
          
          {/* Budget Filter Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-black uppercase tracking-wider text-[11px] text-zinc-400">Max Base Rate:</span>
              <span className="font-mono font-black text-white text-sm">₹{maxBudget}</span>
            </div>
            <input
              type="range"
              min="199"
              max="800"
              step="50"
              value={maxBudget}
              onChange={e => setMaxBudget(Number(e.target.value))}
              className="w-full accent-white"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500">
              <span>₹199</span>
              <span>₹500</span>
              <span>₹800+</span>
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="font-black uppercase tracking-wider text-[11px] text-zinc-400 whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="px-4 py-2 rounded-full border border-white/15 text-xs font-black text-white focus:outline-hidden focus:border-white bg-[#050505]"
            >
              <option value="rating">Top Rated (★ 4.8+)</option>
              <option value="price">Lowest Price (Affordable)</option>
              <option value="experience">Most Experienced (Years)</option>
              <option value="distance">Nearest Distance (km)</option>
            </select>
          </div>

        </div>

      </div>

      {/* Workers Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-sm text-zinc-500 font-mono">Finding nearby cooperative workers...</div>
      ) : filteredWorkers.length === 0 ? (
        <div className="py-12 text-center text-sm text-zinc-500 bg-[#0A0A0A] rounded-3xl border border-white/10 p-8">
          No workers match your budget or filter. Try increasing the budget limit.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredWorkers.map(worker => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onBook={onSelectWorker}
            />
          ))}
        </div>
      )}

      {/* Floating Compare Action Bar if 1+ workers selected */}
      {compareWorkerIds.length > 0 && (
        <div className="fixed bottom-16 lg:bottom-6 left-4 right-4 max-w-lg mx-auto z-40 bg-[#0A0A0A] text-white rounded-full p-3 px-5 shadow-2xl flex items-center justify-between border border-white/20 animate-in slide-in-from-bottom-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-black text-xs font-mono">
              {compareWorkerIds.length}
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">Compare Queue</p>
              <p className="text-[10px] text-zinc-400">Side-by-side wage & skills comparison</p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('compare')}
            className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-md transition flex items-center gap-1.5"
          >
            <span>Compare</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
};
