import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setRole } from '../store/slices/authSlice';
import { UserRole } from '../types';
import { Shield, User, HeartHandshake, ShieldAlert, Flame, Stethoscope, Building2, Crown } from 'lucide-react';

const roles: Array<{ name: UserRole; icon: any; color: string }> = [
  { name: 'Citizen', icon: User, color: 'hover:border-blue-500' },
  { name: 'Volunteer', icon: HeartHandshake, color: 'hover:border-emerald-500' },
  { name: 'Police', icon: Shield, color: 'hover:border-indigo-500' },
  { name: 'Fire Department', icon: Flame, color: 'hover:border-orange-500' },
  { name: 'Hospital', icon: Stethoscope, color: 'hover:border-cyan-500' },
  { name: 'NGO', icon: Building2, color: 'hover:border-amber-500' },
  { name: 'Government Admin', icon: ShieldAlert, color: 'hover:border-red-500' },
  { name: 'Super Admin', icon: Crown, color: 'hover:border-purple-500' },
];

export const RoleSwitcher: React.FC = () => {
  const dispatch = useDispatch();
  const currentRole = useSelector((state: RootState) => state.auth.user?.role || 'Government Admin');

  return (
    <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2 text-xs flex items-center justify-between overflow-x-auto gap-3 glass-panel">
      <div className="flex items-center gap-2 text-slate-400 shrink-0 font-medium">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>RESCUESPHERE DEMO MODE:</span>
      </div>
      <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = currentRole === r.name;
          return (
            <button
              key={r.name}
              onClick={() => dispatch(setRole(r.name))}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all text-xs font-semibold whitespace-nowrap ${
                isActive
                  ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-900/40'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700/60 hover:bg-slate-700/80 ' + r.color
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{r.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
