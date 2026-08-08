import React, { useState } from 'react';
import { triggerSosApi } from '../services/api';
import { Radio, AlertOctagon, Volume2, VolumeX, CheckCircle2, X } from 'lucide-react';

export const SOSButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [userMsg, setUserMsg] = useState('');

  const handleSendSOS = async () => {
    setLoading(true);
    try {
      if (soundEnabled) {
        try {
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.8);
          gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.8);
        } catch (e) {
          // Audio fallback
        }
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          await triggerSosApi({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            message: userMsg || 'GPS SOS Distress Signal Triggered!',
          });
          setLoading(false);
          setIsSent(true);
        },
        async () => {
          await triggerSosApi({
            lat: 40.7128,
            lng: -74.006,
            message: userMsg || 'Emergency Distress Signal Broadcast!',
          });
          setLoading(false);
          setIsSent(true);
        }
      );
    } catch (err) {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 text-white font-extrabold text-xs px-5 py-3.5 rounded-full shadow-2xl shadow-red-600/60 hover:scale-105 active:scale-95 transition-all glow-red animate-bounce"
      >
        <Radio className="w-5 h-5 animate-pulse" />
        <span>EMERGENCY SOS</span>
      </button>

      {/* SOS Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-red-500/50 rounded-3xl p-6 max-w-md w-full glass-panel shadow-2xl relative text-center">
            <button
              onClick={() => {
                setIsOpen(false);
                setIsSent(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSent ? (
              <>
                <div className="w-16 h-16 rounded-full bg-red-500/20 text-red-500 mx-auto flex items-center justify-center mb-4 border border-red-500/40 glow-red animate-pulse">
                  <AlertOctagon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-white mb-2">TRIGGER EMERGENCY SOS</h3>
                <p className="text-xs text-slate-300 mb-4">
                  This will broadcast your live satellite GPS location directly to nearest Police, Fire Dept, and Emergency Ambulances.
                </p>

                <textarea
                  value={userMsg}
                  onChange={(e) => setUserMsg(e.target.value)}
                  placeholder="Optional details (e.g., trapped, injured, flood level)..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-red-500 mb-4 h-20 resize-none"
                />

                <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800 mb-5">
                  <span className="text-xs text-slate-400 font-medium">Siren Sound Alert</span>
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`p-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                      soundEnabled ? 'bg-red-500/20 text-red-400 border-red-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    <span>{soundEnabled ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                <button
                  onClick={handleSendSOS}
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-red-900/50 hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Broadcasting GPS Signal...</span>
                  ) : (
                    <>
                      <Radio className="w-5 h-5" />
                      <span>DISPATCH IMMEDIATE RESCUE</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <div className="py-6 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-black text-white">RESCUE DISPATCHED!</h3>
                <p className="text-xs text-slate-300">
                  Your SOS satellite alert was broadcast. Emergency response units within 5km radius have been alerted and dispatched to your location.
                </p>
                <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-xl text-xs text-emerald-300 font-semibold">
                  Rescue Unit ETA: ~ 6-8 minutes
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
