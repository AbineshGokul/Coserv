import React, { useState } from 'react';
import {
  AlertTriangle, Droplets, Zap, Wind, Flame, Lock, MapPin,
  Clock, ShieldCheck, CheckCircle2, ArrowRight, PhoneCall, KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { api } from '../services/api.js';
import { Booking, Worker } from '../types/index.js';

interface EmergencyViewProps {
  onDispatchSuccess: (bookingId: string) => void;
  onNavigate: (view: string) => void;
}

export const EmergencyView: React.FC<EmergencyViewProps> = ({ onDispatchSuccess, onNavigate }) => {
  const { user, activeLocation } = useAuth();
  const { setModalBooking, setActiveModal } = useBooking();

  const [selectedType, setSelectedType] = useState('Water Leakage');
  const [address, setAddress] = useState(`Flat 402, Block B, Green Valley Apartments, ${activeLocation.name}, ${activeLocation.city}`);
  const [description, setDescription] = useState('');
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchedBooking, setDispatchedBooking] = useState<Booking | null>(null);
  const [assignedWorker, setAssignedWorker] = useState<Worker | null>(null);

  const emergencyTypes = [
    {
      id: 'water',
      title: 'Water Leakage',
      desc: 'Burst pipe, continuous overflow, drain blockage',
      icon: Droplets,
      color: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    {
      id: 'electrical',
      title: 'Electrical Failure',
      desc: 'Main MCB tripping, sparks, burnt switchboard, blackout',
      icon: Zap,
      color: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      id: 'ac',
      title: 'AC Breakdown',
      desc: 'Sudden cooling failure, water dripping inside bedroom',
      icon: Wind,
      color: 'bg-cyan-50 text-cyan-700 border-cyan-200'
    },
    {
      id: 'gas',
      title: 'Gas / Appliance Hazard',
      desc: 'Gas smell, geyser electrical trip, chimney spark',
      icon: Flame,
      color: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    {
      id: 'lock',
      title: 'Lock / Door Emergency',
      desc: 'Locked out of apartment, broken cylinder, jammed lock',
      icon: Lock,
      color: 'bg-red-50 text-red-700 border-red-200'
    }
  ];

  const handleDispatch = async () => {
    setIsDispatching(true);
    try {
      const res = await api.dispatchEmergency({
        emergencyType: selectedType,
        latitude: activeLocation.latitude,
        longitude: activeLocation.longitude,
        address,
        description: description || `Urgent ${selectedType} breakdown at ${address}`
      });

      setDispatchedBooking(res.booking);
      setAssignedWorker(res.assignedWorker);
      setModalBooking(res.booking);
    } catch (err: any) {
      console.error('Emergency dispatch error:', err);
    } finally {
      setIsDispatching(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-[#150808] border border-red-500/30 text-white p-6 sm:p-8 rounded-3xl shadow-2xl flex items-center gap-5">
        <div className="w-12 h-12 rounded-2xl bg-red-600/30 border border-red-500/40 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-black tracking-[0.2em] text-red-400 bg-red-500/20 border border-red-500/30 px-3 py-0.5 rounded-full inline-block mb-1.5">
            24/7 Hyperlocal Dispatch
          </span>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-none text-white">Emergency Service Dispatch</h2>
          <p className="text-xs text-zinc-400 mt-1 font-light">
            Emergency algorithm bypasses standard queues and routes nearest verified worker in ~12 mins.
          </p>
        </div>
      </div>

      {dispatchedBooking && assignedWorker ? (
        /* Dispatched Live Status Card */
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 text-white">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-red-400 bg-red-500/20 border border-red-500/30 px-3 py-1 rounded-full">
                Worker Dispatched
              </span>
              <h3 className="font-black text-xl text-white tracking-tight mt-2">
                Help is on the way!
              </h3>
              <p className="text-xs text-zinc-500 font-mono">Ref: {dispatchedBooking.bookingReference}</p>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500 block">Expected Arrival</span>
              <span className="text-3xl font-black text-white font-mono tracking-tighter">~{dispatchedBooking.etaMinutes} mins</span>
            </div>
          </div>

          {/* Assigned Worker Profile */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-black text-white text-base">
                {assignedWorker.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-black text-sm text-white tracking-tight">{assignedWorker.name}</h4>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-xs text-emerald-400 font-medium">{assignedWorker.cooperativeName}</p>
                <p className="text-[11px] text-zinc-400 font-mono">{assignedWorker.experienceYears} yrs experience • Rating {assignedWorker.rating} ★</p>
              </div>
            </div>

            <a
              href={`tel:${assignedWorker.phone}`}
              className="p-3 rounded-full bg-white hover:bg-zinc-200 text-black font-bold shadow-lg transition"
              title="Call Worker Directly"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
          </div>

          {/* Secure Arrival OTP (Doorstep Verification) */}
          <div className="p-5 rounded-2xl bg-[#050505] border border-white/15 text-center space-y-1.5">
            <span className="text-[10px] uppercase font-black text-zinc-400 tracking-[0.2em]">
              Doorstep Arrival Security OTP
            </span>
            <div className="font-mono text-4xl font-black text-white tracking-[0.25em] my-1">
              {dispatchedBooking.arrivalOtp}
            </div>
            <p className="text-xs text-zinc-400 font-light">
              Only provide this OTP to {assignedWorker.name} when they reach your doorstep.
            </p>
          </div>

          {/* Transparent Emergency Pricing Note */}
          <div className="text-xs space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/10 text-zinc-400 font-mono">
            <div className="flex justify-between">
              <span>Base Diagnostic & Labor Charge:</span>
              <span className="text-white font-bold">₹{dispatchedBooking.basePrice}</span>
            </div>
            <div className="flex justify-between text-red-400">
              <span>Emergency 24/7 Priority Dispatch:</span>
              <span>+₹{dispatchedBooking.emergencyCharge}</span>
            </div>
            <div className="flex justify-between font-black text-white pt-1.5 border-t border-white/10 text-sm">
              <span className="uppercase text-xs tracking-wider">Total Guaranteed Fee:</span>
              <span>₹{dispatchedBooking.totalAmount}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('tracking')}
              className="flex-1 py-3 px-4 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              <span>Track Live On Map</span>
            </button>
            <button
              onClick={() => setActiveModal('otp_arrival')}
              className="py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-[0.15em] border border-white/15 transition flex items-center gap-1.5"
            >
              <KeyRound className="w-4 h-4" />
              <span>Verify Arrival</span>
            </button>
          </div>

        </div>
      ) : (
        /* Emergency Request Form */
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 text-white">
          
          {/* Step 1: Select Type */}
          <div className="space-y-2.5">
            <label className="block text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">
              1. What is the emergency?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {emergencyTypes.map(t => {
                const Icon = t.icon;
                const isSelected = selectedType === t.title;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedType(t.title)}
                    className={`p-4 rounded-2xl border text-left flex items-start gap-3.5 transition ${
                      isSelected
                        ? 'border-red-500 bg-red-950/40 ring-1 ring-red-500/50 text-white'
                        : 'border-white/10 hover:border-white/20 bg-white/5 text-zinc-300'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-white/5 text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-black text-xs text-white tracking-tight">{t.title}</h4>
                      <p className="text-[11px] text-zinc-400 leading-tight mt-0.5">{t.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Confirm Location */}
          <div className="space-y-2">
            <label className="block text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">
              2. Confirm Doorstep Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-red-500" />
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 text-xs sm:text-sm font-medium focus:outline-hidden focus:border-white"
                placeholder="Society, block, flat number or street address"
              />
            </div>
          </div>

          {/* Step 3: Specific details */}
          <div className="space-y-2">
            <label className="block text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">
              3. Urgent Notes for Worker (Optional)
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="e.g. Water is leaking through false ceiling in master bathroom, main valve won't shut off..."
              rows={2}
              className="w-full px-4 py-3 text-xs rounded-2xl bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white resize-none"
            />
          </div>

          {/* Dispatch Button */}
          <button
            onClick={handleDispatch}
            disabled={isDispatching}
            className="w-full py-4 rounded-full bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-[0.15em] shadow-xl shadow-red-950/70 transition disabled:opacity-40 flex items-center justify-center gap-2 active:scale-95"
            id="emergency-dispatch-btn"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{isDispatching ? 'Routing Nearest Cooperative Professional...' : `Dispatch Nearest ${selectedType} Pro (~12m)`}</span>
          </button>

          <p className="text-[11px] font-mono text-center text-zinc-500">
            Emergency surcharge of ₹99 applies for immediate 24/7 routing. 100% goes directly to the on-call worker.
          </p>

        </div>
      )}

    </div>
  );
};
