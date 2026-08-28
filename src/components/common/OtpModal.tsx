import React, { useState } from 'react';
import { X, KeyRound, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';
import { useBooking } from '../../context/BookingContext.js';
import { useAuth } from '../../context/AuthContext.js';
import { api } from '../../services/api.js';

export const OtpModal: React.FC = () => {
  const { activeModal, setActiveModal, modalBooking, setModalBooking } = useBooking();
  const { user } = useAuth();
  const [otpInput, setOtpInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!modalBooking || (activeModal !== 'otp_arrival' && activeModal !== 'otp_completion')) {
    return null;
  }

  const isArrival = activeModal === 'otp_arrival';
  const targetOtp = isArrival ? modalBooking.arrivalOtp : modalBooking.completionOtp;
  const isCustomer = user?.role === 'customer';

  const handleCopy = () => {
    navigator.clipboard.writeText(targetOtp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = async (codeToVerify: string) => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      if (isArrival) {
        const res = await api.verifyArrivalOtp(modalBooking.id, codeToVerify);
        setModalBooking(res.booking);
        setActiveModal(null);
      } else {
        const res = await api.verifyCompletionOtp(modalBooking.id, codeToVerify);
        setModalBooking(res.booking);
        setActiveModal('invoice'); // Automatically display invoice upon completion!
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'OTP verification failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] w-full max-w-md rounded-3xl shadow-2xl border border-white/15 text-white overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-white flex items-center justify-center border border-white/10">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-sm text-white uppercase tracking-wider">
                {isArrival ? 'Doorstep Arrival Verification' : 'Job Completion Verification'}
              </h3>
              <p className="text-xs text-zinc-500 font-mono">Ref: {modalBooking.bookingReference}</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          
          {/* Customer view: Displays the OTP code for sharing with the worker */}
          <div className="p-5 rounded-2xl bg-[#050505] border border-white/15 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2">
              {isArrival ? 'Customer Arrival OTP' : 'Customer Completion OTP'}
            </p>
            <div className="flex items-center justify-center gap-3 my-3">
              <span className="font-mono text-3xl sm:text-4xl font-black tracking-[0.25em] text-white bg-white/5 px-6 py-2.5 rounded-xl border border-white/15 shadow-inner">
                {targetOtp}
              </span>
              <button
                onClick={handleCopy}
                className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition text-xs font-semibold flex items-center gap-1"
                title="Copy code"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-zinc-400 mt-2 font-light">
              {isArrival
                ? 'Share this code with the cooperative professional only when they arrive at your door.'
                : 'Share this code with the worker once you have inspected the completed service.'}
            </p>
          </div>

          {/* Quick Verify button for test simulation */}
          <div className="space-y-3">
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400">
              Worker Input Field (Enter code to verify):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={4}
                value={otpInput}
                onChange={e => setOtpInput(e.target.value)}
                placeholder="4-digit OTP"
                className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white font-mono text-center text-lg tracking-widest"
              />
              <button
                onClick={() => handleVerify(otpInput)}
                disabled={otpInput.length !== 4 || isSubmitting}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] disabled:opacity-40 transition shadow-sm"
              >
                {isSubmitting ? '...' : 'Verify'}
              </button>
            </div>

            {errorMsg && (
              <div className="flex items-center gap-1.5 text-xs text-red-400 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Instant Demo Auto-Fill & Submit */}
            <div className="pt-1">
              <button
                onClick={() => {
                  setOtpInput(targetOtp);
                  handleVerify(targetOtp);
                }}
                className="w-full py-2.5 px-4 rounded-full border border-white/20 text-zinc-300 text-[11px] font-black uppercase tracking-wider hover:bg-white/10 transition"
              >
                ⚡ 1-Click Auto-Verify with ({targetOtp})
              </button>
            </div>
          </div>

          {/* Safety & Trust guarantee */}
          <div className="text-[11px] text-zinc-400 bg-white/5 p-3.5 rounded-2xl border border-white/10 flex items-start gap-2.5">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">CoServe Dual-Security Verification:</strong> Ensures workers are never marked as arrived or completed without mutual customer consent.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
