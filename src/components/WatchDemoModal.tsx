import React, { useState } from 'react';
import { X, Play, Orbit, Sparkles, CheckCircle2, Rocket } from 'lucide-react';

interface WatchDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartPlanning: () => void;
}

export const WatchDemoModal: React.FC<WatchDemoModalProps> = ({ isOpen, onClose, onStartPlanning }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2 text-cyan-400">
            <Orbit className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">OrbitIQ Product Demo & Walkthrough</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Interactive Simulator Walkthrough Box */}
        <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col items-center justify-center text-center p-6 space-y-4 shadow-inner">
          
          {!isPlaying ? (
            <div className="space-y-4 max-w-md">
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400 shadow-lg shadow-cyan-500/20">
                <Play className="w-8 h-8 fill-cyan-400 ml-1" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white">Interactive Mission Synthesis Walkthrough</h4>
                <p className="text-xs text-slate-400">
                  See how OrbitIQ translates complex aerospace requirements into satellite specs, Keplerian orbit tracks, and itemized financial budgets.
                </p>
              </div>

              <button
                onClick={() => setIsPlaying(true)}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20"
              >
                Play Walkthrough Video
              </button>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center space-y-3 font-mono text-xs">
              <Sparkles className="w-8 h-8 text-cyan-400 animate-spin" />
              <p className="text-cyan-300 font-bold">Simulating OrbitIQ AI Mission Planning Sequence...</p>
              <div className="text-left space-y-1 bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-300 max-w-lg text-[11px]">
                <p className="text-emerald-400">✔ Input: "Monitor forest fires in Jammu & Kashmir"</p>
                <p className="text-slate-400">✔ AI Selection: 6U CubeSat | TIR Thermal Instrument</p>
                <p className="text-slate-400">✔ Orbit Solver: Sun-Synchronous Orbit at 550km (97.6° Inc)</p>
                <p className="text-slate-400">✔ Financial Engine: Total turn-key budget $1.2M - $2.8M USD</p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Powered by Groq Llama-3.3-70B AI Models</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onStartPlanning();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs shadow-md"
          >
            Try Mission Planner Now
          </button>
        </div>

      </div>
    </div>
  );
};
