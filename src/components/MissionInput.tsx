import React, { useState, useEffect } from 'react';
import { Sparkles, Rocket, Loader2, Compass, AlertCircle, RefreshCw, Send, HelpCircle } from 'lucide-react';
import { PRESET_TEST_CASES } from '../data/presetTestCases';

interface MissionInputProps {
  onGeneratePlan: (prompt: string) => void;
  isLoading: boolean;
}

export const MissionInput: React.FC<MissionInputProps> = ({ onGeneratePlan, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    'Parsing target geography & payload requirements...',
    'Calculating Keplerian orbital mechanics & SSO inclination...',
    'Selecting optimal satellite bus & mass/power budget...',
    'Synthesizing sensor spectral bands & Ground Sample Distance...',
    'Compiling itemized budget & engineering risk matrix...'
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
      }, 700);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onGeneratePlan(prompt);
  };

  const handleSelectPreset = (presetPrompt: string) => {
    setPrompt(presetPrompt);
    onGeneratePlan(presetPrompt);
  };

  return (
    <section id="planner" className="scroll-mt-20 py-12 bg-slate-950 border-y border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <Rocket className="w-3.5 h-3.5" />
            <span>AI Satellite Mission Generator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Describe Your Satellite Mission Objective
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Type your objective in plain English or select a sample scenario below to generate a complete mission plan instantly.
          </p>
        </div>

        {/* Input Form Box */}
        <div className="relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-4 sm:p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <label htmlFor="missionPromptInput" className="sr-only">
                Satellite Mission Objective
              </label>
              <textarea
                id="missionPromptInput"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder='e.g. "Monitor forest fires in Jammu & Kashmir."'
                disabled={isLoading}
                rows={3}
                className="w-full rounded-xl bg-slate-950/90 border border-slate-800 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 p-4 text-slate-100 placeholder-slate-500 text-sm sm:text-base resize-none transition-all outline-none"
              />
              <div className="absolute bottom-3 right-3 text-[11px] text-slate-500 font-mono">
                {prompt.length} chars
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <Compass className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>AI auto-detects payload, orbit, budget & risk parameters</span>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                {prompt && (
                  <button
                    type="button"
                    onClick={() => setPrompt('')}
                    disabled={isLoading}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    Clear
                  </button>
                )}

                <button
                  type="submit"
                  disabled={!prompt.trim() || isLoading}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
                    !prompt.trim() || isLoading
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800'
                      : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Synthesizing Mission...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-950" />
                      <span>Generate Mission Plan</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Loading Animation Telemetry Indicator */}
          {isLoading && (
            <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400 flex items-center space-x-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>OrbitIQ AI Synthesis Engine</span>
                </span>
                <span className="text-slate-400">{Math.min(100, (loadingStep + 1) * 20)}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-500 ease-out"
                  style={{ width: `${(loadingStep + 1) * 20}%` }}
                />
              </div>

              <p className="text-xs text-slate-300 font-mono text-center animate-pulse">
                {loadingMessages[loadingStep]}
              </p>
            </div>
          )}
        </div>

        {/* Preset Test Scenarios */}
        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              <span>Try Benchmark Test Cases</span>
            </span>
            <span className="text-[11px] text-slate-500">Click any preset to load & run</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PRESET_TEST_CASES.map((test) => (
              <button
                key={test.id}
                onClick={() => handleSelectPreset(test.prompt)}
                disabled={isLoading}
                className="p-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-cyan-500/50 text-left transition-all group cursor-pointer hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                    {test.title}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 group-hover:bg-slate-700">
                    {test.category}
                  </span>
                </div>
                <p className="text-xs text-slate-200 mt-1 line-clamp-1 font-medium">
                  "{test.prompt}"
                </p>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                  {test.description}
                </p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
