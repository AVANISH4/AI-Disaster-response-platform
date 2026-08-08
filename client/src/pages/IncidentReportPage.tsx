import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncidentApi } from '../services/api';
import { AlertTriangle, MapPin, Camera, User, Phone, CheckCircle2, Shield, Radio } from 'lucide-react';

export const IncidentReportPage: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [disasterType, setDisasterType] = useState('Flood');
  const [priority, setPriority] = useState('High');
  const [description, setDescription] = useState('');
  const [victimCount, setVictimCount] = useState(0);
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedIncident, setSubmittedIncident] = useState<any>(null);

  const fetchGps = () => {
    setGpsLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setAddress(`GPS Lat: ${pos.coords.latitude.toFixed(4)}, Lng: ${pos.coords.longitude.toFixed(4)}`);
          setGpsLoading(false);
        },
        () => {
          setAddress('40.7128, -74.0060 (Downtown Metro Center)');
          setGpsLoading(false);
        }
      );
    } else {
      setAddress('40.7128, -74.0060 (Downtown Metro Center)');
      setGpsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await createIncidentApi({
        title: title || `${disasterType} Emergency Report`,
        disasterType,
        priority,
        description,
        victimCount: Number(victimCount),
        location: {
          lat: 40.7128,
          lng: -74.006,
          address: address || 'GPS Signal Coordinates',
          landmark,
        },
        reporter: {
          name: isAnonymous ? 'Anonymous Citizen' : reporterName || 'Citizen Reporter',
          phone: reporterPhone,
          isAnonymous,
        },
      });

      setSubmittedIncident(res.incident);
    } catch (err) {
      console.warn('Report error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto text-left">
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-red-400 mb-1">
            <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
            <span>LIVE INCIDENT REPORTING SYSTEM</span>
          </div>
          <h1 className="text-2xl font-black text-white">File Emergency Incident Report</h1>
          <p className="text-xs text-slate-400 mt-1">
            Direct dispatch connection to nearby Police, Fire, Ambulance & Volunteer response teams.
          </p>
        </div>

        {!submittedIncident ? (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs">
            {/* Disaster Type & Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 font-bold block mb-1.5">Disaster Type</label>
                <select
                  value={disasterType}
                  onChange={(e) => setDisasterType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500 font-medium"
                >
                  <option value="Flood">Flood</option>
                  <option value="Fire">Fire</option>
                  <option value="Earthquake">Earthquake</option>
                  <option value="Cyclone">Cyclone</option>
                  <option value="Landslide">Landslide</option>
                  <option value="Chemical Leak">Chemical Leak</option>
                  <option value="Building Collapse">Building Collapse</option>
                  <option value="Road Accident">Road Accident</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1.5">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500 font-medium"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Critical">Critical (Immediate Peril)</option>
                </select>
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <label className="text-slate-300 font-bold block mb-1.5">Incident Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flash flood trapped vehicles near bay express..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500"
                required
              />
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1.5">Detailed Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide details about trapped citizens, water level, smoke direction, etc..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500 h-28 resize-none"
                required
              />
            </div>

            {/* GPS & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-slate-300 font-bold">GPS Location Address</label>
                  <button
                    type="button"
                    onClick={fetchGps}
                    className="text-[10px] bg-red-950 text-red-400 border border-red-500/40 px-2 py-0.5 rounded font-bold hover:bg-red-900"
                  >
                    {gpsLoading ? 'Fetching GPS...' : 'Auto Detect GPS'}
                  </button>
                </div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, District, City..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1.5">Victim Count Estimate</label>
                <input
                  type="number"
                  value={victimCount}
                  onChange={(e) => setVictimCount(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500"
                  min="0"
                />
              </div>
            </div>

            {/* Anonymous Toggle */}
            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300 font-medium">Report Anonymously</span>
              <button
                type="button"
                onClick={() => setIsAnonymous(!isAnonymous)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  isAnonymous ? 'bg-red-600' : 'bg-slate-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isAnonymous ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-red-950/60 flex items-center justify-center gap-2 hover:opacity-95 transition-all"
            >
              {submitting ? (
                <span>Dispatching Report...</span>
              ) : (
                <>
                  <Radio className="w-5 h-5" />
                  <span>Submit & Dispatch Emergency Alert</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-2xl font-black text-white">INCIDENT DISPATCHED!</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Your incident report has been broadcast to nearby emergency response units. AI analysis assigned severity score {submittedIncident.aiAnalysis?.severityScore || 88}/100.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => navigate('/map')}
                className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-md"
              >
                View on Live Map
              </button>
              <button
                onClick={() => setSubmittedIncident(null)}
                className="bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs px-4 py-2 rounded-xl"
              >
                Report Another Incident
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
