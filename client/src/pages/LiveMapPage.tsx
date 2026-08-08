import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import { fetchIncidents, fetchHospitalsApi, fetchSheltersApi } from '../services/api';
import { socketService } from '../services/socket';
import { Incident } from '../types';
import { MapPin, Layers, Search, Shield, Stethoscope, Flame, Building2, CheckCircle2, Navigation, AlertTriangle } from 'lucide-react';

// Custom Leaflet Icons using SVG Data URIs
const createCustomIcon = (color: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="32" height="32"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`;
  return L.icon({
    iconUrl: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const incidentIcon = createCustomIcon('#ef4444');
const hospitalIcon = createCustomIcon('#06b6d4');
const shelterIcon = createCustomIcon('#10b981');
const policeIcon = createCustomIcon('#6366f1');
const fireIcon = createCustomIcon('#f97316');

export const LiveMapPage: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [shelters, setShelters] = useState<any[]>([]);
  const [activeLayers, setActiveLayers] = useState({
    incidents: true,
    hospitals: true,
    shelters: true,
    police: true,
    fire: true,
  });
  const [tileMode, setTileMode] = useState<'dark' | 'satellite'>('dark');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadMapEntities();

    socketService.subscribe('incident:created', (newInc: Incident) => {
      setIncidents((prev) => [newInc, ...prev]);
    });

    return () => {
      socketService.unsubscribe('incident:created');
    };
  }, []);

  const loadMapEntities = async () => {
    try {
      const [incData, hospData, shData] = await Promise.all([
        fetchIncidents(),
        fetchHospitalsApi(),
        fetchSheltersApi(),
      ]);
      setIncidents(incData);
      setHospitals(hospData);
      setShelters(shData);
    } catch (e) {
      console.warn('Map data load error:', e);
    }
  };

  const darkTile = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
  const satelliteTile = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 text-left">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-red-500" />
            <span>Live Incident & Response Spatial Map</span>
          </h1>
          <p className="text-xs text-slate-400">Real-time GPS coordinate layers across Metro City Emergency Sector.</p>
        </div>

        {/* Tile Layer & Filters */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTileMode(tileMode === 'dark' ? 'satellite' : 'dark')}
            className="bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>{tileMode === 'dark' ? 'Satellite View' : 'Dark Mode View'}</span>
          </button>
        </div>
      </div>

      {/* Layers Toggle Pills */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          onClick={() => setActiveLayers({ ...activeLayers, incidents: !activeLayers.incidents })}
          className={`px-3 py-1.5 rounded-full border font-bold flex items-center gap-1.5 ${
            activeLayers.incidents ? 'bg-red-950 text-red-400 border-red-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <span>Incidents ({incidents.length})</span>
        </button>

        <button
          onClick={() => setActiveLayers({ ...activeLayers, hospitals: !activeLayers.hospitals })}
          className={`px-3 py-1.5 rounded-full border font-bold flex items-center gap-1.5 ${
            activeLayers.hospitals ? 'bg-cyan-950 text-cyan-400 border-cyan-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
          <span>Hospitals ({hospitals.length})</span>
        </button>

        <button
          onClick={() => setActiveLayers({ ...activeLayers, shelters: !activeLayers.shelters })}
          className={`px-3 py-1.5 rounded-full border font-bold flex items-center gap-1.5 ${
            activeLayers.shelters ? 'bg-emerald-950 text-emerald-400 border-emerald-500/50' : 'bg-slate-900 text-slate-500 border-slate-800'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Shelters ({shelters.length})</span>
        </button>
      </div>

      {/* Leaflet Map Box */}
      <div className="h-[550px] w-full rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
        <MapContainer center={[40.725, -73.98]} zoom={12} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url={tileMode === 'dark' ? darkTile : satelliteTile}
          />

          {/* Incidents Layer */}
          {activeLayers.incidents &&
            incidents.map((inc) => (
              <React.Fragment key={inc._id}>
                <Marker position={[inc.location.lat, inc.location.lng]} icon={incidentIcon}>
                  <Popup>
                    <div className="p-2 space-y-2 text-left min-w-[200px]">
                      <div className="text-[10px] font-extrabold text-red-400 uppercase">{inc.disasterType} EMERGENCY</div>
                      <div className="font-bold text-sm text-slate-100">{inc.title}</div>
                      <p className="text-xs text-slate-300">{inc.description}</p>
                      <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-1">
                        📍 {inc.location.address}
                      </div>
                    </div>
                  </Popup>
                </Marker>
                {inc.priority === 'Critical' && (
                  <Circle
                    center={[inc.location.lat, inc.location.lng]}
                    radius={1500}
                    pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.2 }}
                  />
                )}
              </React.Fragment>
            ))}

          {/* Hospitals Layer */}
          {activeLayers.hospitals &&
            hospitals.map((h) => (
              <Marker key={h._id} position={[h.location.lat, h.location.lng]} icon={hospitalIcon}>
                <Popup>
                  <div className="p-2 space-y-1.5 text-left min-w-[200px]">
                    <div className="text-[10px] font-extrabold text-cyan-400 uppercase">HOSPITAL TRAUMA HUB</div>
                    <div className="font-bold text-sm text-slate-100">{h.name}</div>
                    <div className="text-xs text-slate-300">
                      Free Beds: <strong className="text-cyan-400">{h.availableBeds}</strong> / {h.totalBeds}
                    </div>
                    <div className="text-xs text-slate-300">
                      ICU Beds: <strong className="text-cyan-400">{h.icuBedsAvailable}</strong> / {h.icuBedsTotal}
                    </div>
                    <a href={`tel:${h.phone}`} className="text-[11px] text-cyan-400 font-bold hover:underline block pt-1">
                      Call {h.phone}
                    </a>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Shelters Layer */}
          {activeLayers.shelters &&
            shelters.map((s) => (
              <Marker key={s._id} position={[s.location.lat, s.location.lng]} icon={shelterIcon}>
                <Popup>
                  <div className="p-2 space-y-1.5 text-left min-w-[200px]">
                    <div className="text-[10px] font-extrabold text-emerald-400 uppercase">EVACUATION RELIEF SHELTER</div>
                    <div className="font-bold text-sm text-slate-100">{s.name}</div>
                    <div className="text-xs text-slate-300">
                      Occupancy: <strong className="text-emerald-400">{s.currentOccupancy}</strong> / {s.totalCapacity}
                    </div>
                    <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-1">
                      📍 {s.location.address}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </div>
    </div>
  );
};
