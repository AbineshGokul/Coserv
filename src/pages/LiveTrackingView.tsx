import React, { useState, useEffect } from 'react';
import {
  MapPin, Clock, ShieldCheck, PhoneCall, KeyRound, CheckCircle2,
  Navigation, RefreshCw, AlertCircle, FileText, Star, Award
} from 'lucide-react';
import { useBooking } from '../context/BookingContext.js';
import { useAuth } from '../context/AuthContext.js';
import { api } from '../services/api.js';
import { Booking } from '../types/index.js';

interface LiveTrackingViewProps {
  onNavigate: (view: string) => void;
}

export const LiveTrackingView: React.FC<LiveTrackingViewProps> = ({ onNavigate }) => {
  const { modalBooking, setModalBooking, setActiveModal } = useBooking();
  const { user } = useAuth();

  const [booking, setBooking] = useState<Booking | null>(modalBooking);
  const [isSimulating, setIsSimulating] = useState(false);
  const [allBookings, setAllBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // If modalBooking is present, use it; otherwise fetch the latest active booking
    if (modalBooking) {
      setBooking(modalBooking);
    } else {
      api.getBookings({ customerId: user?.customerId || 'cust-1' }).then(bks => {
        setAllBookings(bks);
        if (bks.length > 0) {
          const active = bks.find(b => b.status !== 'completed' && b.status !== 'cancelled') || bks[0];
          setBooking(active);
          setModalBooking(active);
        }
      });
    }
  }, [modalBooking]);

  const handleSimulateMovement = async () => {
    if (!booking) return;
    setIsSimulating(true);
    try {
      const res = await api.simulateWorkerLocation(booking.id);
      setBooking(prev => prev ? {
        ...prev,
        workerLatitude: res.workerLatitude,
        workerLongitude: res.workerLongitude,
        etaMinutes: res.etaMinutes,
        status: res.status as any
      } : null);
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  const handleStatusAdvance = async (newStatus: string) => {
    if (!booking) return;
    try {
      const updated = await api.updateBookingStatus(booking.id, newStatus);
      setBooking(updated);
      setModalBooking(updated);
    } catch (err) {
      console.error('Status advance error:', err);
    }
  };

  if (!booking) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <Navigation className="w-12 h-12 text-slate-300 mx-auto" />
        <h3 className="font-bold text-lg text-slate-900">No Active Service to Track</h3>
        <p className="text-xs text-slate-500">
          You do not have any ongoing bookings in progress right now.
        </p>
        <button
          onClick={() => onNavigate('services')}
          className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition"
        >
          Browse & Book a Service
        </button>
      </div>
    );
  }

  const steps = [
    { key: 'worker_accepted', label: 'Accepted' },
    { key: 'worker_on_way', label: 'On The Way' },
    { key: 'arrived', label: 'Arrived at Door' },
    { key: 'in_progress', label: 'Work In Progress' },
    { key: 'completed', label: 'Completed' }
  ];

  const currentStepIdx = steps.findIndex(s => s.key === booking.status);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
            Live Dispatch Tracking
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase mt-1">
            Tracking: {booking.bookingReference}
          </h2>
        </div>

        <button
          onClick={handleSimulateMovement}
          disabled={isSimulating || booking.status === 'completed'}
          className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs font-black uppercase tracking-wider hover:bg-white/20 transition flex items-center gap-1.5 self-start sm:self-auto disabled:opacity-40"
          title="Simulate GPS movement towards customer home"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
          <span>Simulate Move</span>
        </button>
      </div>

      {/* Simulated Live Route Map View */}
      <div className="relative h-72 sm:h-96 rounded-3xl bg-[#050505] overflow-hidden border border-white/15 shadow-2xl flex flex-col justify-between p-5 sm:p-7 text-white">
        
        {/* Stylized simulated Map Grid */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

        {/* Top Info overlay */}
        <div className="relative z-10 flex justify-between items-start">
          <div className="bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
            <span className="text-[9px] text-zinc-400 uppercase font-black tracking-widest block">Estimated Arrival</span>
            <span className="text-xl font-black text-white font-mono tracking-tight">
              {booking.status === 'arrived' || booking.status === 'in_progress' || booking.status === 'completed'
                ? 'Arrived at Destination'
                : `~${booking.etaMinutes || 12} mins`}
            </span>
          </div>

          <div className="bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-right">
            <span className="text-[9px] text-zinc-400 uppercase font-black tracking-widest block">Destination</span>
            <span className="text-xs font-black text-white truncate max-w-[160px] block">
              {booking.serviceAddress.split(',')[0]}
            </span>
          </div>
        </div>

        {/* Animated Map Pins: Worker and Customer */}
        <div className="relative z-10 flex items-center justify-between px-8 sm:px-16 my-auto">
          
          {/* Worker Node */}
          <div className="text-center space-y-1">
            <div className="w-13 h-13 rounded-full bg-white border-2 border-white text-black flex items-center justify-center shadow-2xl relative mx-auto">
              <Navigation className="w-6 h-6 transform rotate-45 text-black" />
              {booking.status === 'worker_on_way' && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-white animate-ping" />
              )}
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-white block mt-1">{booking.workerName}</span>
            <span className="text-[10px] text-zinc-400 block font-mono">
              {booking.workerLatitude?.toFixed(4)}, {booking.workerLongitude?.toFixed(4)}
            </span>
          </div>

          {/* Dotted Connecting Route */}
          <div className="flex-1 mx-4 border-t-2 border-dashed border-white/40 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050505] px-2.5 py-0.5 rounded-full border border-white/10 text-[9px] text-zinc-300 font-mono font-black uppercase tracking-wider">
              {booking.status === 'arrived' ? 'At Doorstep' : '1.4 km route'}
            </div>
          </div>

          {/* Customer Destination Node */}
          <div className="text-center space-y-1">
            <div className="w-13 h-13 rounded-full bg-zinc-900 border-2 border-white/50 text-white flex items-center justify-center shadow-2xl mx-auto">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-white block mt-1">Your Home</span>
            <span className="text-[10px] text-zinc-400 block font-mono">Ponmar, Chennai</span>
          </div>

        </div>

        {/* Bottom map footer */}
        <div className="relative z-10 text-[11px] text-zinc-400 font-mono flex items-center justify-between">
          <span>CoServe Cooperative Geonav • Ponmar Sector</span>
          <span className="flex items-center gap-1.5 text-white font-bold">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            GPS Sync Active
          </span>
        </div>

      </div>

      {/* Progress Stepper (Section 31 timeline) */}
      <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-5 text-white">
        <h4 className="font-black text-xs uppercase tracking-[0.2em] text-zinc-400">Service Progress Pipeline</h4>
        
        <div className="grid grid-cols-5 gap-1 sm:gap-2 text-center text-xs">
          {steps.map((st, i) => {
            const isDone = currentStepIdx >= i;
            const isCurrent = currentStepIdx === i;
            return (
              <div key={st.key} className="space-y-2">
                <div className={`h-2 rounded-full transition ${
                  isDone ? 'bg-white' : 'bg-white/10'
                }`} />
                <span className={`block text-[10px] font-black uppercase tracking-wider truncate ${
                  isCurrent ? 'text-white' : isDone ? 'text-zinc-300' : 'text-zinc-600'
                }`}>
                  {st.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Quick simulation advance controls for demo tester */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-zinc-500 text-[11px] font-mono">Advance status for testing:</span>
          <div className="flex flex-wrap gap-1.5">
            {steps.map(st => (
              <button
                key={st.key}
                onClick={() => handleStatusAdvance(st.key)}
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition ${
                  booking.status === st.key
                    ? 'bg-white text-black border-white'
                    : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Worker Card with Call & Verification Actions */}
      <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-black text-white text-base">
            {booking.workerName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-black text-sm text-white tracking-tight">{booking.workerName}</h4>
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <p className="text-xs text-zinc-300 font-medium">{booking.cooperativeName}</p>
            <p className="text-[11px] text-zinc-400 font-mono">{booking.serviceName} • Tier: {booking.tier}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <a
            href={`tel:${booking.workerPhone}`}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-full border border-white/15 text-white hover:bg-white/10 text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5"
          >
            <PhoneCall className="w-4 h-4 text-white" />
            <span>Call</span>
          </a>

          {booking.status === 'worker_on_way' && (
            <button
              onClick={() => setActiveModal('otp_arrival')}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-1.5"
            >
              <KeyRound className="w-4 h-4" />
              <span>Arrival OTP ({booking.arrivalOtp})</span>
            </button>
          )}

          {(booking.status === 'arrived' || booking.status === 'in_progress') && (
            <button
              onClick={() => setActiveModal('otp_completion')}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-1.5"
            >
              <KeyRound className="w-4 h-4" />
              <span>Finish OTP ({booking.completionOtp})</span>
            </button>
          )}

          {booking.status === 'completed' && (
            <button
              onClick={() => setActiveModal('invoice')}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-1.5"
            >
              <FileText className="w-4 h-4" />
              <span>Invoice</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
