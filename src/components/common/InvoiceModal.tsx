import React from 'react';
import { X, Printer, Download, ShieldCheck, FileText, CheckCircle } from 'lucide-react';
import { useBooking } from '../../context/BookingContext.js';

export const InvoiceModal: React.FC = () => {
  const { activeModal, setActiveModal, modalBooking, modalInvoice } = useBooking();

  if (activeModal !== 'invoice') return null;

  // Use either modalInvoice or fallback to modalBooking details
  const invoice = modalInvoice || (modalBooking ? {
    id: `inv-${modalBooking.id}`,
    invoiceNumber: `INV-${modalBooking.bookingReference}`,
    bookingId: modalBooking.id,
    customerName: modalBooking.customerName,
    customerPhone: modalBooking.customerPhone,
    customerAddress: modalBooking.serviceAddress,
    workerName: modalBooking.workerName,
    cooperativeName: modalBooking.cooperativeName || 'Ponmar Labour & Artisan Cooperative Society',
    serviceTitle: modalBooking.serviceName,
    baseCharge: modalBooking.basePrice,
    travelCharge: modalBooking.travelCharge,
    additionalCharge: modalBooking.additionalCharge,
    emergencySurcharge: modalBooking.emergencyCharge,
    welfareContribution: modalBooking.cooperativeContribution,
    grandTotal: modalBooking.totalAmount,
    workerPayoutAmount: modalBooking.workerPayout,
    paymentMode: 'Online UPI (GPay / PhonePe)',
    issuedAt: new Date().toISOString()
  } : null);

  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const textData = `
==================================================
COSERVE LABOUR COOPERATIVE - OFFICIAL RECEIPT
==================================================
Invoice No: ${invoice.invoiceNumber}
Date: ${new Date(invoice.issuedAt).toLocaleString('en-IN')}
Status: PAID IN FULL

CUSTOMER DETAILS:
Name: ${invoice.customerName}
Phone: ${invoice.customerPhone}
Address: ${invoice.customerAddress}

SERVICE & WORKER DETAILS:
Service: ${invoice.serviceTitle}
Verified Professional: ${invoice.workerName}
Cooperative Society: ${invoice.cooperativeName}

ITEMIZED BREAKDOWN:
- Base Service Charge: Rs. ${invoice.baseCharge}
- Travel & Tool Allowance: Rs. ${invoice.travelCharge}
- Emergency Surcharge: Rs. ${invoice.emergencySurcharge}
- Cooperative Welfare & Accident Fund: Rs. ${invoice.welfareContribution}
--------------------------------------------------
GRAND TOTAL: Rs. ${invoice.grandTotal}
DIRECT WORKER PAYOUT: Rs. ${invoice.workerPayoutAmount}
Payment Mode: ${invoice.paymentMode}
==================================================
Thank you for supporting Chennai's Cooperative Workers!
`;
    const blob = new Blob([textData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.invoiceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] w-full max-w-lg rounded-3xl shadow-2xl border border-white/15 text-white overflow-hidden animate-in fade-in zoom-in-95 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505] shrink-0">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-white" />
            <div>
              <h3 className="font-black text-base text-white tracking-tight uppercase">Official Service Receipt</h3>
              <p className="text-xs text-zinc-500 font-mono">{invoice.invoiceNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrint}
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
              title="Print receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
              title="Download text copy"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          
          {/* Top Brand Banner */}
          <div className="flex justify-between items-start border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center font-black text-xs">
                  CS
                </div>
                <span className="font-black text-lg text-white tracking-tighter">COSERVE</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 font-light">
                Cooperative Labour Welfare Platform<br />
                Govt. Registered Society Network • Tamil Nadu
              </p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-black bg-white px-2.5 py-0.5 rounded-full">
                <CheckCircle className="w-3.5 h-3.5" /> PAID
              </span>
              <p className="text-xs text-zinc-500 mt-1 font-mono">
                {new Date(invoice.issuedAt).toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>

          {/* Customer & Worker Cards */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
              <p className="font-black text-zinc-500 uppercase tracking-widest text-[9px]">Billed To</p>
              <p className="font-black text-white mt-1">{invoice.customerName}</p>
              <p className="text-zinc-400 font-mono mt-0.5">{invoice.customerPhone}</p>
              <p className="text-zinc-500 text-[11px] truncate mt-0.5">{invoice.customerAddress}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
              <p className="font-black text-zinc-500 uppercase tracking-widest text-[9px]">Service Provider</p>
              <p className="font-black text-white mt-1">{invoice.workerName}</p>
              <p className="text-emerald-400 font-medium">{invoice.cooperativeName}</p>
              <p className="text-zinc-500 text-[11px]">Certified Professional</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="border border-white/10 rounded-2xl overflow-hidden">
            <div className="bg-white/5 px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-zinc-400 flex justify-between border-b border-white/10">
              <span>Service Description</span>
              <span>Amount</span>
            </div>
            <div className="divide-y divide-white/10 text-xs">
              <div className="px-4 py-3 flex justify-between">
                <div>
                  <span className="font-bold text-white">{invoice.serviceTitle}</span>
                  <span className="block text-[11px] text-zinc-500">Standard labor and tools</span>
                </div>
                <span className="font-mono font-bold text-white">₹{invoice.baseCharge}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between text-zinc-400">
                <span>Travel & Transport Allowance</span>
                <span className="font-mono">₹{invoice.travelCharge}</span>
              </div>
              {invoice.emergencySurcharge > 0 && (
                <div className="px-4 py-2.5 flex justify-between text-red-400">
                  <span>Priority Emergency Dispatch</span>
                  <span className="font-mono">₹{invoice.emergencySurcharge}</span>
                </div>
              )}
              <div className="px-4 py-2.5 flex justify-between text-zinc-400">
                <span>Cooperative Welfare & Health Pool (Dedicated)</span>
                <span className="font-mono">₹{invoice.welfareContribution}</span>
              </div>
            </div>

            {/* Total Row */}
            <div className="bg-white/5 px-4 py-3.5 border-t border-white/10 flex justify-between items-center">
              <span className="font-black uppercase tracking-wider text-xs text-white">Total Amount Paid</span>
              <span className="text-xl font-black text-white font-mono tracking-tighter">₹{invoice.grandTotal}</span>
            </div>
          </div>

          {/* Social Impact / Cooperative Guarantee */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-zinc-300 space-y-1.5">
            <div className="flex items-center gap-2 font-black uppercase tracking-wider text-[10px] text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Social Impact & Fair Wage Certificate</span>
            </div>
            <p className="text-[11px] leading-relaxed text-zinc-400 font-light">
              Under CoServe cooperative bylaws, <strong className="text-white font-bold font-mono">₹{invoice.workerPayoutAmount} (85%+)</strong> has been directly disbursed to {invoice.workerName}'s bank account, and <strong className="text-white font-bold font-mono">₹{invoice.welfareContribution}</strong> has been credited to the cooperative emergency health fund.
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-[#050505] border-t border-white/10 flex justify-between items-center shrink-0">
          <span className="text-xs text-zinc-500 font-mono">Mode: {invoice.paymentMode}</span>
          <button
            onClick={() => setActiveModal(null)}
            className="px-6 py-2.5 rounded-full bg-white text-black font-black uppercase tracking-[0.15em] text-xs hover:bg-zinc-200 transition"
          >
            Close Receipt
          </button>
        </div>

      </div>
    </div>
  );
};
