import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import {
  LayoutDashboard,
  MapPin,
  Sparkles,
  AlertTriangle,
  MessageSquare,
  PackageCheck,
  TrendingUp,
  HeartHandshake,
  Stethoscope,
  Shield,
  FileSpreadsheet,
  Settings,
  Flame,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const role = user?.role || 'Government Admin';

  const navItems = [
    { label: 'Command Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Live Incident Map', path: '/map', icon: MapPin, badge: 'LIVE' },
    { label: 'AI Disaster Detector', path: '/ai-detector', icon: Sparkles, highlight: true },
    { label: 'Report Incident', path: '/report-incident', icon: AlertTriangle },
    { label: 'AI Voice Assistant', path: '/chatbot', icon: MessageSquare },
    { label: 'Resource Inventory', path: '/resources', icon: PackageCheck },
    { label: 'AI Risk Predictions', path: '/ai-predictions', icon: TrendingUp },
  ];

  const portalItems = [
    { label: 'Volunteer Portal', path: '/portal/volunteer', icon: HeartHandshake, roles: ['Volunteer', 'NGO', 'Super Admin', 'Government Admin'] },
    { label: 'Hospital Portal', path: '/portal/hospital', icon: Stethoscope, roles: ['Hospital', 'Super Admin', 'Government Admin'] },
    { label: 'Police & Fire Hub', path: '/portal/first-responders', icon: Shield, roles: ['Police', 'Fire Department', 'Super Admin', 'Government Admin'] },
    { label: 'Admin Management', path: '/admin', icon: Settings, roles: ['Government Admin', 'Super Admin'] },
    { label: 'Analytics & Reports', path: '/reports', icon: FileSpreadsheet },
  ];

  return (
    <aside className="w-64 shrink-0 bg-slate-950/80 border-r border-slate-800/80 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        {/* Navigation Core */}
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">
            Operations & AI
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-red-600/90 text-white shadow-lg shadow-red-950/50 border border-red-500/50'
                        : item.highlight
                        ? 'bg-slate-900/90 text-red-400 hover:bg-slate-900 border border-red-900/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-red-500/20 text-red-400 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border border-red-500/30 animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Portal Views */}
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">
            Multi-Role Portals
          </div>
          <nav className="space-y-1">
            {portalItems
              .filter((item) => !item.roles || item.roles.includes(role))
              .map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
          </nav>
        </div>
      </div>

      {/* Footer System Card */}
      <div className="p-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="font-bold text-slate-200">System Status: Optimal</span>
        </div>
        <p className="text-[11px] text-slate-500">
          Gemini AI Engine & Socket.io nodes fully operational.
        </p>
      </div>
    </aside>
  );
};
