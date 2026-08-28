import React, { useState, useEffect } from 'react';
import { Search, Filter, ShieldAlert, Building, Droplets, Zap, Wind, Hammer, Sparkle, Wrench } from 'lucide-react';
import { api } from '../services/api.js';
import { ServiceCategory, ServiceItem } from '../types/index.js';
import { ServiceCard } from '../components/common/ServiceCard.js';

interface ServicesViewProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ onSelectService }) => {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyEmergency, setOnlyEmergency] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getCategories(),
      api.getServices()
    ]).then(([cats, srvs]) => {
      setCategories(cats);
      setServices(srvs);
    }).finally(() => setIsLoading(false));
  }, []);

  const filteredServices = services.filter(service => {
    if (selectedCategory !== 'all' && service.categoryId !== selectedCategory) return false;
    if (onlyEmergency && !service.isEmergencySupported) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return service.name.toLowerCase().includes(q) || service.description.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tighter uppercase">Service Directory</h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-light">
          Standardized pricing regulated by Tamil Nadu Labour & Artisan Cooperatives
        </p>
      </div>

      {/* Filters & Search */}
      <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl space-y-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search service (e.g. switchboard, tap leakage, deep cleaning...)"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white text-xs sm:text-sm"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-black uppercase text-[11px] tracking-wider whitespace-nowrap transition ${
              selectedCategory === 'all'
                ? 'bg-white text-black shadow-md'
                : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            All Services
          </button>

          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-black uppercase text-[11px] tracking-wider whitespace-nowrap transition flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Emergency filter toggle */}
        <div className="flex items-center gap-4 pt-1 text-xs">
          <label className="flex items-center gap-2 cursor-pointer font-medium text-zinc-300">
            <input
              type="checkbox"
              checked={onlyEmergency}
              onChange={e => setOnlyEmergency(e.target.checked)}
              className="rounded accent-red-500 w-4 h-4"
            />
            <span className="flex items-center gap-1.5 text-red-400 font-black uppercase tracking-wider text-[11px]">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Show 24/7 Emergency Services Only</span>
            </span>
          </label>
        </div>

      </div>

      {/* Service Cards Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-sm text-zinc-500 font-mono">Loading cooperative catalog...</div>
      ) : filteredServices.length === 0 ? (
        <div className="py-12 text-center text-sm text-zinc-500 bg-[#0A0A0A] rounded-3xl border border-white/10 p-8">
          No services match your filters. Try clearing search or selecting a different category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredServices.map(service => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={onSelectService}
            />
          ))}
        </div>
      )}

    </div>
  );
};
