import React, { createContext, useContext, useState } from 'react';
import { ServiceItem, Worker, ProviderTypeCode, ServiceTier, Booking, Invoice } from '../types/index.js';

export interface BookingDraft {
  service: ServiceItem | null;
  worker: Worker | null;
  providerType: ProviderTypeCode;
  tier: ServiceTier;
  isApartment: boolean;
  apartmentName: string;
  apartmentBlock: string;
  flatNumber: string;
  serviceAddress: string;
  scheduledDate: string;
  scheduledTime: string;
  problemDescription: string;
}

interface BookingContextType {
  compareWorkerIds: string[];
  toggleCompareWorker: (id: string) => void;
  clearCompare: () => void;
  bookingDraft: BookingDraft;
  setBookingDraft: React.Dispatch<React.SetStateAction<BookingDraft>>;
  resetDraft: () => void;
  activeModal: 'payment' | 'otp_arrival' | 'otp_completion' | 'invoice' | 'review' | 'role_switcher' | null;
  setActiveModal: (modal: 'payment' | 'otp_arrival' | 'otp_completion' | 'invoice' | 'review' | 'role_switcher' | null) => void;
  modalBooking: Booking | null;
  setModalBooking: (b: Booking | null) => void;
  modalInvoice: Invoice | null;
  setModalInvoice: (inv: Invoice | null) => void;
}

const defaultDraft: BookingDraft = {
  service: null,
  worker: null,
  providerType: 'cooperative',
  tier: 'budget',
  isApartment: true,
  apartmentName: 'Green Valley Apartments',
  apartmentBlock: 'Block B',
  flatNumber: '402',
  serviceAddress: 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127',
  scheduledDate: new Date().toISOString().split('T')[0],
  scheduledTime: '11:00 AM',
  problemDescription: ''
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [compareWorkerIds, setCompareWorkerIds] = useState<string[]>([]);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(defaultDraft);
  const [activeModal, setActiveModal] = useState<'payment' | 'otp_arrival' | 'otp_completion' | 'invoice' | 'review' | 'role_switcher' | null>(null);
  const [modalBooking, setModalBooking] = useState<Booking | null>(null);
  const [modalInvoice, setModalInvoice] = useState<Invoice | null>(null);

  const toggleCompareWorker = (id: string) => {
    setCompareWorkerIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 3) {
        // max 3 for side-by-side comparison
        return [prev[1], prev[2], id];
      }
      return [...prev, id];
    });
  };

  const clearCompare = () => setCompareWorkerIds([]);
  const resetDraft = () => setBookingDraft(defaultDraft);

  return (
    <BookingContext.Provider
      value={{
        compareWorkerIds,
        toggleCompareWorker,
        clearCompare,
        bookingDraft,
        setBookingDraft,
        resetDraft,
        activeModal,
        setActiveModal,
        modalBooking,
        setModalBooking,
        modalInvoice,
        setModalInvoice
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
