import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, CreditCard, Smartphone, Banknote, Award } from 'lucide-react';
import { useBooking } from '../../context/BookingContext.js';
import { api } from '../../services/api.js';

export const PaymentModal: React.FC = () => {
  const { activeModal, setActiveModal, modalBooking, setModalBooking, setModalInvoice } = useBooking();
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'cash'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  if (activeModal !== 'payment' || !modalBooking) return null;

  const handlePay = async () => {
    setIsProcessing(true);
    try {
      // 1. Create payment order
      await api.createPaymentOrder(modalBooking.id, modalBooking.totalAmount);
      
      // 2. Verify payment (simulated Razorpay success callback)
      const res = await api.verifyPayment({
        bookingId: modalBooking.id,
        paymentId: `rzp_pay_${Date.now()}`,
        method: selectedMethod === 'upi' ? 'UPI (Google Pay / PhonePe)' : selectedMethod === 'card' ? 'Visa / Mastercard' : 'Cash on Service'
      });

      setModalBooking(res.booking);
      setModalInvoice(res.invoice);
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setActiveModal('invoice'); // Switch to the generated invoice
      }, 1400);
    } catch (err: any) {
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] w-full max-w-md rounded-3xl shadow-2xl border border-white/15 text-white overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-white" />
            <div>
              <h3 className="font-black text-base text-white tracking-tight uppercase">Secure Payment Checkout</h3>
              <p className="text-xs text-zinc-400">Cooperative Escrow & Direct Worker Payout</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {paymentSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h4 className="font-black text-xl text-white tracking-tight">Payment Confirmed!</h4>
            <p className="text-xs text-zinc-400 font-light">
              ₹{modalBooking.totalAmount} paid successfully. Payout credited to worker & cooperative fund.
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            
            {/* Service & Worker Summary */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-wider">Service Title</p>
                <p className="text-sm font-black text-white tracking-tight">{modalBooking.serviceName}</p>
                <p className="text-xs text-zinc-400 mt-0.5">Assigned to: <strong className="text-white">{modalBooking.workerName}</strong></p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-wider">Grand Total</p>
                <p className="text-2xl font-black text-white font-mono tracking-tighter">₹{modalBooking.totalAmount}</p>
              </div>
            </div>

            {/* Transparent Bill Breakdown (Section 12 requirement) */}
            <div className="space-y-2.5 border border-white/10 p-4 rounded-2xl bg-[#050505]">
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.15em] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-white" />
                <span>Transparent Fair Wage Breakdown</span>
              </p>
              <div className="text-xs space-y-1.5 pt-1 text-zinc-400 font-mono">
                <div className="flex justify-between">
                  <span>Base Service Charge</span>
                  <span className="text-white font-bold">₹{modalBooking.basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Travel & Tool Allowance</span>
                  <span>₹{modalBooking.travelCharge}</span>
                </div>
                {modalBooking.emergencyCharge > 0 && (
                  <div className="flex justify-between text-red-400 font-bold">
                    <span>Emergency Immediate Dispatch</span>
                    <span>+₹{modalBooking.emergencyCharge}</span>
                  </div>
                )}
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Worker Direct Earning (80%+)</span>
                  <span>₹{modalBooking.workerPayout}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Cooperative Welfare & Insurance Fund</span>
                  <span>₹{modalBooking.cooperativeContribution}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Platform Operations & GST</span>
                  <span>₹{modalBooking.platformFee}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between font-black text-white text-sm">
                  <span className="uppercase tracking-wider text-xs">Total Payable</span>
                  <span className="text-base tracking-tight">₹{modalBooking.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-400">Select Payment Mode:</label>
              <div className="grid grid-cols-3 gap-2">
                
                <button
                  type="button"
                  onClick={() => setSelectedMethod('upi')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                    selectedMethod === 'upi'
                      ? 'border-white bg-white/15 text-white font-black ring-1 ring-white/30'
                      : 'border-white/10 bg-white/5 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-white" />
                  <span className="text-[11px] font-bold">UPI / GPay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('card')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                    selectedMethod === 'card'
                      ? 'border-white bg-white/15 text-white font-black ring-1 ring-white/30'
                      : 'border-white/10 bg-white/5 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-white" />
                  <span className="text-[11px] font-bold">Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('cash')}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                    selectedMethod === 'cash'
                      ? 'border-white bg-white/15 text-white font-black ring-1 ring-white/30'
                      : 'border-white/10 bg-white/5 hover:border-white/20 text-zinc-400'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-white" />
                  <span className="text-[11px] font-bold">Cash</span>
                </button>

              </div>
            </div>

            {/* Action Pay button */}
            <button
              onClick={handlePay}
              disabled={isProcessing}
              className="w-full py-3.5 px-5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition disabled:opacity-40 flex items-center justify-center gap-2"
              id="confirm-payment-btn"
            >
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>{isProcessing ? 'Processing...' : `Pay ₹${modalBooking.totalAmount} Securely`}</span>
            </button>

            <p className="text-[10px] font-mono text-center text-zinc-500">
              Payments powered by Razorpay Test Sandbox • 100% money-back guarantee
            </p>

          </div>
        )}

      </div>
    </div>
  );
};
