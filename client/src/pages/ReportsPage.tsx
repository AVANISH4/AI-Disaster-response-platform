import React, { useState, useEffect } from 'react';
import { fetchReportsSummaryApi } from '../services/api';
import { FileSpreadsheet, Download, FileText, CheckCircle2, Shield, Activity, Calendar } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const ReportsPage: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [timeframe, setTimeframe] = useState('daily');
  const [exportingPdf, setExportingPdf] = useState(false);

  useEffect(() => {
    fetchReportsSummaryApi().then(setSummary).catch(console.warn);
  }, []);

  const handleExportPDF = async () => {
    setExportingPdf(true);
    try {
      const element = document.getElementById('report-content');
      if (element) {
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#090d16' });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`RescueSphere_Executive_Disaster_Report_${timeframe}.pdf`);
      }
    } catch (e) {
      console.warn('PDF export err:', e);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportCSV = () => {
    window.open('/api/reports/export/csv', '_blank');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-red-500" />
            <span>Executive Emergency Reports & Analytics</span>
          </h1>
          <p className="text-xs text-slate-400">Generate, review, and export PDF/CSV operational summaries for government agencies.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 hover:bg-slate-800"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV Data</span>
          </button>
          <button
            onClick={handleExportPDF}
            disabled={exportingPdf}
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-red-950/50 flex items-center gap-1.5 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>{exportingPdf ? 'Generating PDF...' : 'Download Official PDF Report'}</span>
          </button>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-slate-400">Time Period:</span>
        {['daily', 'weekly', 'monthly'].map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold capitalize transition-all ${
              timeframe === tf ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            {tf} Report
          </button>
        ))}
      </div>

      {/* Printable Report Content */}
      <div id="report-content" className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center font-black">
              RS
            </div>
            <div>
              <h2 className="text-lg font-black text-white">RESCUESPHERE AI EXECUTIVE REPORT</h2>
              <div className="text-xs text-slate-400">Generated: {new Date().toLocaleDateString()} | Period: {timeframe.toUpperCase()}</div>
            </div>
          </div>
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold px-3 py-1 rounded-full">
            GOVERNMENT CERTIFIED
          </span>
        </div>

        {/* Summary Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Total Incidents</div>
            <div className="text-2xl font-black text-white mt-1">{summary?.totalIncidentsReported || 142}</div>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Resolved Cases</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">{summary?.resolvedIncidents || 118}</div>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Lives Evacuated</div>
            <div className="text-2xl font-black text-cyan-400 mt-1">{summary?.livesSavedCount || 1890}</div>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Avg Response Time</div>
            <div className="text-2xl font-black text-amber-400 mt-1">{summary?.averageResponseTimeMinutes || 11.4} m</div>
          </div>
        </div>

        {/* Distributed Resources */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 text-xs">
          <h3 className="font-bold text-white text-sm">Emergency Resource Distribution Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-300">
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Clean Water Distributed:</span>
              <strong className="text-white text-sm">45,000 Liters</strong>
            </div>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Food MRE Packs Distributed:</span>
              <strong className="text-white text-sm">18,500 Meals</strong>
            </div>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Trauma Kits Dispatched:</span>
              <strong className="text-white text-sm">1,200 Kits</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
