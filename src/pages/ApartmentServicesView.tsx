import React, { useState, useEffect } from 'react';
import {
  Building, Users, ShieldCheck, Tag, PlusCircle, CheckCircle2,
  Calendar, Wrench, Sparkles, ArrowRight, Check
} from 'lucide-react';
import { api } from '../services/api.js';
import { ApartmentAssociation, GroupBooking } from '../types/index.js';
import { useAuth } from '../context/AuthContext.js';

interface ApartmentServicesViewProps {
  onNavigate: (view: string) => void;
}

export const ApartmentServicesView: React.FC<ApartmentServicesViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [associations, setAssociations] = useState<ApartmentAssociation[]>([]);
  const [groupBookings, setGroupBookings] = useState<GroupBooking[]>([]);
  const [activeTab, setActiveTab] = useState<'group_drives' | 'associations' | 'specialist_info'>('group_drives');
  const [joinedMsg, setJoinedMsg] = useState('');
  const [showNewDriveModal, setShowNewDriveModal] = useState(false);

  // New Drive Form state
  const [driveTitle, setDriveTitle] = useState('');
  const [driveService, setDriveService] = useState('AC Jet Foam Servicing');
  const [minHouseholds, setMinHouseholds] = useState(5);
  const [discountPercent, setDiscountPercent] = useState(15);

  useEffect(() => {
    Promise.all([
      api.getApartmentAssociations(),
      api.getGroupBookings()
    ]).then(([assocs, gbs]) => {
      setAssociations(assocs);
      setGroupBookings(gbs);
    });
  }, []);

  const handleJoinDrive = async (id: string) => {
    try {
      const res = await api.joinGroupBooking(id);
      setGroupBookings(prev => prev.map(gb => gb.id === id ? res.groupBooking : gb));
      setJoinedMsg(`Successfully joined "${res.groupBooking.title}"! Discount locked.`);
      setTimeout(() => setJoinedMsg(''), 4000);
    } catch (err: any) {
      console.error('Join group drive error:', err);
    }
  };

  const handleCreateDrive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!driveTitle) return;
    try {
      const created = await api.createGroupBooking({
        title: driveTitle,
        serviceName: driveService,
        minHouseholds,
        discountPerFlatPercentage: discountPercent
      });
      setGroupBookings(prev => [created, ...prev]);
      setShowNewDriveModal(false);
      setDriveTitle('');
    } catch (err) {
      console.error('Create drive error:', err);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
        <div className="max-w-2xl space-y-3">
          <span className="text-[10px] uppercase font-black tracking-[0.2em] bg-white/10 text-white px-3 py-1 rounded-full inline-block border border-white/15">
            Apartment & Gated Community Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            High-Rise Specialists & Society Group Savings
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            Cooperative professionals trained specifically for apartment hydro-pneumatic plumbing, concealed wiring, and society bulk maintenance drives with up to 15% flat-level savings.
          </p>
        </div>
      </div>

      {joinedMsg && (
        <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
          <span>{joinedMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setActiveTab('group_drives')}
            className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
              activeTab === 'group_drives'
                ? 'bg-white text-black shadow-lg'
                : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            Active Drives ({groupBookings.length})
          </button>
          <button
            onClick={() => setActiveTab('associations')}
            className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
              activeTab === 'associations'
                ? 'bg-white text-black shadow-lg'
                : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            Registered RWAs ({associations.length})
          </button>
          <button
            onClick={() => setActiveTab('specialist_info')}
            className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-xs transition ${
              activeTab === 'specialist_info'
                ? 'bg-white text-black shadow-lg'
                : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            Standards
          </button>
        </div>

        <button
          onClick={() => setShowNewDriveModal(true)}
          className="px-4 py-2 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition self-start sm:self-auto shadow-md"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Start New Drive</span>
        </button>
      </div>

      {/* TAB 1: Community Drives */}
      {activeTab === 'group_drives' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groupBookings.map(gb => {
              const percent = Math.min(100, Math.round((gb.joinedHouseholds / gb.minHouseholds) * 100));

              return (
                <div key={gb.id} className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 shadow-2xl flex flex-col justify-between space-y-5 text-white">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] font-black uppercase tracking-widest bg-white/10 text-zinc-300 border border-white/15 px-2.5 py-0.5 rounded-full">
                        Group Bulk Discount
                      </span>
                      <span className="text-xs font-mono font-black text-emerald-400">
                        {gb.discountPerFlatPercentage}% Flat Discount
                      </span>
                    </div>

                    <h4 className="font-black text-base text-white tracking-tight uppercase mt-3">{gb.title}</h4>
                    <p className="text-xs text-zinc-400 font-light mt-0.5">{gb.associationName}</p>
                    <p className="text-xs text-zinc-300 mt-2 font-medium">Service: <strong className="text-white font-black">{gb.serviceName}</strong></p>

                    {/* Progress Bar */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">Households Joined:</span>
                        <span className="text-white font-bold">{gb.joinedHouseholds} of {gb.minHouseholds} required</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-white transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="text-xs text-zinc-500 font-mono">
                      Date: <span className="text-zinc-300 font-bold">{gb.scheduledDate}</span>
                    </div>

                    <button
                      onClick={() => handleJoinDrive(gb.id)}
                      className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-[0.15em] shadow-lg transition active:scale-95 flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Join Drive</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Registered Associations */}
      {activeTab === 'associations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {associations.map(assoc => (
            <div key={assoc.id} className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 shadow-2xl space-y-4 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-black text-base text-white tracking-tight uppercase">{assoc.societyName}</h4>
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">{assoc.address}</p>
                </div>
                <span className="text-[10px] font-mono font-black bg-white/10 text-white px-2.5 py-0.5 rounded-full border border-white/15">
                  {assoc.registrationCode}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-center text-xs">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-zinc-500 block">Blocks</span>
                  <span className="font-mono font-black text-white">{assoc.totalBlocks} Blocks</span>
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-zinc-500 block">Total Flats</span>
                  <span className="font-mono font-black text-white">{assoc.totalFlats} Units</span>
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-zinc-500 block">RWA Status</span>
                  <span className="font-black text-emerald-400 uppercase tracking-wider">Verified</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span>RWA Contact: <strong className="text-white">{assoc.contactPerson}</strong></span>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-xs font-black uppercase tracking-wider text-white hover:underline"
                >
                  Book Service
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Apartment Specialist Standards */}
      {activeTab === 'specialist_info' && (
        <div className="bg-[#0A0A0A] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-5 text-white">
          <h3 className="font-black text-lg text-white uppercase tracking-tight">Why choose an Apartment Specialist on CoServe?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-black text-white text-xs uppercase tracking-wider">Hydro-Pneumatic Calibration</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Trained to handle high water pressure in upper floors, pressure reducing valves (PRVs), and concealed flush tanks.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-black text-white text-xs uppercase tracking-wider">Concealed Conduit Rewiring</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Expertise in modular distribution boards, multi-tier phase balancers, and high-load inverter circuits.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-black text-white text-xs uppercase tracking-wider">Security Pass & Quiet Hours</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Committed to gated society bylaws: carrying digital photo ID, adhering strictly to apartment silent drilling hours.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* New Drive Modal */}
      {showNewDriveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-[#0A0A0A] w-full max-w-md rounded-3xl shadow-2xl border border-white/15 p-6 sm:p-8 space-y-5 text-white">
            <div className="space-y-1">
              <h3 className="font-black text-lg text-white uppercase tracking-tight">Start Society Bulk Service Drive</h3>
              <p className="text-xs text-zinc-400 font-light">
                Gather your apartment neighbors to unlock cooperative bulk rates.
              </p>
            </div>

            <form onSubmit={handleCreateDrive} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Drive Campaign Title:</label>
                <input
                  type="text"
                  value={driveTitle}
                  onChange={e => setDriveTitle(e.target.value)}
                  placeholder="e.g. Summer Pre-Heat AC Servicing Campaign"
                  className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white placeholder-zinc-500 focus:outline-hidden focus:border-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Service Type:</label>
                <select
                  value={driveService}
                  onChange={e => setDriveService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-[#050505] border border-white/15 text-white focus:outline-hidden focus:border-white font-medium"
                >
                  <option value="AC Jet Foam Servicing">AC Jet Foam Servicing</option>
                  <option value="Bathroom Deep Cleaning & De-scaling">Bathroom Deep Cleaning & De-scaling</option>
                  <option value="Society Overhead Tank Sterilization">Society Overhead Tank Sterilization</option>
                  <option value="Full Apartment Electrical Health Check">Full Apartment Electrical Health Check</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Min Households:</label>
                  <input
                    type="number"
                    min={3}
                    max={50}
                    value={minHouseholds}
                    onChange={e => setMinHouseholds(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white focus:outline-hidden focus:border-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">Discount (%):</label>
                  <input
                    type="number"
                    min={5}
                    max={25}
                    value={discountPercent}
                    onChange={e => setDiscountPercent(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white focus:outline-hidden focus:border-white font-mono"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewDriveModal(false)}
                  className="flex-1 py-3.5 rounded-full border border-white/15 font-black uppercase text-xs tracking-wider text-zinc-300 hover:text-white hover:bg-white/5 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-black uppercase text-xs tracking-wider shadow-lg transition"
                >
                  Launch Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
