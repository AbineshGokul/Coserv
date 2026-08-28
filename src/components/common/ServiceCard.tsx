import React from 'react';
import { Clock, ShieldAlert, Building, ArrowRight, Wrench } from 'lucide-react';
import { ServiceItem } from '../../types/index.js';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  return (
    <div className="bg-[#0A0A0A] rounded-2xl border border-white/10 hover:border-white/25 p-5 shadow-lg transition flex flex-col justify-between group">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
            Verified Coop
          </span>

          <div className="flex items-center gap-1">
            {service.isEmergencySupported && (
              <span className="text-[9px] font-black text-red-400 bg-red-500/10 border border-red-500/25 px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider" title="Available for 24/7 emergency dispatch">
                <ShieldAlert className="w-3 h-3" />
                <span>24/7</span>
              </span>
            )}
          </div>
        </div>

        {/* Title & Description */}
        <h4 className="font-black text-white text-base tracking-tight group-hover:text-zinc-200 transition line-clamp-1">
          {service.name}
        </h4>
        <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed font-light">
          {service.description}
        </p>

        {/* Inclusions summary */}
        {service.inclusions && (
          <div className="mt-3 py-2 px-3 bg-white/5 rounded-xl border border-white/10 text-[11px] text-zinc-300">
            <span className="font-bold text-white uppercase text-[10px] tracking-wider">Includes: </span>
            <span className="text-zinc-400">{service.inclusions}</span>
          </div>
        )}

        {/* Duration */}
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-3 font-mono">
          <Clock className="w-3.5 h-3.5" />
          <span>Approx {service.estimatedDurationMins} mins</span>
        </div>
      </div>

      {/* Pricing options and Select */}
      <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
        <div>
          <span className="text-[9px] uppercase font-black tracking-[0.2em] text-zinc-500 block">From</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white tracking-tighter">₹{service.budgetPrice}</span>
            <span className="text-xs text-zinc-600 line-through font-mono">₹{Math.round(service.budgetPrice * 1.35)}</span>
          </div>
        </div>

        <button
          onClick={() => onSelect(service)}
          className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-[11px] font-black uppercase tracking-[0.15em] transition flex items-center gap-1.5"
          id={`select-service-${service.id}`}
        >
          <span>Choose</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
