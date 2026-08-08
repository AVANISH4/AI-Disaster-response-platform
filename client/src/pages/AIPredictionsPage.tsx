import React, { useState, useEffect } from 'react';
import { fetchAIPredictionsApi } from '../services/api';
import { TrendingUp, Sparkles, Activity, ShieldAlert, Wind, CloudRain, Flame, AlertTriangle } from 'lucide-react';

export const AIPredictionsPage: React.FC = () => {
  const [predictions, setPredictions] = useState<any>(null);

  useEffect(() => {
    fetchAIPredictionsApi().then(setPredictions).catch(console.warn);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-red-400 mb-1">
          <Sparkles className="w-4 h-4 text-red-500 animate-spin-slow" />
          <span>72-HOUR predictive RISK & VECTOR ENGINE</span>
        </div>
        <h1 className="text-2xl font-black text-white">AI Disaster Risk Predictions</h1>
        <p className="text-xs text-slate-400 mt-1">
          Machine learning simulations predicting flood inundation, wildfire spread vectors, and supply deficit points.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Flood Risk Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/40 flex items-center justify-center">
                <CloudRain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Flood Inundation Model</h3>
                <p className="text-xs text-slate-400">Next 24 Hours Simulation</p>
              </div>
            </div>
            <span className="bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
              Risk: High (88%)
            </span>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span>Predicted Rainfall:</span>
              <span className="font-bold text-white">145 mm / 24h</span>
            </div>
            <div className="flex justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span>High Risk Sectors:</span>
              <span className="font-bold text-red-400">Downtown Sector 4, Riverbed South</span>
            </div>
          </div>
        </div>

        {/* Wildfire Spread Vector Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/40 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Wildfire Spread Vector</h3>
                <p className="text-xs text-slate-400">Wind & Vegetation Density Model</p>
              </div>
            </div>
            <span className="bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
              Critical Spread Rate
            </span>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span>Wind Speed & Direction:</span>
              <span className="font-bold text-white">42 km/h (North-East)</span>
            </div>
            <div className="flex justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span>Estimated Spread Speed:</span>
              <span className="font-bold text-orange-400">3.5 km/h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Resource Deficit Forecast */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
        <h3 className="font-extrabold text-base text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <span>72-Hour Relief Supply Deficit Projection</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-slate-400 block">Clean Drinking Water Deficit</span>
            <div className="text-xl font-extrabold text-red-400">- 7,500 Liters</div>
            <div className="text-[10px] text-slate-500">Stock exhausts in ~ 34 hours</div>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-slate-400 block">O- Blood Reserves Deficit</span>
            <div className="text-xl font-extrabold text-red-400">- 58 Pints</div>
            <div className="text-[10px] text-slate-500">Trauma demand surge expected</div>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-slate-400 block">Medical Trauma Kits Deficit</span>
            <div className="text-xl font-extrabold text-amber-400">- 150 Kits</div>
            <div className="text-[10px] text-slate-500">Re-supply shipment requested</div>
          </div>
        </div>
      </div>
    </div>
  );
};
