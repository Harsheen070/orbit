import React, { useState } from 'react';
import { Rocket, ShieldCheck, Key, History, Menu, X, Sparkles, Cpu } from 'lucide-react';

interface NavbarProps {
  onOpenHistory: () => void;
  onOpenApiSettings: () => void;
  onOpenDemo: () => void;
  apiProvider: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenHistory,
  onOpenApiSettings,
  onOpenDemo,
  apiProvider
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-[1px] shadow-lg shadow-indigo-500/20 group">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center relative overflow-hidden">
              <Rocket className="w-5 h-5 text-cyan-400 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
              <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                Orbit<span className="text-cyan-400">IQ</span>
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                AI v2.6
              </span>
            </div>
            <p className="text-[10px] text-slate-400 -mt-0.5 hidden sm:block">AI-Powered Satellite Mission Planner</p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
          <a href="#planner" className="hover:text-cyan-400 transition-colors flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Mission Planner</span>
          </a>
          <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
          <a href="#simulator" className="hover:text-cyan-400 transition-colors">Orbit Simulator</a>
          <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-3">
          
          {/* Provider / API Badge */}
          <button
            onClick={onOpenApiSettings}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700/80 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all shadow-sm"
            title="Configure Groq API or AI Provider"
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="capitalize">{apiProvider || 'Groq AI'}</span>
            <Key className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {/* Mission History */}
          <button
            onClick={onOpenHistory}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors relative"
            title="Saved Mission Plans"
          >
            <History className="w-4 h-4" />
          </button>

          {/* Primary CTA */}
          <a
            href="#planner"
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Try OrbitIQ
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-3 text-sm">
          <a
            href="#planner"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-cyan-400 font-medium"
          >
            Try Mission Planner
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white"
          >
            Features
          </a>
          <a
            href="#simulator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white"
          >
            Orbit Simulator
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white"
          >
            How It Works
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white"
          >
            Pricing
          </a>
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenHistory(); }}
              className="flex items-center space-x-2 text-slate-300 hover:text-white text-xs"
            >
              <History className="w-4 h-4 text-cyan-400" />
              <span>Saved Plans</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenApiSettings(); }}
              className="flex items-center space-x-2 text-slate-300 hover:text-white text-xs"
            >
              <Key className="w-4 h-4 text-indigo-400" />
              <span>Groq API Key</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
