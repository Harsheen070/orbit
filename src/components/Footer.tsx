import React from 'react';
import { Rocket, Github, Twitter, Linkedin, Mail, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Rocket className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Orbit<span className="text-cyan-400">IQ</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              OrbitIQ democratizes access to satellite mission planning with Groq AI models. Generate professional orbit mechanics, payload specs, and financial reports from plain language.
            </p>
            <p className="text-[11px] text-slate-500 font-mono">
              Engineered with Groq Llama-3.3-70B AI Models
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-2 space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Product</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#planner" className="hover:text-cyan-400 transition-colors">Mission Planner</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">Features</a></li>
              <li><a href="#simulator" className="hover:text-cyan-400 transition-colors">Orbit Simulator</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="md:col-span-2 space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a></li>
              <li><a href="https://console.groq.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">Groq AI API</a></li>
              <li><a href="#how-it-works" className="hover:text-cyan-400 transition-colors">Keplerian Docs</a></li>
            </ul>
          </div>

          {/* Col 4: Legal & Contact */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Legal & Contact</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About OrbitIQ</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact Engineering Team</a></li>
              <li><a href="#privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-cyan-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 OrbitIQ. All rights reserved. Built for Startup Assignment Submission.</p>

          <div className="flex items-center space-x-4 text-slate-400">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
            <span className="hover:text-white cursor-pointer">Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
