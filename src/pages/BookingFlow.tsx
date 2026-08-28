import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, MapPin, Calendar, Clock, Building, Award, CheckCircle2,
  ArrowRight, ArrowLeft, Star, Wrench, HelpCircle, Check
} from 'lucide-react';
import { useBooking } from '../context/BookingContext.js';
import { useAuth } from '../context/AuthContext.js';
import { api } from '../services/api.js';
import { ServiceItem, Worker, ProviderType, ProviderTypeCode, ServiceTier } from '../types/index.js';

interface BookingFlowProps {
  onBookingSuccess: (bookingId: string) => void;
  onCancel: () => void;
}

export const BookingFlow: React.FC<BookingFlowProps> = ({ onBookingSuccess, onCancel }) => {
  const { bookingDraft, setBookingDraft, setActiveModal, setModalBooking } = useBooking();
  const { user, activeLocation } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [allServices, setAllServices] = useState<ServiceItem[]>([]);
  const [recommendedWorkers, setRecommendedWorkers] = useState<Worker[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(bookingDraft.worker);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(bookingDraft.service);
  const [providerType, setProviderType] = useState<ProviderTypeCode>(bookingDraft.providerType || 'cooperative');
  const [tier, setTier] = useState<ServiceTier>(bookingDraft.tier || 'budget');
  const [isApartment, setIsApartment] = useState(bookingDraft.isApartment);
  const [apartmentName, setApartmentName] = useState(bookingDraft.apartmentName || 'Green Valley Apartments');
  const [blockNo, setBlockNo] = useState(bookingDraft.apartmentBlock || 'Block B');
  const [flatNo, setFlatNo] = useState(bookingDraft.flatNumber || '402');
  const [problemDesc, setProblemDesc] = useState(bookingDraft.problemDescription || '');
  const [scheduledDate, setScheduledDate] = useState(bookingDraft.scheduledDate || new Date().toISOString().split('T')[0]);
  const [scheduledTime, setScheduledTime] = useState(bookingDraft.scheduledTime || '11:00 AM');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api.getServices().then(srvs => {
      setAllServices(srvs);
      if (!selectedService && srvs.length > 0) {
        setSelectedService(srvs[0]);
      }
    });
  }, []);

  // When service or providerType changes, fetch recommended workers via Smart Matching
  useEffect(() => {
    if (selectedService) {
      api.recommendWorkers({
        serviceCategoryId: selectedService.categoryId,
        providerType,
        customerLat: activeLocation.latitude,
        customerLng: activeLocation.longitude,
        isApartment
      }).then(res => {
        setRecommendedWorkers(res.recommendedWorkers);
        if (!selectedWorker && res.recommendedWorkers.length > 0) {
          setSelectedWorker(res.recommendedWorkers[0]);
        }
      }).catch(console.error);
    }
  }, [selectedService, providerType, isApartment]);

  // Pricing calculation
  const getBaseRate = () => {
    if (selectedWorker) return selectedWorker.baseRate;
    if (selectedService) {
      if (tier === 'budget') return selectedService.budgetPrice;
      if (tier === 'standard') return selectedService.standardPrice;
      return selectedService.premiumPrice;
    }
    return 249;
  };

  const basePrice = getBaseRate();
  const travelFee = 30;
  const totalPayable = basePrice + travelFee;
  const workerPayout = Math.round(basePrice * 0.85 + travelFee);
  const coopWelfare = Math.round(basePrice * 0.08);
  const platformFee = totalPayable - workerPayout - coopWelfare;

  const handleSubmitBooking = async () => {
    if (!selectedService || !selectedWorker) return;

    setIsSubmitting(true);
    try {
      const payload = {
        customerId: user?.customerId || 'cust-1',
        workerId: selectedWorker.id,
        serviceId: selectedService.id,
        providerType,
        tier,
        isApartment,
        apartmentDetails: isApartment ? `${apartmentName}, ${blockNo}, Flat ${flatNo}` : undefined,
        serviceAddress: isApartment
          ? `Flat ${flatNo}, ${blockNo}, ${apartmentName}, ${activeLocation.name}, ${activeLocation.city} - 600127`
          : `Plot 14, Main Road, ${activeLocation.name}, ${activeLocation.city} - 600127`,
        scheduledDate,
        scheduledTime,
        problemDescription: problemDesc || selectedService.name
      };

      const res = await api.createBooking(payload);
      setModalBooking(res.booking);
      setActiveModal('payment'); // Trigger payment checkout modal
      onBookingSuccess(res.booking.id);
    } catch (err: any) {
      console.error('Booking failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      
      {/* Step Indicator */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
            Step {step} of 3
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase mt-0.5">
            {step === 1 && 'Select Service & Tier'}
            {step === 2 && 'Address & Cooperative Worker'}
            {step === 3 && 'Transparent Bill & Confirmation'}
          </h2>
        </div>

        <button
          onClick={onCancel}
          className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-white transition px-3 py-1.5 rounded-full hover:bg-white/5"
        >
          Cancel
        </button>
      </div>

      {/* STEP 1: Select Service & Tier */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Service Selection */}
          <div className="space-y-2.5">
            <label className="block text-[11px] font-black uppercase tracking-[0.15em] text-zinc-400">Choose Service:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto p-1">
              {allServices.map(s => {
                const isSelected = selectedService?.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedService(s)}
                    className={`p-4 rounded-2xl border text-left flex justify-between items-start transition ${
                      isSelected
                        ? 'border-white bg-white/15 ring-1 ring-white/30 text-white shadow-lg'
                        : 'border-white/10 hover:border-white/20 bg-white/5 text-zinc-300'
                    }`}
                  >
                    <div>
                      <h4 className="font-black text-xs text-white tracking-tight uppercase">{s.name}</h4>
                      <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{s.description}</p>
                      <span className="text-xs font-mono font-black text-white block mt-2">
                        Starts ₹{s.budgetPrice}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Provider Option (Section 3) */}
          <div className="space-y-2.5">
            <label className="block text-[11px] font-black uppercase tracking-[0.15em] text-zinc-400">Select Provider Type:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { code: 'cooperative', label: 'Cooperative Pro', sub: 'Fair wage certified', badge: '100% Verified' },
                { code: 'apartment_specialist', label: 'Apartment Pro', sub: 'High-rise experienced', badge: 'PRV & Valves' },
                { code: 'independent', label: 'Independent Pro', sub: 'Experienced local', badge: 'Standard' },
                { code: 'premium', label: 'Premium Master', sub: 'Senior technician', badge: 'Master Tech' }
              ].map(p => {
                const isSelected = providerType === p.code;
                return (
                  <button
                    key={p.code}
                    onClick={() => setProviderType(p.code as ProviderTypeCode)}
                    className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition ${
                      isSelected
                        ? 'border-white bg-white/15 ring-1 ring-white/30 text-white'
                        : 'border-white/10 hover:border-white/20 bg-white/5 text-zinc-400'
                    }`}
                  >
                    <span className="text-[9px] font-black uppercase tracking-widest text-zinc-300 bg-white/10 px-2 py-0.5 rounded-full w-fit">
                      {p.badge}
                    </span>
                    <h5 className="font-black text-xs text-white mt-2 tracking-tight">{p.label}</h5>
                    <p className="text-[10px] text-zinc-400 mt-0.5">{p.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tier Option (Section 4: Affordability-First Design) */}
          <div className="space-y-2.5">
            <label className="block text-[11px] font-black uppercase tracking-[0.15em] text-zinc-400">Choose Package Tier:</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'budget',
                  name: 'Budget Option',
                  price: selectedService?.budgetPrice || 249,
                  details: 'Essential fix, standard tools, cooperative worker'
                },
                {
                  id: 'standard',
                  name: 'Standard Option',
                  price: selectedService?.standardPrice || 399,
                  details: 'Experienced worker, quality parts, 30-day warranty'
                },
                {
                  id: 'premium',
                  name: 'Premium Option',
                  price: selectedService?.premiumPrice || 599,
                  details: 'Senior specialist, branded spares, extended warranty'
                }
              ].map(t => {
                const isSelected = tier === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.id as ServiceTier)}
                    className={`p-4 rounded-2xl border text-left transition ${
                      isSelected
                        ? 'border-white bg-white/15 ring-1 ring-white/30 text-white shadow-xl'
                        : 'border-white/10 hover:border-white/20 bg-white/5 text-zinc-400'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-black text-xs uppercase tracking-wider text-white">{t.name}</span>
                      <span className="font-mono font-black text-base text-white">₹{t.price}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">{t.details}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setStep(2)}
            className="w-full py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition flex items-center justify-center gap-2"
          >
            <span>Continue to Worker & Address</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>
      )}

      {/* STEP 2: Address & Worker Selection */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Apartment vs Individual Home */}
          <div className="bg-[#0A0A0A] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-300">Are you in an Apartment Complex?</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsApartment(true)}
                  className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition ${
                    isApartment ? 'bg-white text-black' : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white'
                  }`}
                >
                  Yes, Apartment
                </button>
                <button
                  type="button"
                  onClick={() => setIsApartment(false)}
                  className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition ${
                    !isApartment ? 'bg-white text-black' : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white'
                  }`}
                >
                  Individual Home
                </button>
              </div>
            </div>

            {isApartment && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Society Name</label>
                  <input
                    type="text"
                    value={apartmentName}
                    onChange={e => setApartmentName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white"
                    placeholder="e.g. Green Valley Apts"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Block / Wing</label>
                  <input
                    type="text"
                    value={blockNo}
                    onChange={e => setBlockNo(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white"
                    placeholder="e.g. Block B"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Flat Number</label>
                  <input
                    type="text"
                    value={flatNo}
                    onChange={e => setFlatNo(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white"
                    placeholder="e.g. 402"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Schedule Date & Time */}
          <div className="bg-[#0A0A0A] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Preferred Date:</label>
              <input
                type="date"
                value={scheduledDate}
                onChange={e => setScheduledDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white focus:outline-hidden focus:border-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Time Slot:</label>
              <select
                value={scheduledTime}
                onChange={e => setScheduledTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full bg-[#050505] border border-white/15 text-white focus:outline-hidden focus:border-white font-medium"
              >
                <option value="09:00 AM">09:00 AM - 11:00 AM (Morning)</option>
                <option value="11:00 AM">11:00 AM - 01:00 PM (Midday)</option>
                <option value="02:00 PM">02:00 PM - 04:00 PM (Afternoon)</option>
                <option value="05:00 PM">05:00 PM - 07:00 PM (Evening)</option>
              </select>
            </div>
          </div>

          {/* Worker Selection (Ranked by Smart Matching) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-black uppercase tracking-[0.15em] text-zinc-400">
                Choose Worker (Smart Ranked):
              </label>
              <span className="text-[11px] text-zinc-400 font-mono">
                {recommendedWorkers.length} available near {activeLocation.name}
              </span>
            </div>

            <div className="space-y-2.5">
              {recommendedWorkers.map((w, idx) => {
                const isSelected = selectedWorker?.id === w.id;
                return (
                  <div
                    key={w.id}
                    onClick={() => setSelectedWorker(w)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      isSelected
                        ? 'border-white bg-white/15 ring-1 ring-white/30 text-white shadow-xl'
                        : 'border-white/10 hover:border-white/20 bg-white/5 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-black text-white text-sm">
                        {w.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-black text-sm text-white tracking-tight">{w.name}</h5>
                          {idx === 0 && (
                            <span className="text-[9px] font-black uppercase tracking-widest bg-white text-black px-2 py-0.5 rounded-full">
                              Top Match
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 font-light mt-0.5">
                          {w.cooperativeName} • {w.experienceYears} yrs exp • {w.rating} ★ ({w.totalReviews})
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-black text-base text-white block">₹{w.baseRate}</span>
                      <span className="text-[10px] font-mono text-zinc-500">~{w.responseTimeMinutes}m away</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="py-3 px-6 rounded-full border border-white/15 font-black uppercase text-xs tracking-[0.15em] text-zinc-300 hover:text-white hover:bg-white/5 transition"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!selectedWorker}
              className="flex-1 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-40"
            >
              <span>Review Transparent Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 3: Transparent Bill Breakdown & Confirmation */}
      {step === 3 && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Summary Card */}
          <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4 text-white">
            <h4 className="font-black text-sm uppercase tracking-wider text-zinc-300 border-b border-white/10 pb-3">
              Booking Overview
            </h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-zinc-500 block text-[10px] font-black uppercase tracking-wider">Selected Service:</span>
                <span className="font-black text-sm text-white">{selectedService?.name}</span>
                <span className="text-zinc-400 block text-[11px] uppercase tracking-wider mt-0.5">{tier} Package</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px] font-black uppercase tracking-wider">Verified Professional:</span>
                <span className="font-black text-sm text-white">{selectedWorker?.name}</span>
                <span className="text-zinc-400 block text-[11px] mt-0.5">{selectedWorker?.cooperativeName}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px] font-black uppercase tracking-wider">Date & Time:</span>
                <span className="font-black text-xs text-white">{scheduledDate} at {scheduledTime}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px] font-black uppercase tracking-wider">Service Location:</span>
                <span className="font-black text-xs text-white truncate block">
                  {isApartment ? `${apartmentName}, ${blockNo} - ${flatNo}` : activeLocation.name}
                </span>
              </div>
            </div>
          </div>

          {/* Transparent Fair Wage Bill (Section 12 requirement) */}
          <div className="bg-[#050505] border border-white/15 p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-white uppercase tracking-[0.15em] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>Transparent Fair Wage Calculation</span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 border border-white/10 px-2 py-0.5 rounded-full">
                Zero Hidden Markups
              </span>
            </div>

            <div className="space-y-2 text-xs text-zinc-400 font-mono pt-1">
              <div className="flex justify-between">
                <span>Base Service Labor Fee</span>
                <span className="text-white font-bold">₹{basePrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Travel & Equipment Allowance</span>
                <span>₹{travelFee}</span>
              </div>
              <div className="flex justify-between font-bold text-emerald-400 pt-1.5 border-t border-white/10">
                <span>Worker Direct Earning (85%+)</span>
                <span>₹{workerPayout}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Cooperative Health & Accident Fund</span>
                <span>₹{coopWelfare}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Platform Support & Cloud Routing</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="flex justify-between font-black text-lg text-white pt-2.5 border-t border-white/15">
                <span className="uppercase tracking-wider text-xs">Total Amount Payable</span>
                <span className="text-2xl tracking-tighter">₹{totalPayable}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="py-3 px-6 rounded-full border border-white/15 font-black uppercase text-xs tracking-[0.15em] text-zinc-300 hover:text-white hover:bg-white/5 transition"
            >
              Back
            </button>
            <button
              onClick={handleSubmitBooking}
              disabled={isSubmitting}
              className="flex-1 py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-40"
              id="confirm-booking-btn"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Confirming...' : `Confirm & Pay ₹${totalPayable}`}</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
