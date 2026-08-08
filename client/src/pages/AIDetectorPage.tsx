import React, { useState } from 'react';
import { analyzeMediaApi } from '../services/api';
import { Sparkles, Upload, Camera, FileAudio, FileVideo, Shield, AlertTriangle, CheckCircle2, ArrowRight, Activity, PackageCheck, Eye } from 'lucide-react';

export const AIDetectorPage: React.FC = () => {
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const sampleScenarios = [
    { title: 'Downtown Urban Flood', text: 'Rapid rising river flood waters submerged roads up to car windshield height in downtown district 4.' },
    { title: 'Chemical Tanker Leak', text: 'Toxic ammonia gas plume venting from ruptured industrial refinery storage tank.' },
    { title: 'Earthquake Structure Rupture', text: 'Magnitude 6.2 seismic tremor collapsed 2 masonry overpass bridges and fractured gas mains.' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const result = await analyzeMediaApi(
        description || 'Emergency disaster media photo uploaded for AI assessment.',
        selectedFile || undefined
      );
      setAnalysisResult(result);
    } catch (e) {
      console.warn('AI analysis error:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-red-400 mb-1">
          <Sparkles className="w-4 h-4 text-red-500 animate-spin-slow" />
          <span>GEMINI 1.5 & COMPUTER VISION DISASTER EVALUATOR</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">AI Disaster Detector</h1>
        <p className="text-xs text-slate-400 mt-1">
          Upload photo, video, or audio description of an incident. Our neural network computes severity, affected boundaries, and tactical action plans.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Input Column */}
        <div className="space-y-6">
          {/* File Drag and Drop Box */}
          <div className="bg-slate-900/80 border-2 border-dashed border-slate-700 hover:border-red-500 rounded-3xl p-6 glass-card text-center transition-all relative">
            <input
              type="file"
              accept="image/*,video/*,audio/*"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            {previewUrl ? (
              <div className="relative rounded-2xl overflow-hidden max-h-56 mx-auto border border-slate-800 shadow-xl">
                <img src={previewUrl} alt="Disaster Preview" className="w-full h-full object-cover" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                    setPreviewUrl(null);
                  }}
                  className="absolute top-2 right-2 bg-slate-950/80 text-red-400 p-1.5 rounded-lg text-xs font-bold"
                >
                  Change Media
                </button>
              </div>
            ) : (
              <div className="py-8 space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-red-600/20 text-red-500 mx-auto flex items-center justify-center border border-red-500/30">
                  <Upload className="w-7 h-7" />
                </div>
                <div className="font-bold text-sm text-white">Upload Disaster Photo, Video, or Audio</div>
                <p className="text-xs text-slate-400">Drag & drop files or click to browse (PNG, JPG, MP4, MP3)</p>
              </div>
            )}
          </div>

          {/* Description Textarea */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 glass-card space-y-3">
            <label className="text-xs font-bold text-slate-300 block">Incident Context & Observations</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you see or hear (e.g., flash flood water rising, smoke, structural cracks)..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-red-500 h-28 resize-none"
            />

            {/* Preset Demo Buttons */}
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1.5">Try Sample Scenarios:</span>
              <div className="flex flex-wrap gap-2">
                {sampleScenarios.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setDescription(s.text)}
                    className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-lg transition-all"
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-red-950/60 flex items-center justify-center gap-2 hover:opacity-95 transition-all mt-4"
            >
              {loading ? (
                <span>Scanning Neural Vision Patterns...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Execute AI Disaster Scan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output Column */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 glass-card space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-500" />
              <span>AI Multi-Modal Assessment Report</span>
            </h3>
            {analysisResult && (
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-extrabold px-2 py-0.5 rounded">
                Confidence Score: {analysisResult.confidenceScore}%
              </span>
            )}
          </div>

          {analysisResult ? (
            <div className="space-y-6">
              {/* Type and Severity Banner */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 border border-red-500/40 rounded-2xl p-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Identified Disaster Type</span>
                  <div className="text-xl font-black text-white">{analysisResult.disasterType}</div>
                </div>

                <div className="bg-slate-950 border border-red-500/40 rounded-2xl p-4 glow-red">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Severity Score</span>
                  <div className="text-2xl font-black text-red-400">{analysisResult.severityScore} / 100</div>
                </div>
              </div>

              {/* Summary Box */}
              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-red-400 block mb-1">AI Executive Tactical Summary:</span>
                {analysisResult.aiSummary}
              </div>

              {/* Area & Damage */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-1">Est. Affected Radius</span>
                  <span className="font-bold text-white text-base">{analysisResult.affectedAreaKm2} sq km</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-1">Est. Structural Damage</span>
                  <span className="font-bold text-amber-400 text-base">${analysisResult.estimatedDamageUSD?.toLocaleString()} USD</span>
                </div>
              </div>

              {/* Recommended Action Checklist */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-white block">Recommended Tactical Actions:</span>
                <div className="space-y-1.5">
                  {analysisResult.recommendedActions?.map((act: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center space-y-3 text-slate-500">
              <Shield className="w-12 h-12 text-slate-700 mx-auto" />
              <div className="font-bold text-sm text-slate-400">No Assessment Ran Yet</div>
              <p className="text-xs max-w-xs mx-auto">
                Select a media file or sample scenario on the left and click "Execute AI Disaster Scan" to view multi-modal results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
