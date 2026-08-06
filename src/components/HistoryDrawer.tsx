import React from 'react';
import { X, History, Trash2, ArrowRight, Sparkles, Orbit } from 'lucide-react';
import { SatelliteMissionPlan } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: SatelliteMissionPlan[];
  onSelectPlan: (plan: SatelliteMissionPlan) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectPlan,
  onClearHistory
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-cyan-400">
              <History className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">Saved Mission Plans</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body List */}
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            {history.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Orbit className="w-10 h-10 text-slate-700 mx-auto" />
                <p className="text-xs text-slate-400">No saved mission plans yet.</p>
                <p className="text-[11px] text-slate-500">Generate a plan using the prompt bar to store it here.</p>
              </div>
            ) : (
              history.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => {
                    onSelectPlan(plan);
                    onClose();
                  }}
                  className="p-4 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer space-y-2 group"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>{new Date(plan.timestamp).toLocaleDateString()}</span>
                    <span className="text-emerald-400 font-bold">{plan.confidenceScore}% Match</span>
                  </div>

                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 line-clamp-2">
                    "{plan.missionObjective}"
                  </h4>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
                    <span>{plan.satelliteType.name}</span>
                    <span className="text-cyan-400 font-mono">{plan.orbit.code} {plan.orbit.altitudeKm}km</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {history.length > 0 && (
            <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950">
              <button
                onClick={onClearHistory}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All Saved Plans</span>
              </button>

              <span className="text-xs text-slate-500 font-mono">
                {history.length} Plans Saved
              </span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
