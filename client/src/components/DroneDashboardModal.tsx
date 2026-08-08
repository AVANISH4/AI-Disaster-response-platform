import React from 'react';
import { Eye, Radio, Shield, Crosshair, X, Flame, AlertCircle } from 'lucide-react';

interface DroneModalProps {
  onClose: () => void;
  incidentTitle?: string;
}

export const DroneDashboardModal: React.FC<DroneModalProps> = ({ onClose, incidentTitle }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full p-6 glass-panel shadow-2xl relative text-left">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center">
              <Eye className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                <span>RESCUESPHERE TACTICAL DRONE FLIGHT FEED</span>
                <span className="bg-red-500/20 text-red-400 text-[10px] px-2 py-0.5 rounded border border-red-500/40 animate-pulse">
                  LIVE AERIAL DISPATCH
                </span>
              </h3>
              <p className="text-xs text-slate-400">Target Area: {incidentTitle || 'Downtown Urban Flood Sector'}</p>
            </div>
          </div>
        </div>

        {/* Video HUD Telemetry Container */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1000&auto=format&fit=crop"
            alt="Drone Aerial Feed"
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
          />

          {/* Crosshair Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Crosshair className="w-28 h-28 text-cyan-400/60 animate-spin-slow" />
          </div>

          {/* HUD Top Left */}
          <div className="absolute top-4 left-4 bg-slate-950/80 border border-cyan-500/40 backdrop-blur p-3 rounded-xl text-[11px] font-mono space-y-1 text-cyan-300">
            <div>UNIT: DRONE-ALPHA-9</div>
            <div>ALT: 240m | SPEED: 48 km/h</div>
            <div>LAT: 40.7128 | LNG: -74.006</div>
            <div>THERMAL MODE: ON (HEAT DETECT)</div>
          </div>

          {/* HUD Top Right */}
          <div className="absolute top-4 right-4 bg-slate-950/80 border border-red-500/40 backdrop-blur p-3 rounded-xl text-[11px] font-mono space-y-1 text-red-400">
            <div className="flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span>HEAT ANOMALY DETECTED</span>
            </div>
            <div>HEAT SCORE: 88°C</div>
            <div>VICTIMS IDENTIFIED: 4 PERSONS</div>
          </div>

          {/* HUD Bottom Bar */}
          <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 border border-slate-800 backdrop-blur p-3 rounded-xl flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>Telemetry Link Signal: 99% (5G Mesh Relay)</span>
            </span>
            <span className="text-cyan-400 font-bold">Battery: 82% (Est. 34 min remaining)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
