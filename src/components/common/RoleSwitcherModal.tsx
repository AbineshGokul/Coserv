import React from 'react';
import { X, User, Wrench, Building2, Building, ShieldAlert, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.js';
import { useBooking } from '../../context/BookingContext.js';
import { UserRole } from '../../types/index.js';

interface RoleSwitcherModalProps {
  onNavigate: (view: string) => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({ onNavigate }) => {
  const { user, switchRole } = useAuth();
  const { activeModal, setActiveModal } = useBooking();

  if (activeModal !== 'role_switcher') return null;

  const roles: { role: UserRole; title: string; subtitle: string; email: string; icon: any; color: string; targetView: string }[] = [
    {
      role: 'customer',
      title: 'Customer (Middle-Class Resident)',
      subtitle: 'Abinesh Gokul • Green Valley Apts, Ponmar',
      email: 'customer@coserve.demo',
      icon: User,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      targetView: 'home'
    },
    {
      role: 'worker',
      title: 'Cooperative Professional (Worker)',
      subtitle: 'Ravi Kumar • Certified ITI Plumber • Ponmar Society',
      email: 'worker@coserve.demo',
      icon: Wrench,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      targetView: 'worker_dashboard'
    },
    {
      role: 'cooperative_admin',
      title: 'Cooperative Society Admin',
      subtitle: 'K. Sundaram • Ponmar & Medavakkam Society Secretary',
      email: 'cooperative@coserve.demo',
      icon: Building2,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      targetView: 'cooperative_dashboard'
    },
    {
      role: 'apartment_admin',
      title: 'Apartment RWA Admin',
      subtitle: 'Rajesh Balaji • Green Valley Residents Association (180 flats)',
      email: 'apartment@coserve.demo',
      icon: Building,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      targetView: 'apartments'
    },
    {
      role: 'platform_admin',
      title: 'Platform Operations Admin',
      subtitle: 'Central Operations • AI Demand Forecasting & Dispatch',
      email: 'admin@coserve.demo',
      icon: ShieldAlert,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      targetView: 'admin_dashboard'
    }
  ];

  const handleSelectRole = async (r: typeof roles[0]) => {
    await switchRole(r.role);
    setActiveModal(null);
    onNavigate(r.targetView);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0A0A0A] w-full max-w-lg rounded-3xl shadow-2xl border border-white/15 text-white overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div>
            <h3 className="font-black text-lg text-white tracking-tight uppercase">Switch Demo Persona</h3>
            <p className="text-xs text-zinc-400">Test CoServe from any stakeholder perspective</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Roles List */}
        <div className="p-4 space-y-2.5 max-h-[75vh] overflow-y-auto">
          {roles.map(r => {
            const isSelected = user?.role === r.role;
            const Icon = r.icon;
            return (
              <button
                key={r.role}
                onClick={() => handleSelectRole(r)}
                className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition ${
                  isSelected
                    ? 'border-white bg-white/10 ring-1 ring-white/30'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${r.color} border border-white/10`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-white tracking-tight">{r.title}</span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-black bg-white px-2 py-0.5 rounded-full">
                        <Check className="w-3 h-3" /> Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 truncate mt-0.5">{r.subtitle}</p>
                  <p className="text-[11px] text-zinc-500 font-mono mt-0.5">{r.email}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="px-6 py-4 bg-[#050505] border-t border-white/10 text-[11px] text-zinc-500 text-center font-mono">
          All accounts come pre-seeded with realistic Chennai cooperative data. Password: <code className="font-mono bg-white/10 text-zinc-300 px-1.5 py-0.5 rounded">Demo@123</code>
        </div>

      </div>
    </div>
  );
};
