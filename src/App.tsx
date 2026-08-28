import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext.js';
import { AuthProvider, useAuth } from './context/AuthContext.js';
import { BookingProvider, useBooking } from './context/BookingContext.js';

// Common Components
import { Navbar } from './components/common/Navbar.js';
import { BottomNav } from './components/common/BottomNav.js';
import { RoleSwitcherModal } from './components/common/RoleSwitcherModal.js';
import { OtpModal } from './components/common/OtpModal.js';
import { PaymentModal } from './components/common/PaymentModal.js';
import { InvoiceModal } from './components/common/InvoiceModal.js';
import { ReviewModal } from './components/common/ReviewModal.js';

// Page Views
import { Home } from './pages/Home.js';
import { ServicesView } from './pages/ServicesView.js';
import { WorkersView } from './pages/WorkersView.js';
import { CompareView } from './pages/CompareView.js';
import { BookingFlow } from './pages/BookingFlow.js';
import { EmergencyView } from './pages/EmergencyView.js';
import { LiveTrackingView } from './pages/LiveTrackingView.js';
import { CustomerBookingsView } from './pages/CustomerBookingsView.js';
import { ApartmentServicesView } from './pages/ApartmentServicesView.js';
import { BudgetFinderView } from './pages/BudgetFinderView.js';
import { WorkerDashboardView } from './pages/WorkerDashboardView.js';
import { CooperativeDashboardView } from './pages/CooperativeDashboardView.js';
import { AdminDashboardView } from './pages/AdminDashboardView.js';
import { ComplaintsView } from './pages/ComplaintsView.js';

import { ServiceItem, Worker } from './types/index.js';

const AppContent: React.FC = () => {
  const { currentRole } = useAuth();
  const {
    activeModal,
    setActiveModal,
    modalBooking,
    bookingDraft,
    setBookingDraft
  } = useBooking();

  const [currentView, setCurrentView] = useState<string>('home');

  // Service selection handler -> navigates directly to booking flow
  const handleSelectService = (service: ServiceItem) => {
    setBookingDraft(prev => ({
      ...prev,
      service,
      problemDescription: service.name
    }));
    setCurrentView('booking');
  };

  // Worker selection handler -> navigates to booking flow with chosen worker
  const handleSelectWorker = (worker: Worker) => {
    setBookingDraft(prev => ({
      ...prev,
      worker,
      providerType: worker.providerType
    }));
    setCurrentView('booking');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 lg:pb-12">
        {currentView === 'home' && (
          <Home
            onNavigate={setCurrentView}
            onSelectService={handleSelectService}
            onSelectWorker={handleSelectWorker}
          />
        )}

        {currentView === 'services' && (
          <ServicesView
            onSelectService={handleSelectService}
          />
        )}

        {currentView === 'workers' && (
          <WorkersView
            onSelectWorker={handleSelectWorker}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'compare' && (
          <CompareView
            onSelectWorker={handleSelectWorker}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'booking' && (
          <BookingFlow
            onBookingSuccess={(bookingId) => {
              setCurrentView('tracking');
            }}
            onCancel={() => setCurrentView('home')}
          />
        )}

        {currentView === 'emergency' && (
          <EmergencyView
            onDispatchSuccess={(bookingId) => {
              setCurrentView('tracking');
            }}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'tracking' && (
          <LiveTrackingView
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'bookings' && (
          <CustomerBookingsView
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'apartments' && (
          <ApartmentServicesView
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'budget' && (
          <BudgetFinderView
            onSelectService={handleSelectService}
            onSelectWorker={handleSelectWorker}
          />
        )}

        {currentView === 'worker_portal' && (
          <WorkerDashboardView />
        )}

        {currentView === 'cooperative_portal' && (
          <CooperativeDashboardView />
        )}

        {currentView === 'admin_portal' && (
          <AdminDashboardView />
        )}

        {currentView === 'complaints' && (
          <ComplaintsView
            onNavigate={setCurrentView}
          />
        )}
      </main>

      {/* Mobile Responsive Bottom Navigation Bar */}
      <BottomNav
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      {/* Global Interactive Modals */}
      <RoleSwitcherModal />

      {(activeModal === 'otp_arrival' || activeModal === 'otp_completion') && (
        <OtpModal />
      )}

      {activeModal === 'payment' && (
        <PaymentModal />
      )}

      {activeModal === 'invoice' && (
        <InvoiceModal />
      )}

      {activeModal === 'review' && (
        <ReviewModal />
      )}

    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BookingProvider>
          <AppContent />
        </BookingProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
