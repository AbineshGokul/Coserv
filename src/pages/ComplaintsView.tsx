import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, MessageSquare, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';

interface ComplaintsViewProps {
  onNavigate: (view: string) => void;
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { modalBooking } = useBooking();

  const [bookingRef, setBookingRef] = useState(modalBooking?.bookingReference || 'BK-8902');
  const [complaintType, setComplaintType] = useState('Workmanship Quality Issue');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('bookings')}
          className="p-2.5 rounded-full border border-white/15 hover:bg-white/10 text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Cooperative Arbiter</h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light mt-0.5">
            Fair dispute resolution backed by the Labour Cooperative Society guarantee
          </p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-8 sm:p-10 text-center space-y-5 shadow-2xl text-white animate-in zoom-in-95">
          <div className="w-14 h-14 rounded-full bg-white/10 text-white flex items-center justify-center mx-auto border border-white/15">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="font-black text-xl sm:text-2xl text-white uppercase tracking-tight">Complaint Registered</h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed font-light">
            Ticket <strong className="font-mono text-white font-black">#TK-4091</strong> has been assigned to the Ponmar Cooperative Arbiter. A certified senior technician will contact you within 2 business hours for free rework or full refund inspection.
          </p>
          <button
            onClick={() => onNavigate('bookings')}
            className="px-8 py-3.5 rounded-full bg-white text-black font-black text-xs uppercase tracking-wider hover:bg-zinc-200 transition shadow-lg"
          >
            Back to Bookings
          </button>
        </div>
      ) : (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 text-white">
          
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <p className="text-xs text-zinc-300 leading-relaxed font-light">
              <strong className="text-white font-bold">100% Cooperative Workmanship Guarantee:</strong> If the service was unsatisfactory, our cooperative union guarantees free corrective rework or compensation.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Booking Reference ID:</label>
              <input
                type="text"
                value={bookingRef}
                onChange={e => setBookingRef(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/5 border border-white/15 font-mono text-white focus:outline-hidden focus:border-white"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Issue Category:</label>
              <select
                value={complaintType}
                onChange={e => setComplaintType(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-[#050505] border border-white/15 text-white focus:outline-hidden focus:border-white font-medium"
              >
                <option value="Workmanship Quality Issue">Workmanship / Repair Quality Issue</option>
                <option value="Billing / Overcharging Dispute">Billing / Overcharging Dispute</option>
                <option value="Delay or No-Show">Delay or Unscheduled Departure</option>
                <option value="Professional Conduct">Worker Conduct & Behavior</option>
                <option value="Apartment Bylaw Violation">Apartment Bylaw / Noise Violation</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Detailed Description:</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                placeholder="Explain what happened. Mention specifics like leaking joints, sparking switches, etc."
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder-zinc-500 resize-none focus:outline-hidden focus:border-white font-light"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-[0.15em] shadow-lg transition"
            >
              Submit Ticket to Arbiter
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
