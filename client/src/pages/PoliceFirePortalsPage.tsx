import React, { useState } from 'react';
import { DroneDashboardModal } from '../components/DroneDashboardModal';
import { Shield, Flame, Eye, Radio, AlertTriangle, Truck, MapPin, CheckCircle2 } from 'lucide-react';

export const PoliceFirePortalsPage: React.FC = () => {
  const [showDrone, setShowDrone] = useState(false);

  const emergencyCalls = [
    { id: 'c1', dept: 'Fire', title: 'Industrial Warehouse Class-B Blaze', status: 'Engines En Route', location: 'Industrial Parkway Sector B' },
    { id: 'c2', dept: 'Police', title: 'Evacuation Corridor Traffic Control', status: 'Units Deployed', location: 'Bay Bridge Detour' },
    { id: 'c3', dept: 'Hazmat', title: 'Ammonia Venting Containment', status: 'Hazmat Suit Team Active', location: 'Plant Refinery #3' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-400 mb-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>FIRST RESPONDER POLICE & FIRE DISPATCH</span>
          </div>
          <h1 className="text-2xl font-black text-white">Tactical First Responders Hub</h1>
        </div>

        <button
          onClick={() => setShowDrone(true)}
          className="bg-slate-900 border border-cyan-500/40 text-cyan-400 text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-1.5 hover:bg-slate-800"
        >
          <Eye className="w-4 h-4" />
          <span>Launch Tactical Drone HUD</span>
        </button>
      </div>

      {/* Fleet & Units Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Police Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/40 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Police Precinct #1 Command</h3>
                <p className="text-xs text-slate-400">Commander Raymond Holt</p>
              </div>
            </div>
            <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 text-xs font-bold px-2.5 py-0.5 rounded">
              38 Active Patrols
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 block">Cruisers Available</span>
              <span className="font-extrabold text-white text-lg">14 Vehicles</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 block">Traffic Blockades</span>
              <span className="font-extrabold text-indigo-400 text-lg">6 Sectors</span>
            </div>
          </div>
        </div>

        {/* Fire Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/40 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Engine Company #8 & Rescue</h3>
                <p className="text-xs text-slate-400">Chief Wallace Boden</p>
              </div>
            </div>
            <span className="bg-orange-500/20 text-orange-400 border border-orange-500/40 text-xs font-bold px-2.5 py-0.5 rounded">
              26 Firefighters On Duty
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 block">Class-A Fire Trucks</span>
              <span className="font-extrabold text-white text-lg">8 Engines</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-slate-400 block">Hazmat Suits & Foam</span>
              <span className="font-extrabold text-orange-400 text-lg">3 Units</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Tactical Calls Log */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
        <h3 className="font-extrabold text-base text-white flex items-center gap-2">
          <Radio className="w-5 h-5 text-red-500 animate-pulse" />
          <span>Active First Responder Dispatch Queue</span>
        </h3>

        <div className="space-y-3 text-xs">
          {emergencyCalls.map((call) => (
            <div key={call.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-orange-400 uppercase">{call.dept} CALL</span>
                <h4 className="font-bold text-slate-200 text-sm mt-0.5">{call.title}</h4>
                <div className="text-slate-400 mt-1">📍 {call.location}</div>
              </div>
              <span className="bg-slate-900 border border-slate-700 text-slate-300 font-bold px-3 py-1 rounded-xl">
                {call.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {showDrone && <DroneDashboardModal onClose={() => setShowDrone(false)} />}
    </div>
  );
};
