import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchIncidents, fetchReportsSummaryApi, fetchHospitalsApi, fetchResourcesApi } from '../services/api';
import { socketService } from '../services/socket';
import { Incident } from '../types';
import { DroneDashboardModal } from '../components/DroneDashboardModal';
import {
  AlertTriangle,
  Activity,
  HeartHandshake,
  Stethoscope,
  Radio,
  Eye,
  CheckCircle2,
  TrendingUp,
  Clock,
  Building2,
  Flame,
  Shield,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export const DashboardPage: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);
  const [selectedDroneIncident, setSelectedDroneIncident] = useState<string | null>(null);

  useEffect(() => {
    loadData();

    socketService.subscribe('incident:created', (newInc: Incident) => {
      setIncidents((prev) => [newInc, ...prev]);
    });
    socketService.subscribe('incident:updated', (updInc: Incident) => {
      setIncidents((prev) => prev.map((i) => (i._id === updInc._id ? updInc : i)));
    });

    return () => {
      socketService.unsubscribe('incident:created');
      socketService.unsubscribe('incident:updated');
    };
  }, []);

  const loadData = async () => {
    try {
      const [incData, sumData, hospData, resData] = await Promise.all([
        fetchIncidents(),
        fetchReportsSummaryApi(),
        fetchHospitalsApi(),
        fetchResourcesApi(),
      ]);
      setIncidents(incData);
      setSummary(sumData);
      setHospitals(hospData);
      setResources(resData);
    } catch (e) {
      console.warn('Dashboard load error:', e);
    }
  };

  const trendChartData = [
    { time: '00:00', incidents: 4, resolved: 3 },
    { time: '04:00', incidents: 2, resolved: 2 },
    { time: '08:00', incidents: 9, resolved: 7 },
    { time: '12:00', incidents: 18, resolved: 14 },
    { time: '16:00', incidents: 14, resolved: 11 },
    { time: '20:00', incidents: 8, resolved: 6 },
  ];

  const typeData = [
    { name: 'Flood', count: 18 },
    { name: 'Fire', count: 12 },
    { name: 'Quake', count: 9 },
    { name: 'Chem Spill', count: 5 },
    { name: 'Cyclone', count: 7 },
  ];

  const pieColors = ['#ef4444', '#f97316', '#3b82f6', '#10b981', '#a855f7'];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-red-400 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span>REALTIME DISASTER OPERATIONS COMMAND</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Global Command Dashboard</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/report-incident"
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-red-950/50 flex items-center gap-1.5 transition-all"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Report New Incident</span>
          </Link>
          <button
            onClick={() => setSelectedDroneIncident('Downtown Urban Flood Sector')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>Tactical Drone Feed</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-red-900/40 rounded-2xl p-4 glass-card">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Active Incidents</span>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-3xl font-black text-white">{incidents.length || 4}</div>
          <div className="text-[10px] text-red-400 font-semibold mt-1">2 Critical Priority Cases</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 glass-card">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Avg Response Speed</span>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">8.4m</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-1">12% Faster than target</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 glass-card">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Available Hospital Beds</span>
            <Stethoscope className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-cyan-400">80 / 700</div>
          <div className="text-[10px] text-slate-400 font-semibold mt-1">17 ICU Surge Beds Free</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 glass-card">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>On-Duty Volunteers</span>
            <HeartHandshake className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-amber-400">3,420</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-1">94% Response Readiness</div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 glass-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-red-500" />
              <span>24-Hour Emergency Incident & Resolution Frequency</span>
            </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendChartData}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="incidents" stroke="#ef4444" fillOpacity={1} fill="url(#colorInc)" />
                <Area type="monotone" dataKey="resolved" stroke="#10b981" fillOpacity={1} fill="url(#colorRes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Disaster Type Bar Chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 glass-card space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>Incidents Breakdown</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Today's Active Incidents Feed */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 glass-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-extrabold text-base text-white flex items-center gap-2">
            <Radio className="w-5 h-5 text-red-500 animate-pulse" />
            <span>Live Incident Stream Feed</span>
          </h3>
          <Link to="/map" className="text-xs font-bold text-red-400 hover:underline flex items-center gap-1">
            <span>Open Spatial Map</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incidents.map((inc) => (
            <div key={inc._id} className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl space-y-3 hover:border-red-500/40 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                      inc.priority === 'Critical'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}
                  >
                    {inc.priority} Priority
                  </span>
                  <h4 className="font-bold text-sm text-white mt-1">{inc.title}</h4>
                </div>
                <button
                  onClick={() => setSelectedDroneIncident(inc.title)}
                  className="text-xs bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-950 px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Drone</span>
                </button>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2">{inc.description}</p>

              <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/60 pt-2">
                <span>📍 {inc.location.address}</span>
                <span>Victims: {inc.victimCount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drone Feed Modal */}
      {selectedDroneIncident && (
        <DroneDashboardModal
          incidentTitle={selectedDroneIncident}
          onClose={() => setSelectedDroneIncident(null)}
        />
      )}
    </div>
  );
};
