import React, { useState } from 'react';
import { Shield, QrCode, Download, Heart, AlertCircle } from 'lucide-react';

export const QRRescueCard: React.FC = () => {
  const [bloodType, setBloodType] = useState('O-Negative');
  const [allergies, setAllergies] = useState('Penicillin');
  const [emergencyContact, setEmergencyContact] = useState('+1 (555) 987-6543');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 glass-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-white">RESCUESPHERE CITIZEN SAFETY ID</h3>
            <p className="text-[10px] text-slate-400">Offline Scannable QR Emergency Medical Card</p>
          </div>
        </div>
        <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px] font-bold">
          VERIFIED CITIZEN
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* QR Code Canvas Visual Mock */}
        <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center text-slate-900 shadow-inner">
          <div className="w-32 h-32 bg-slate-900 rounded-xl p-2 flex items-center justify-center relative">
            <QrCode className="w-full h-full text-white" />
            <div className="absolute w-6 h-6 bg-red-600 rounded-md flex items-center justify-center text-white">
              <Shield className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-[10px] font-mono text-slate-600 mt-2">ID: RS-89201-GLOBAL</p>
        </div>

        {/* Medical Info Fields */}
        <div className="space-y-3 text-xs">
          <div>
            <label className="text-slate-400 font-medium block mb-1">Blood Type</label>
            <input
              type="text"
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="text-slate-400 font-medium block mb-1">Medical Conditions / Allergies</label>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="text-slate-400 font-medium block mb-1">Emergency Kin Hotline</label>
            <input
              type="text"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-red-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
