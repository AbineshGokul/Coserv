import React, { useState, useEffect } from 'react';
import {
  Wallet, ShieldCheck, Flame, Bell, CheckCircle2, XCircle,
  MapPin, Clock, KeyRound, PhoneCall, ArrowUpRight, TrendingUp,
  Award, Power
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { api } from '../services/api.js';
import { Booking } from '../types/index.js';

export const WorkerDashboardView: React.FC = () => {
  const { user, activeLocation } = useAuth();
  const { setActiveModal, setModalBooking } = useBooking();

  const [isOnline, setIsOnline] = useState(true);
  const [assignedBookings, setAssignedBookings] = useState<Booking[]>([]);
  const [incomingRequest, setIncomingRequest] = useState<Booking | null>(null);
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    // Fetch bookings for this worker
    api.getBookings({ workerId: user?.workerId || 'worker-1' }).then(bks => {
      setAssignedBookings(bks);
      const pending = bks.find(b => b.status === 'confirmed' || b.status === 'worker_accepted');
      if (pending) setIncomingRequest(pending);
    });
  }, [user]);

  const handleAccept = async (bookingId: string) => {
    try {
      const updated = await api.updateBookingStatus(bookingId, 'worker_accepted');
      setAssignedBookings(prev => prev.map(b => b.id === bookingId ? updated : b));
      setIncomingRequest(null);
      setActionNotice('Booking Accepted! Navigate to customer location.');
      setTimeout(() => setActionNotice(''), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartTrip = async (bookingId: string) => {
    try {
      const updated = await api.updateBookingStatus(bookingId, 'worker_on_way');
      setAssignedBookings(prev => prev.map(b => b.id === bookingId ? updated : b));
      setActionNotice('Status updated: On the way! Customer has your live ETA.');
      setTimeout(() => setActionNotice(''), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner with Online Toggle */}
      <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black tracking-[0.2em] bg-white/10 text-white px-3 py-1 rounded-full border border-white/15">
              Cooperative Worker Portal
            </span>
            <span className="text-xs font-mono font-bold text-zinc-400">ID: WKR-7029</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mt-2">
            Vanakkam, {user?.name || 'Arumugam K'}
          </h2>
          <p className="text-xs text-zinc-400 font-light mt-0.5">
            Ponmar Labour Society • 8 Years Certified Plumber & Gas Specialist
          </p>
        </div>

        {/* Online / Offline Toggle */}
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
          <div className="text-right">
            <span className="text-[9px] uppercase font-black tracking-widest text-zinc-500 block">Duty Status</span>
            <span className={`text-xs font-black uppercase tracking-wider ${isOnline ? 'text-emerald-400' : 'text-zinc-500'}`}>
              {isOnline ? 'Active & Receiving Jobs' : 'Offline / On Break'}
            </span>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`w-12 h-7 rounded-full transition p-1 flex items-center ${
              isOnline ? 'bg-white justify-end' : 'bg-white/20 justify-start'
            }`}
          >
            <div className={`w-5 h-5 rounded-full shadow-md ${isOnline ? 'bg-black' : 'bg-white'}`} />
          </button>
        </div>
      </div>

      {actionNotice && (
        <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-white" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* High Demand Alert */}
      <div className="bg-amber-400/10 border border-amber-400/25 rounded-3xl p-5 flex items-start gap-4 text-white">
        <div className="w-10 h-10 rounded-2xl bg-amber-400 text-black flex items-center justify-center shrink-0 font-bold">
          <Flame className="w-5 h-5 animate-bounce" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-black text-xs text-amber-400 uppercase tracking-widest">
              High Demand Surge: Ponmar & Medavakkam
            </h4>
            <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-black px-2 py-0.5 rounded-full">
              +35% Bonus
            </span>
          </div>
          <p className="text-xs text-zinc-300 mt-1 leading-relaxed font-light">
            Plumbing and AC Jet service queries are surging due to apartment maintenance drives in Green Valley and Royal Palms. Stay online to receive priority requests.
          </p>
        </div>
      </div>

      {/* Earnings Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        
        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Today's Earnings</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-2 block tracking-tight">₹1,450</span>
          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 mt-1 font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>4 jobs completed</span>
          </span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Weekly Payout</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-2 block tracking-tight">₹8,920</span>
          <span className="text-[11px] font-mono text-zinc-400 block mt-1">85% of billing</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Welfare Pool</span>
          <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-2 block tracking-tight">₹4,200</span>
          <span className="text-[11px] font-mono text-zinc-400 block mt-1">Retirement & Health</span>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-white/10 shadow-2xl text-white">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">Insurance</span>
          <span className="text-xl sm:text-2xl font-black font-mono text-white mt-2 block tracking-tight">₹2,00,000</span>
          <span className="text-[11px] font-mono text-emerald-400 block mt-1 font-bold">Active Policy</span>
        </div>

      </div>

      {/* Incoming Job Dispatch Request (if present) */}
      {incomingRequest && (
        <div className="bg-[#0A0A0A] rounded-3xl border-2 border-white p-6 shadow-2xl space-y-5 text-white animate-in zoom-in-95">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
              <span className="text-xs font-black uppercase tracking-wider text-white">
                Incoming Cooperative Job Match
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-zinc-400">Ref: {incomingRequest.bookingReference}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-black text-xl text-white uppercase tracking-tight">{incomingRequest.serviceName}</h3>
              <p className="text-xs text-zinc-400 font-light mt-0.5">Customer: {incomingRequest.customerName}</p>
              <div className="flex items-center gap-1.5 text-xs text-zinc-300 mt-2 font-light">
                <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                <span className="font-medium text-white">{incomingRequest.serviceAddress}</span>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl border border-white/15 text-center shrink-0">
              <span className="text-[9px] uppercase font-black tracking-widest text-zinc-400 block">Worker Payout</span>
              <span className="text-2xl font-black font-mono text-white">₹{incomingRequest.workerPayout}</span>
              <span className="text-[10px] text-zinc-400 block font-light">Direct credit</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => handleAccept(incomingRequest.id)}
              className="flex-1 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Accept Job</span>
            </button>
            <button
              onClick={() => setIncomingRequest(null)}
              className="px-6 py-3.5 rounded-full border border-white/15 text-zinc-300 hover:text-white hover:bg-white/5 font-black uppercase text-xs tracking-wider transition"
            >
              Decline
            </button>
          </div>
        </div>
      )}

      {/* Active & Scheduled Assigned Jobs */}
      <div className="space-y-4">
        <h3 className="font-black text-xl text-white uppercase tracking-tight">Your Assigned Jobs ({assignedBookings.length})</h3>

        {assignedBookings.length === 0 ? (
          <div className="p-8 text-center bg-[#0A0A0A] rounded-3xl border border-white/10 text-zinc-400 text-xs font-light">
            No assigned jobs at the moment. Keep status online to receive alerts.
          </div>
        ) : (
          <div className="space-y-3">
            {assignedBookings.map(b => (
              <div key={b.id} className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-5 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black uppercase tracking-widest bg-white/10 text-white border border-white/15 px-2.5 py-0.5 rounded-full">
                      {b.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-500">{b.bookingReference}</span>
                  </div>
                  <h4 className="font-black text-base text-white uppercase tracking-tight mt-1.5">{b.serviceName}</h4>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    {b.serviceAddress} • Customer: {b.customerName} ({b.customerPhone})
                  </p>
                  
                  {/* OTP display for Worker */}
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono">
                    <span className="text-zinc-400">
                      Arrival OTP: <strong className="text-white font-black bg-white/10 px-2 py-0.5 rounded-full border border-white/15 ml-1">{b.arrivalOtp}</strong>
                    </span>
                    <span className="text-zinc-400">
                      Completion OTP: <strong className="text-white font-black bg-white/10 px-2 py-0.5 rounded-full border border-white/15 ml-1">{b.completionOtp}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {b.status === 'worker_accepted' && (
                    <button
                      onClick={() => handleStartTrip(b.id)}
                      className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-md transition"
                    >
                      Start Trip
                    </button>
                  )}

                  {b.status === 'worker_on_way' && (
                    <button
                      onClick={() => {
                        setModalBooking(b);
                        setActiveModal('otp_arrival');
                      }}
                      className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-md transition"
                    >
                      Arrival OTP
                    </button>
                  )}

                  {(b.status === 'arrived' || b.status === 'in_progress') && (
                    <button
                      onClick={() => {
                        setModalBooking(b);
                        setActiveModal('otp_completion');
                      }}
                      className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-md transition"
                    >
                      Completion OTP
                    </button>
                  )}

                  <div className="text-right pl-3 border-l border-white/10">
                    <span className="text-[9px] text-zinc-500 block uppercase font-black tracking-widest">Payout</span>
                    <span className="text-lg font-black font-mono text-white">₹{b.workerPayout}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
