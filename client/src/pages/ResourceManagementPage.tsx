import React, { useState, useEffect } from 'react';
import { fetchResourcesApi, addResourceApi } from '../services/api';
import { socketService } from '../services/socket';
import { ResourceItem } from '../types';
import { PackageCheck, AlertCircle, Plus, Filter, CheckCircle2, TrendingDown, Building2 } from 'lucide-react';

export const ResourceManagementPage: React.FC = () => {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<any>('Water');
  const [quantity, setQuantity] = useState(1000);
  const [unit, setUnit] = useState('Liters');
  const [minThreshold, setMinThreshold] = useState(500);

  useEffect(() => {
    loadResources();
    socketService.subscribe('resource:updated', (updRes: ResourceItem) => {
      setResources((prev) => {
        const idx = prev.findIndex((r) => r._id === updRes._id);
        if (idx !== -1) {
          const newArr = [...prev];
          newArr[idx] = updRes;
          return newArr;
        }
        return [updRes, ...prev];
      });
    });

    return () => {
      socketService.unsubscribe('resource:updated');
    };
  }, []);

  const loadResources = async () => {
    try {
      const res = await fetchResourcesApi();
      setResources(res);
    } catch (e) {
      console.warn('Resource load error:', e);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newRes = await addResourceApi({
        name: name || `${category} Emergency Supply`,
        category,
        quantity: Number(quantity),
        unit,
        minThreshold: Number(minThreshold),
        location: { name: 'Central Warehouse Hub A', lat: 40.72, lng: -73.98 },
        supplier: 'Red Cross Relief Logistics',
      });
      setResources((prev) => [newRes, ...prev]);
      setShowAddModal(false);
    } catch (e) {
      console.warn('Add resource error:', e);
    }
  };

  const criticalItems = resources.filter((r) => r.status === 'Low' || r.status === 'Critical');

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-red-500" />
            <span>Emergency Resource & Relief Inventory</span>
          </h1>
          <p className="text-xs text-slate-400">Track and distribute essential food, water, medical, and power supplies.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-red-950/50 flex items-center gap-1.5 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Stock Item</span>
        </button>
      </div>

      {/* Critical Stock Alert Banner */}
      {criticalItems.length > 0 && (
        <div className="bg-red-950/80 border border-red-500/50 rounded-2xl p-4 flex items-center justify-between gap-4 glow-red">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-400 shrink-0 animate-bounce" />
            <div className="text-xs">
              <div className="font-bold text-white">LOW STOCK ALERTS DETECTED ({criticalItems.length} ITEMS)</div>
              <div className="text-red-300">
                {criticalItems.map((c) => `${c.name} (${c.quantity} ${c.unit})`).join(', ')}
              </div>
            </div>
          </div>
          <button className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow whitespace-nowrap">
            Auto-Request Supply
          </button>
        </div>
      )}

      {/* Resource Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((item) => {
          const pct = Math.min(100, Math.round((item.quantity / (item.minThreshold * 2)) * 100));
          return (
            <div key={item._id} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 glass-card space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.category}</span>
                  <h3 className="font-bold text-base text-white mt-0.5">{item.name}</h3>
                </div>
                <span
                  className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                    item.status === 'Surplus'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : item.status === 'Low' || item.status === 'Critical'
                      ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
                      : 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300 font-bold">
                  <span>Current Stock</span>
                  <span className="text-white text-sm">{item.quantity?.toLocaleString()} {item.unit}</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all ${
                      item.status === 'Critical' || item.status === 'Low' ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Min Threshold: {item.minThreshold}</span>
                  <span>Supplier: {item.supplier}</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 border-t border-slate-800/60 pt-2 flex items-center justify-between">
                <span>📍 {item.location?.name || 'Warehouse Alpha'}</span>
                <button className="text-red-400 font-bold hover:underline">Distribute</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Stock Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-md w-full glass-panel shadow-2xl space-y-4">
            <h3 className="font-bold text-base text-white">Add New Stock Supply</h3>
            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Item Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Clean Drinking Water Containers"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200"
                  >
                    <option value="Water">Water</option>
                    <option value="Food">Food</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Blood Units">Blood Units</option>
                    <option value="Blankets">Blankets</option>
                    <option value="Tents">Tents</option>
                    <option value="Generators">Generators</option>
                    <option value="Fuel">Fuel</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Unit</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="Liters, Packs, Units..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Min Threshold</label>
                  <input
                    type="number"
                    value={minThreshold}
                    onChange={(e) => setMinThreshold(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white rounded-xl font-bold shadow-md shadow-red-950/50"
                >
                  Save Stock Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
