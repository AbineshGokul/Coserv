import React, { useState } from 'react';
import { X, Star, CheckCircle, MessageSquare } from 'lucide-react';
import { useBooking } from '../../context/BookingContext.js';
import { useAuth } from '../../context/AuthContext.js';
import { api } from '../../services/api.js';

export const ReviewModal: React.FC = () => {
  const { activeModal, setActiveModal, modalBooking } = useBooking();
  const { user } = useAuth();

  const [overallRating, setOverallRating] = useState(5);
  const [professionalismRating, setProfessionalismRating] = useState(5);
  const [punctualityRating, setPunctualityRating] = useState(5);
  const [pricingRating, setPricingRating] = useState(5);
  const [behaviorRating, setBehaviorRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (activeModal !== 'review' || !modalBooking) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.submitReview({
        bookingId: modalBooking.id,
        customerId: user?.customerId || 'cust-1',
        customerName: user?.name || 'Abinesh Gokul',
        workerId: modalBooking.workerId,
        overallRating,
        professionalismRating,
        punctualityRating,
        pricingSatisfactionRating: pricingRating,
        behaviorRating,
        comment: comment || 'Very punctual, courteous cooperative worker. Affordable pricing.'
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setActiveModal(null);
      }, 1600);
    } catch (err) {
      console.error('Review submit failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number, setRating: (val: number) => void) => (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          type="button"
          key={star}
          onClick={() => setRating(star)}
          className="p-1 hover:scale-110 transition focus:outline-hidden"
        >
          <Star
            className={`w-5 h-5 ${
              star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
            }`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] w-full max-w-md rounded-3xl shadow-2xl border border-white/15 text-white overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-white" />
            <div>
              <h3 className="font-black text-base text-white tracking-tight uppercase">Rate Your Service</h3>
              <p className="text-xs text-zinc-400">Review {modalBooking.workerName}</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-black text-lg text-white tracking-tight">Thank You!</h4>
            <p className="text-xs text-zinc-400 font-light">
              Your feedback directly impacts {modalBooking.workerName}'s cooperative incentive & ranking.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Overall Rating */}
            <div className="text-center py-4 bg-[#050505] rounded-2xl border border-white/10">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-1">
                Overall Experience
              </label>
              <div className="flex justify-center my-2">
                {renderStars(overallRating, setOverallRating)}
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-white">
                {overallRating === 5 ? 'Exceptional' : overallRating === 4 ? 'Good' : overallRating === 3 ? 'Satisfactory' : 'Needs Improvement'}
              </span>
            </div>

            {/* Criteria ratings (Section 15 multi-criteria) */}
            <div className="space-y-3 text-xs border border-white/10 p-4 rounded-2xl bg-white/5">
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-300">Punctuality</span>
                {renderStars(punctualityRating, setPunctualityRating)}
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-300">Professional Skill</span>
                {renderStars(professionalismRating, setProfessionalismRating)}
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-300">Transparent Pricing</span>
                {renderStars(pricingRating, setPricingRating)}
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-300">Polite Behavior</span>
                {renderStars(behaviorRating, setBehaviorRating)}
              </div>
            </div>

            {/* Text comments */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                Customer Comments (Optional):
              </label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Describe how the job went, speed of arrival, pricing transparency..."
                rows={3}
                className="w-full px-4 py-3 text-xs rounded-2xl bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition disabled:opacity-40"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Cooperative Review'}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
