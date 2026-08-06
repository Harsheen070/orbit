import React, { useState } from 'react';
import {
  Sparkles, Orbit, Satellite, Cpu, DollarSign, AlertTriangle, FileText,
  Copy, Download, Share2, Check, ExternalLink, ShieldCheck, Clock, Layers, ArrowUpRight
} from 'lucide-react';
import { SatelliteMissionPlan } from '../types';
import { OrbitVisualizer } from './OrbitVisualizer';

interface MissionResultsProps {
  plan: SatelliteMissionPlan;
  onOpenPdfModal: () => void;
}

export const MissionResults: React.FC<MissionResultsProps> = ({ plan, onOpenPdfModal }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'summary' | 'satellite' | 'orbit' | 'cost' | 'risks' | 'report'>('summary');

  const handleCopySummary = () => {
    const textToCopy = `OrbitIQ Satellite Mission Plan:
Objective: ${plan.missionObjective}
Satellite: ${plan.satelliteType.name} (${plan.satelliteType.category})
Orbit: ${plan.orbit.name} at ${plan.orbit.altitudeKm}km (${plan.orbit.inclinationDeg}°)
Payload: ${plan.payload.primarySensor} (GSD: ${plan.payload.resolutionGsdMeters}m)
Budget: $${(plan.budget.totalEstimatedUSDMin / 1e6).toFixed(1)}M - $${(plan.budget.totalEstimatedUSDMax / 1e6).toFixed(1)}M USD
Summary: ${plan.aiMissionSummary}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="results" className="scroll-mt-20 py-10 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Mission Header Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950/80 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Mission Plan #{plan.id.slice(-6)}</span>
                </span>

                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{plan.confidenceScore}% AI Confidence Score</span>
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                "{plan.missionObjective}"
              </h2>

              <p className="text-xs text-slate-400">
                Target Geographic Region: <span className="text-slate-200 font-medium">{plan.targetRegion}</span>
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleCopySummary}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-semibold transition-all flex items-center space-x-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>

              <button
                onClick={onOpenPdfModal}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold transition-all shadow-md flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-slate-950" />
                <span>Download PDF / Print</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Tabs Bar */}
        <div className="flex items-center space-x-1 p-1.5 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto text-xs font-semibold no-scrollbar">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'summary' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Executive Brief</span>
          </button>

          <button
            onClick={() => setActiveTab('satellite')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'satellite' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Satellite className="w-3.5 h-3.5" />
            <span>Satellite & Payload</span>
          </button>

          <button
            onClick={() => setActiveTab('orbit')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'orbit' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>Orbit Mechanics & Track</span>
          </button>

          <button
            onClick={() => setActiveTab('cost')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'cost' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Cost & Timeline</span>
          </button>

          <button
            onClick={() => setActiveTab('risks')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'risks' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Risks & Mitigations</span>
          </button>

          <button
            onClick={() => setActiveTab('report')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'report' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Full Report</span>
          </button>
        </div>

        {/* Tab 1: AI Executive Briefing */}
        {activeTab === 'summary' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* AI Summary Box */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>AI Mission Synthesis Summary</span>
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed font-normal">
                {plan.aiMissionSummary}
              </p>

              {/* Core Output Specs Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Satellite Type</span>
                  <span className="text-base font-bold text-white block mt-1">{plan.satelliteType.name}</span>
                  <span className="text-xs text-cyan-400 block font-mono mt-0.5">{plan.satelliteType.massKg} kg | {plan.satelliteType.dimensions}</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Recommended Orbit</span>
                  <span className="text-base font-bold text-cyan-400 block mt-1">{plan.orbit.name}</span>
                  <span className="text-xs text-slate-300 block font-mono mt-0.5">{plan.orbit.altitudeKm} km Altitude | {plan.orbit.inclinationDeg}° Inc</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Suggested Payload</span>
                  <span className="text-base font-bold text-white block mt-1">{plan.payload.primarySensor}</span>
                  <span className="text-xs text-indigo-300 block font-mono mt-0.5">GSD: {plan.payload.resolutionGsdMeters}m | Swath: {plan.payload.swathWidthKm}km</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Est. Mission Budget</span>
                  <span className="text-base font-bold text-emerald-400 block mt-1">
                    ${(plan.budget.totalEstimatedUSDMin / 1e6).toFixed(1)}M - ${(plan.budget.totalEstimatedUSDMax / 1e6).toFixed(1)}M USD
                  </span>
                  <span className="text-xs text-slate-400 block font-mono mt-0.5">{plan.duration.operationalLifeYears} Year Operational Lifespan</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-slate-900 border border-slate-800 space-y-4 shadow-xl">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Mission Quick Specs</h4>
                
                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between pb-2 border-b border-slate-800">
                    <span className="text-slate-400">Revisit Frequency</span>
                    <span className="text-cyan-400 font-bold">{plan.orbit.revisitTimeHours} Hours</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800">
                    <span className="text-slate-400">Data Downlink Rate</span>
                    <span className="text-white font-bold">{plan.payload.dataRateMbps} Mbps</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800">
                    <span className="text-slate-400">Power Consumption</span>
                    <span className="text-amber-400 font-bold">{plan.payload.powerConsumptionWatts} W</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800">
                    <span className="text-slate-400">Orbital Velocity</span>
                    <span className="text-emerald-400 font-bold">{plan.orbit.velocityKmS} km/s</span>
                  </div>
                </div>

                <button
                  onClick={onOpenPdfModal}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Generate Full Printable Report</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Satellite & Payload */}
        {activeTab === 'satellite' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Satellite Bus Spec */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-cyan-400 pb-3 border-b border-slate-800">
                <Satellite className="w-5 h-5" />
                <h3 className="text-base font-bold text-white">Recommended Satellite Platform</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Platform Name</span>
                  <span className="font-bold text-white font-mono">{plan.satelliteType.name}</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Category Class</span>
                  <span className="font-bold text-cyan-400 font-mono">{plan.satelliteType.category}</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Wet Mass</span>
                  <span className="font-bold text-emerald-400 font-mono">{plan.satelliteType.massKg} kg</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Form Factor Dimensions</span>
                  <span className="font-bold text-slate-200 font-mono">{plan.satelliteType.dimensions}</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Solar Power Generation</span>
                  <span className="font-bold text-amber-400 font-mono">{plan.satelliteType.powerWatts} Watts</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pt-2">
                {plan.satelliteType.description}
              </p>
            </div>

            {/* Payload Sensor Spec */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-indigo-400 pb-3 border-b border-slate-800">
                <Cpu className="w-5 h-5" />
                <h3 className="text-base font-bold text-white">Suggested Payload Instrument</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Primary Instrument</span>
                  <span className="font-bold text-white font-mono">{plan.payload.primarySensor}</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Ground Sample Distance (GSD)</span>
                  <span className="font-bold text-cyan-400 font-mono">{plan.payload.resolutionGsdMeters} m</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Swath Width</span>
                  <span className="font-bold text-indigo-300 font-mono">{plan.payload.swathWidthKm} km</span>
                </div>
                <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-950">
                  <span className="text-slate-400">Onboard Storage Flash Buffer</span>
                  <span className="font-bold text-emerald-400 font-mono">{plan.payload.onboardStorageGb} GB</span>
                </div>
              </div>

              {/* Spectral Bands Pills */}
              <div className="pt-2 space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-400 block">Configured Spectral Bands</span>
                <div className="flex flex-wrap gap-1.5">
                  {plan.payload.spectralBands.map((band, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
                      {band}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Orbit Mechanics & Visualizer */}
        {activeTab === 'orbit' && (
          <OrbitVisualizer
            orbit={plan.orbit}
            targetRegion={plan.targetRegion}
            groundTrackCoords={plan.groundTrackCoords}
          />
        )}

        {/* Tab 4: Cost & Lifecycle Breakdown */}
        {activeTab === 'cost' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Cost Table & Breakdown */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <DollarSign className="w-5 h-5" />
                  <h3 className="text-base font-bold text-white">Itemized Budget Breakdown</h3>
                </div>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  Total: ${(plan.budget.totalEstimatedUSDMin / 1e6).toFixed(1)}M - ${(plan.budget.totalEstimatedUSDMax / 1e6).toFixed(1)}M USD
                </span>
              </div>

              <div className="space-y-3 pt-2">
                {plan.budget.breakdown.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-slate-200">{item.category} ({item.percentage}%)</span>
                      <span className="text-emerald-400 font-mono font-bold">
                        ${(item.costMinUSD / 1000).toLocaleString()}k - ${(item.costMaxUSD / 1000).toLocaleString()}k
                      </span>
                    </div>

                    {/* Progress Percentage Bar */}
                    <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lifecycle Phase Timeline */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-amber-400 pb-3 border-b border-slate-800">
                <Clock className="w-5 h-5" />
                <h3 className="text-base font-bold text-white">Mission Lifecycle Timeline</h3>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {plan.duration.phaseTimeline.map((phaseItem, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-slate-300 font-sans">{phaseItem.phase}</span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                      {phaseItem.months} Months
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 5: Potential Risks */}
        {activeTab === 'risks' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.risks.map((risk, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block font-mono">
                      {risk.category}
                    </span>
                    <h4 className="text-sm font-bold text-white">{risk.title}</h4>
                  </div>

                  <span className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono ${
                    risk.severity === 'High' 
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : risk.severity === 'Medium'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {risk.severity} Severity
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span className="font-semibold text-cyan-400 block mb-1">Engineering Mitigation Strategy:</span>
                  {risk.mitigation}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 6: Full Technical Report */}
        {activeTab === 'report' && (
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap shadow-2xl">
            {plan.technicalReport}
          </div>
        )}

      </div>
    </div>
  );
};
