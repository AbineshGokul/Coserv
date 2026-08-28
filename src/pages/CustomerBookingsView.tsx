import React, { useState, useEffect } from 'react';
import {
  Calendar, Clock, ShieldCheck, MapPin, KeyRound, FileText,
  Star, AlertCircle, ArrowRight, CheckCircle2, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { api } from '../services/api.js';
import { Booking } from '../types/index.js';

interface CustomerBookingsViewProps {
  onNavigate: (view: string) => void;
}

export const CustomerBookingsView: React.FC<CustomerBookingsViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { setModalBooking, setActiveModal } = useBooking();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getBookings({ customerId: user?.customerId || 'cust-1' })
      .then(bks => setBookings(bks))
      .finally(() => setIsLoading(false));
  }, [user]);

  const filtered = bookings.filter(b => {
    if (filter === 'active') return b.status !== 'completed' && b.status !== 'cancelled';
    if (filter === 'completed') return b.status === 'completed';
    if (filter === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'worker_accepted':
      case 'confirmed':
        return { label: 'Worker Assigned', color: 'bg-white/10 text-white border-white/15' };
      case 'worker_on_way':
        return { label: 'On The Way', color: 'bg-amber-400/10 text-amber-400 border-amber-400/20 animate-pulse' };
      case 'arrived':
      case 'in_progress':
        return { label: 'In Progress', color: 'bg-white text-black border-white' };
      case 'completed':
        return { label: 'Completed', color: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' };
      default:
        return { label: status, color: 'bg-white/5 text-zinc-400 border-white/10' };
    }
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Your Service Bookings</h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1">
            Track active appointments, view transparent receipts, and rate completed cooperative jobs
          </p>
        </div>

        <button
          onClick={() => onNavigate('services')}
          className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-md transition self-start sm:self-auto"
        >
          Book New Service
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3 text-xs">
        {[
          { key: 'all', label: `All (${bookings.length})` },
          { key: 'active', label: 'Active / In-Transit' },
          { key: 'completed', label: 'Completed' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
              filter === tab.key
                ? 'bg-white text-black shadow-lg'
                : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {isLoading ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500">Loading your bookings...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-12 text-center space-y-4 text-white shadow-2xl">
          <Calendar className="w-12 h-12 text-zinc-600 mx-auto" />
          <h3 className="font-black text-lg text-white uppercase tracking-tight">No Bookings in this Category</h3>
          <p className="text-xs text-zinc-400 font-light max-w-sm mx-auto">
            Book affordable, verified cooperative professionals near your home with guaranteed fair wages.
          </p>
          <button
            onClick={() => onNavigate('services')}
            className="px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider shadow-lg transition"
          >
            Browse Services
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => {
            const badge = getStatusBadge(b.status);
            const isCompleted = b.status === 'completed';

            return (
              <div
                key={b.id}
                className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 shadow-2xl hover:border-white/20 transition space-y-5 text-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-xs font-mono font-bold text-zinc-400">
                        {b.bookingReference}
                      </span>
                    </div>
                    <h3 className="font-black text-lg text-white uppercase tracking-tight mt-2">
                      {b.serviceName}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Grand Total</span>
                    <span className="text-2xl font-black font-mono text-white">₹{b.totalAmount}</span>
                  </div>
                </div>

                {/* Worker & Schedule Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500 block mb-1">Assigned Worker</span>
                    <span className="font-black text-white text-sm">{b.workerName}</span>
                    <span className="block text-[11px] text-zinc-400 font-light mt-0.5">{b.cooperativeName}</span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500 block mb-1">Scheduled Time</span>
                    <span className="font-black font-mono text-white">{b.scheduledDate}</span>
                    <span className="block text-[11px] font-mono text-zinc-400 mt-0.5">{b.scheduledTime}</span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500 block mb-1">Service Address</span>
                    <span className="font-light text-zinc-300 line-clamp-2">{b.serviceAddress}</span>
                  </div>
                </div>

                {/* OTP Pill (if ongoing) */}
                {!isCompleted && (
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-white" />
                      <span className="text-zinc-300">
                        Customer Arrival OTP: <strong className="font-mono text-sm bg-white/10 text-white px-2.5 py-1 rounded-full border border-white/20 ml-1.5">{b.arrivalOtp}</strong>
                      </span>
                    </div>
                    <span className="text-[11px] text-zinc-400 font-light">
                      Share with {b.workerName} upon doorstep arrival
                    </span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setModalBooking(b);
                        onNavigate('tracking');
                      }}
                      className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider transition flex items-center gap-1.5 shadow-md"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Track Live</span>
                    </button>

                    {!isCompleted && (
                      <button
                        onClick={() => {
                          setModalBooking(b);
                          setActiveModal('otp_arrival');
                        }}
                        className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-black uppercase tracking-wider transition"
                      >
                        Verify OTP
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isCompleted && (
                      <>
                        <button
                          onClick={() => {
                            setModalBooking(b);
                            setActiveModal('invoice');
                          }}
                          className="px-4 py-2 rounded-full border border-white/15 text-zinc-300 hover:text-white hover:bg-white/5 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Receipt</span>
                        </button>

                        <button
                          onClick={() => {
                            setModalBooking(b);
                            setActiveModal('review');
                          }}
                          className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition shadow-md"
                        >
                          <Star className="w-3.5 h-3.5 fill-black text-black" />
                          <span>Rate</span>
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => {
                        setModalBooking(b);
                        onNavigate('complaints');
                      }}
                      className="text-xs text-zinc-400 hover:text-white font-black uppercase tracking-wider transition ml-2"
                    >
                      Dispute / Arbiter
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
