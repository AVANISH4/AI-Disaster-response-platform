import React, { useState, useEffect } from 'react';
import { fetchHospitalsApi, updateHospitalApi } from '../services/api';
import { HospitalData } from '../types';
import { Stethoscope, Activity, Heart, Phone, Plus, Minus, CheckCircle2, AlertTriangle } from 'lucide-react';

export const HospitalPortalPage: React.FC = () => {
  const [hospitals, setHospitals] = useState<HospitalData[]>([]);

  useEffect(() => {
    fetchHospitalsApi().then(setHospitals).catch(console.warn);
  }, []);

  const handleAdjustBed = async (hospId: string, currentAvail: number, delta: number) => {
    const newVal = Math.max(0, currentAvail + delta);
    try {
      const updated = await updateHospitalApi(hospId, { availableBeds: newVal });
      setHospitals((prev) => prev.map((h) => (h._id === hospId ? updated : h)));
    } catch (e) {
      console.warn('Update bed err:', e);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 mb-1">
          <Stethoscope className="w-4 h-4 text-cyan-500" />
          <span>NATIONAL EMERGENCY MEDICAL TRAUMA NETWORK</span>
        </div>
        <h1 className="text-2xl font-black text-white">Hospital Bed & Trauma Portal</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time bed occupancy, ICU surge capacity, and blood reserve tracking.</p>
      </div>

      {/* Hospital Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hospitals.map((hosp) => (
          <div key={hosp._id} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">TRAUMA HUB</span>
                <h3 className="font-bold text-lg text-white mt-0.5">{hosp.name}</h3>
                <div className="text-xs text-slate-400 mt-1">📍 {hosp.location?.address}</div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full">
                {hosp.status}
              </span>
            </div>

            {/* Bed Counters */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-xs text-slate-400 font-bold block">Available General Beds</span>
                <div className="text-3xl font-black text-white">{hosp.availableBeds} / {hosp.totalBeds}</div>
                <div className="flex justify-center gap-2 pt-1">
                  <button
                    onClick={() => handleAdjustBed(hosp._id, hosp.availableBeds, -1)}
                    className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-700"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleAdjustBed(hosp._id, hosp.availableBeds, 1)}
                    className="p-1.5 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 rounded-lg border border-cyan-500/40"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-xs text-slate-400 font-bold block">ICU Trauma Surge Beds</span>
                <div className="text-3xl font-black text-cyan-400">{hosp.icuBedsAvailable} / {hosp.icuBedsTotal}</div>
                <div className="text-[10px] text-slate-500">{hosp.doctorsOnDuty} Doctors On Duty</div>
              </div>
            </div>

            {/* Blood Bank Reserves */}
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <span className="font-bold text-red-400 block">Blood Reserve Status:</span>
              <div className="grid grid-cols-5 gap-2 text-center">
                <div className="bg-slate-900 p-2 rounded-xl border border-red-500/30">
                  <div className="text-[10px] text-slate-400">O-</div>
                  <div className="font-bold text-red-400">{hosp.bloodBankStatus?.oNegative || 12} Pints</div>
                </div>
                <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">O+</div>
                  <div className="font-bold text-white">{hosp.bloodBankStatus?.oPositive || 45} Pints</div>
                </div>
                <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">A+</div>
                  <div className="font-bold text-white">{hosp.bloodBankStatus?.aPositive || 30} Pints</div>
                </div>
                <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">B+</div>
                  <div className="font-bold text-white">{hosp.bloodBankStatus?.bPositive || 25} Pints</div>
                </div>
                <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">AB+</div>
                  <div className="font-bold text-white">{hosp.bloodBankStatus?.abPositive || 10} Pints</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
