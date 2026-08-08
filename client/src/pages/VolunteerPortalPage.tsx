import React, { useState, useEffect } from 'react';
import { fetchVolunteersApi } from '../services/api';
import { VolunteerData } from '../types';
import { QRRescueCard } from '../components/QRRescueCard';
import { HeartHandshake, Award, CheckCircle2, ShieldCheck, MapPin, Star, UserCheck, Activity } from 'lucide-react';

export const VolunteerPortalPage: React.FC = () => {
  const [volunteers, setVolunteers] = useState<VolunteerData[]>([]);
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    fetchVolunteersApi().then(setVolunteers).catch(console.warn);
  }, []);

  const missions = [
    { id: 'm1', title: 'Swift Water Evacuation - Sector 4', location: '7th Avenue Riverbed', priority: 'Critical', status: 'In Progress' },
    { id: 'm2', title: 'Sandbag Barrier Construction', location: 'Marina Harbor Gate', priority: 'High', status: 'Assigned' },
    { id: 'm3', title: 'First Aid Triage Station #2', location: 'Metro Arena Shelter', priority: 'Medium', status: 'Completed' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
            <HeartHandshake className="w-4 h-4 text-emerald-500" />
            <span>HERO VOLUNTEER CORPS PORTAL</span>
          </div>
          <h1 className="text-2xl font-black text-white">Volunteer Command Hub</h1>
        </div>

        {/* Availability Switch */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl">
          <span className="text-xs font-bold text-slate-300">Duty Readiness:</span>
          <button
            onClick={() => setIsAvailable(!isAvailable)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${
              isAvailable
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`}></span>
            <span>{isAvailable ? 'AVAILABLE FOR DISPATCH' : 'OFF DUTY'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Missions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Missions */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-500" />
              <span>Assigned Emergency Missions</span>
            </h3>

            <div className="space-y-3">
              {missions.map((m) => (
                <div key={m.id} className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                        m.priority === 'Critical'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      }`}
                    >
                      {m.priority}
                    </span>
                    <h4 className="font-bold text-sm text-white mt-1">{m.title}</h4>
                    <div className="text-xs text-slate-400">📍 {m.location}</div>
                  </div>
                  <button className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow">
                    Check In
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteer Leaderboard */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>RescueSphere Hero Leaderboard</span>
            </h3>

            <div className="space-y-3">
              {volunteers.map((vol, idx) => (
                <div key={vol._id} className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-black text-amber-400 w-5 text-center">#{idx + 1}</span>
                    <div>
                      <div className="font-bold text-slate-200">{vol.name}</div>
                      <div className="text-[10px] text-slate-500">{vol.skills?.join(', ')}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded">
                      {vol.badgeLevel}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-0.5">{vol.completedMissions} Missions Completed</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Citizen Rescue Card */}
        <div>
          <QRRescueCard />
        </div>
      </div>
    </div>
  );
};
