import React, { useState } from 'react';
import { X, Key, Cpu, Check, ShieldCheck, ExternalLink, RefreshCw } from 'lucide-react';

interface ApiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  customApiKey: string;
  onSaveApiKey: (key: string) => void;
  apiProvider: string;
}

export const ApiSettingsModal: React.FC<ApiSettingsModalProps> = ({
  isOpen,
  onClose,
  customApiKey,
  onSaveApiKey,
  apiProvider
}) => {
  const [inputKey, setInputKey] = useState(customApiKey);
  const [testingStatus, setTestingStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(inputKey.trim());
    setTestingStatus('API Key Saved Successfully!');
    setTimeout(() => setTestingStatus(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2 text-indigo-400">
            <Key className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">Groq AI API & Provider Configuration</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>Active AI Engine:</span>
              <span className="font-bold text-cyan-400 uppercase font-mono">{apiProvider || 'Groq Llama-3.3'}</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              OrbitIQ uses Groq Llama-3.3 AI for high-speed satellite mission plan synthesis. You can provide your custom Groq API Key below or use the built-in system key.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Custom Groq API Key (Optional)</label>
            <div className="relative">
              <input
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 p-3 pr-10 text-xs text-white font-mono placeholder-slate-600 outline-none"
              />
              <Key className="w-4 h-4 text-slate-500 absolute right-3 top-3.5" />
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline flex items-center space-x-1"
              >
                <span>Get a free Groq API Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-500">Stored safely in browser session</span>
            </div>
          </div>

          {testingStatus && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4" />
              <span>{testingStatus}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow-md"
          >
            Save Key & Apply
          </button>
        </div>

      </div>
    </div>
  );
};
