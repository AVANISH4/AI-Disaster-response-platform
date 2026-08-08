import React, { useState } from 'react';
import { Shield, Users, Lock, FileText, CheckCircle2, AlertTriangle, Key } from 'lucide-react';

export const AdminPanelPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'permissions' | 'audit'>('users');

  const mockUsers = [
    { id: 'u1', name: 'Commander Alex Vance', email: 'alex.vance@rescuesphere.ai', role: 'Super Admin', status: 'Active' },
    { id: 'u2', name: 'Dr. Evelyn Reed', email: 'e.reed@stjudehospital.org', role: 'Hospital', status: 'Active' },
    { id: 'u3', name: 'Captain R. Miller', email: 'r.miller@firedepartment.gov', role: 'Fire Department', status: 'Active' },
    { id: 'u4', name: 'Sarah Connor', email: 'sarah.c@rescuesphere.org', role: 'Volunteer', status: 'Active' },
  ];

  const auditLogs = [
    { id: 'l1', action: 'INCIDENT_VERIFIED', user: 'Commander Alex Vance', detail: 'Verified Chemical Tanker Leak incident inc_102', timestamp: '10 mins ago' },
    { id: 'l2', action: 'RESOURCE_ALLOCATED', user: 'Dr. Evelyn Reed', detail: 'Allocated 50 O- Blood units to Trauma Hub Alpha', timestamp: '35 mins ago' },
    { id: 'l3', action: 'SOS_ALERT_BROADCAST', user: 'System Relay Node', detail: 'Dispatched emergency SOS alert to Sector 4', timestamp: '1 hour ago' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-400 mb-1">
          <Shield className="w-4 h-4 text-purple-500" />
          <span>GOVERNMENT SUPER ADMIN CONTROL PANEL</span>
        </div>
        <h1 className="text-2xl font-black text-white">System Admin & Audit Panel</h1>
        <p className="text-xs text-slate-400 mt-1">Manage user access matrix, verify reported incidents, and inspect audit trails.</p>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'users' ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          User Accounts
        </button>
        <button
          onClick={() => setActiveTab('permissions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'permissions' ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          Role Permissions Matrix
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'audit' ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          Security Audit Logs
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span>Registered Platform Users ({mockUsers.length})</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3">User Name</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Assigned Role</th>
                  <th className="p-3">Account Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {mockUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="p-3 font-bold text-white">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">
                      <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="text-emerald-400 font-bold">{u.status}</span>
                    </td>
                    <td className="p-3">
                      <button className="text-xs text-red-400 hover:underline">Edit Permissions</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Role-Based Access Control Matrix</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="font-bold text-white block">Government & Super Admin</span>
              <p className="text-slate-400 text-[11px]">Full access to all incident dispatches, audit logs, prediction models, and user role management.</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="font-bold text-white block">First Responders (Police / Fire / Hospital)</span>
              <p className="text-slate-400 text-[11px]">Access to unit dispatching, live spatial mapping, bed capacity updates, and aerial drone feeds.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Immutable System Audit Trail</span>
          </h3>

          <div className="space-y-2 text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-red-400">{log.action}</span>
                  <div className="text-slate-300 mt-0.5">{log.detail}</div>
                  <div className="text-[10px] text-slate-500">By {log.user}</div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
