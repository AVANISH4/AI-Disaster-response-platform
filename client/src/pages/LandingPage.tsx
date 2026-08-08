import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GlobeCanvas } from '../components/GlobeCanvas';
import {
  Shield,
  Sparkles,
  Radio,
  MapPin,
  AlertTriangle,
  Activity,
  HeartHandshake,
  ArrowRight,
  PhoneCall,
  Users,
  CheckCircle2,
  FileSpreadsheet,
  ChevronDown,
  Building2,
  Flame,
  Stethoscope,
  ChevronRight,
  Award,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stats = [
    { label: 'Total Incidents Managed', value: '14,890+', color: 'text-red-400' },
    { label: 'Avg Emergency Response Time', value: '8.4 Mins', color: 'text-emerald-400' },
    { label: 'Lives Saved & Evacuated', value: '128,400+', color: 'text-cyan-400' },
    { label: 'Active Volunteer Network', value: '45,000+', color: 'text-amber-400' },
  ];

  const aiFeatures = [
    {
      title: 'Multi-Modal Vision & Audio Scan',
      desc: 'Instantly identifies floods, fires, collapses, or chemical leaks from photos, videos, or voice reports with 94%+ accuracy.',
      icon: Sparkles,
    },
    {
      title: 'Predictive Disaster Vectoring',
      desc: 'Simulates cyclone landfall trajectories, flood water progression, and wildfire spread rates 72 hours in advance.',
      icon: Activity,
    },
    {
      title: 'Real-Time Socket Mesh Map',
      desc: 'Unified spatial mapping of active emergency calls, available hospital beds, fire trucks, and volunteer locations.',
      icon: MapPin,
    },
    {
      title: 'AI Emergency Voice Assistant',
      desc: 'Provides instant, offline CPR and first-aid instructions, nearest shelter navigation, and multi-language support.',
      icon: Radio,
    },
  ];

  const emergencyNumbers = [
    { label: 'Police & Medical Emergency', number: '911', note: 'Toll-Free 24/7' },
    { label: 'Disaster Management Board', number: '1-800-DISASTER', note: 'National Command' },
    { label: 'Hazmat & Chemical Spill Hotline', number: '1-800-HAZMAT', note: 'Special Response' },
    { label: 'Red Cross Relief Center', number: '1-800-RED-CROSS', note: 'Shelter & Food' },
  ];

  const faqs = [
    {
      q: 'How does RescueSphere AI detect disaster types from photos?',
      a: 'RescueSphere AI uses multi-modal vision neural networks powered by Google Gemini API and local vision heuristics. When a citizen or first responder uploads an image or video, the system scans structural damage, smoke density, water lines, and chemical hazard indicators to instantly compute a severity score (0-100) and actionable response plan.',
    },
    {
      q: 'Can RescueSphere AI operate during offline grid power cuts?',
      a: 'Yes. RescueSphere AI includes Progressive Web App (PWA) offline incident drafting, cached first-aid protocols, local Web Speech TTS, and local vision heuristic engines that synchronize data once internet mesh connectivity is restored.',
    },
    {
      q: 'Which organizations and roles can use the platform?',
      a: 'RescueSphere AI supports 8 distinct user roles: Citizens, Volunteers, Police, Fire Departments, Hospitals, NGOs, Government Admins, and Super Admins—each equipped with custom tactical dashboards.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/80 border border-red-500/40 text-xs font-bold text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span>NEXT-GEN AI DISASTER COMMAND PLATFORM</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              AI-Powered Global <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-amber-500">
                Disaster Response & Rescue
              </span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Enable governments, first responders, hospitals, volunteers, and citizens to detect disasters in real-time, predict risks, allocate emergency resources, and coordinate life-saving operations with artificial intelligence.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/dashboard"
                className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-red-950/60 flex items-center gap-2 transition-all hover:scale-105"
              >
                <span>Launch Live Command Center</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/ai-detector"
                className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4 text-red-400" />
                <span>Try AI Disaster Detector</span>
              </Link>
            </div>

            {/* Quick Badges */}
            <div className="pt-4 flex items-center gap-6 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Socket.io Realtime Sync</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Gemini 1.5 Multi-Modal AI</span>
              </span>
            </div>
          </div>

          {/* 3D Animated Globe Visual */}
          <div className="relative aspect-square max-w-lg mx-auto w-full glass-card rounded-3xl p-4 border border-slate-800/80 shadow-2xl flex items-center justify-center">
            <GlobeCanvas />
          </div>
        </div>
      </section>

      {/* Emergency Statistics Bar */}
      <section className="py-12 bg-slate-900/60 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 glass-card">
              <div className={`text-3xl sm:text-4xl font-black mb-1 ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-red-400">Tactical Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Extreme Emergency Response</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Powered by multi-modal AI vision, real-time spatial mapping, and predictive risk simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {aiFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 glass-card glass-card-hover space-y-4">
                <div className="w-12 h-12 rounded-xl bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-white">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Emergency Hotlines Banner */}
      <section className="py-16 bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-950 border-y border-red-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
                <PhoneCall className="w-7 h-7 text-red-500 animate-bounce" />
                <span>24/7 Global Emergency Toll-Free Hotlines</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">Direct priority access lines for citizens in immediate peril.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
              {emergencyNumbers.map((num, i) => (
                <div key={i} className="bg-slate-950 border border-red-900/50 p-4 rounded-xl text-left">
                  <div className="text-[10px] text-red-400 font-bold uppercase">{num.label}</div>
                  <div className="text-lg font-black text-white">{num.number}</div>
                  <div className="text-[10px] text-slate-500">{num.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-black text-center text-white mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden glass-card">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-5 text-left font-bold text-sm text-slate-200 flex items-center justify-between"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180 text-red-400' : ''}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-xs text-slate-400 border-t border-slate-800/60 pt-3 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/80 bg-slate-950 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-300">
            <Shield className="w-5 h-5 text-red-500" />
            <span>RescueSphere AI Platform &copy; 2026</span>
          </div>
          <div>Built for Governments, Emergency Responders, Hospitals & Citizens worldwide.</div>
        </div>
      </footer>
    </div>
  );
};
