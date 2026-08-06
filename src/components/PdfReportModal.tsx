import React from 'react';
import { X, Printer, Download, Sparkles, Orbit, CheckCircle2 } from 'lucide-react';
import { SatelliteMissionPlan } from '../types';

interface PdfReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: SatelliteMissionPlan;
}

export const PdfReportModal: React.FC<PdfReportModalProps> = ({ isOpen, onClose, plan }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6 text-slate-100">
        
        {/* Modal Controls Bar (Hidden during printing) */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 print:hidden">
          <div className="flex items-center space-x-2 text-cyan-400">
            <Printer className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">Printable Mission Specification Report</h3>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs shadow-md hover:scale-[1.02] transition-transform flex items-center space-x-1.5"
            >
              <Printer className="w-3.5 h-3.5 text-slate-950" />
              <span>Print / Export PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Area */}
        <div className="printable-document bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-6 text-xs sm:text-sm">
          
          {/* Document Header */}
          <div className="flex justify-between items-start pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center space-x-2 text-cyan-400 font-bold text-lg">
                <Orbit className="w-6 h-6" />
                <span>OrbitIQ Mission Architecture Report</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Generated via Groq Llama-3.3 AI Aerospace Solver</p>
            </div>

            <div className="text-right space-y-1 text-xs font-mono">
              <p className="text-slate-400">Date: <span className="text-white">{new Date(plan.timestamp).toLocaleDateString()}</span></p>
              <p className="text-slate-400">Confidence: <span className="text-emerald-400 font-bold">{plan.confidenceScore}%</span></p>
              <p className="text-slate-400">Report ID: <span className="text-slate-200">{plan.id}</span></p>
            </div>
          </div>

          {/* Mission Objective */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Target Objective & Geography</span>
            <p className="text-sm font-bold text-white">"{plan.missionObjective}"</p>
            <p className="text-xs text-slate-300">Target Area: {plan.targetRegion}</p>
          </div>

          {/* Core Specs Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">1. Spacecraft & Orbital Specifications</h4>
            <table className="w-full text-left border-collapse border border-slate-800 rounded-lg overflow-hidden">
              <tbody className="divide-y divide-slate-800 font-mono text-xs">
                <tr className="bg-slate-900/50">
                  <td className="p-2.5 text-slate-400 font-bold w-1/3">Satellite Bus Form Factor</td>
                  <td className="p-2.5 text-white">{plan.satelliteType.name} ({plan.satelliteType.category})</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-slate-400 font-bold">Wet Mass & Dimensions</td>
                  <td className="p-2.5 text-emerald-400">{plan.satelliteType.massKg} kg | {plan.satelliteType.dimensions}</td>
                </tr>
                <tr className="bg-slate-900/50">
                  <td className="p-2.5 text-slate-400 font-bold">Target Orbit</td>
                  <td className="p-2.5 text-cyan-400">{plan.orbit.name} ({plan.orbit.code})</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-slate-400 font-bold">Altitude & Inclination</td>
                  <td className="p-2.5 text-white">{plan.orbit.altitudeKm} km Altitude | {plan.orbit.inclinationDeg}° Inclination</td>
                </tr>
                <tr className="bg-slate-900/50">
                  <td className="p-2.5 text-slate-400 font-bold">Orbital Period & Velocity</td>
                  <td className="p-2.5 text-slate-300">{plan.orbit.periodMinutes} min | {plan.orbit.velocityKmS} km/s</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-slate-400 font-bold">Primary Sensor Instrument</td>
                  <td className="p-2.5 text-indigo-300">{plan.payload.primarySensor}</td>
                </tr>
                <tr className="bg-slate-900/50">
                  <td className="p-2.5 text-slate-400 font-bold">Ground Sample Distance (GSD)</td>
                  <td className="p-2.5 text-cyan-400 font-bold">{plan.payload.resolutionGsdMeters} meters</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Budget Breakdown */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">2. Turn-Key Financial Breakdown</h4>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
              <p className="text-emerald-400 font-bold text-sm">
                Total Budget: ${(plan.budget.totalEstimatedUSDMin / 1e6).toFixed(2)}M - ${(plan.budget.totalEstimatedUSDMax / 1e6).toFixed(2)}M USD
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-slate-300">
                {plan.budget.breakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between border-b border-slate-800/80 pb-1">
                    <span>{item.category}:</span>
                    <span className="text-emerald-400">${(item.costMinUSD/1000).toFixed(0)}k-${(item.costMaxUSD/1000).toFixed(0)}k</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full Technical Report Markdown text */}
          <div className="space-y-2 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">3. Executive Feasibility Analysis</h4>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
              {plan.technicalReport}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
