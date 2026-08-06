import React from 'react';
import { Cpu, Orbit, Satellite, Camera, DollarSign, FileText, Sparkles, Shield, Compass } from 'lucide-react';

export const Features: React.FC = () => {
  const featureList = [
    {
      icon: Cpu,
      title: 'AI Mission Planner',
      description: 'Translates natural language mission objectives into detailed aerospace mission architecture using Groq Llama-3.3 AI models.'
    },
    {
      icon: Orbit,
      title: 'Orbit Recommendation',
      description: 'Recommends exact orbital altitude, inclination, velocity, and repeat cycle based on target coverage requirements.'
    },
    {
      icon: Satellite,
      title: 'Satellite Bus Selection',
      description: 'Selects the right form-factor from 3U/6U/12U CubeSats to MicroSats and SmallSats with mass & power budgets.'
    },
    {
      icon: Camera,
      title: 'Payload Recommendation',
      description: 'Suggests multispectral, thermal infrared, or SAR sensors, complete with Ground Sample Distance (GSD) resolution.'
    },
    {
      icon: DollarSign,
      title: 'Cost Estimation Engine',
      description: 'Provides itemized turn-key cost estimations covering satellite bus, payload optics, launch rideshare, and ground station operations.'
    },
    {
      icon: FileText,
      title: 'Mission Report Generator',
      description: 'Compiles technical feasibility reports, risk mitigation matrices, and PDF-exportable executive briefs.'
    }
  ];

  return (
    <section id="features" className="scroll-mt-20 py-16 bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>End-to-End Mission Engineering Platform</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Everything You Need to Architect Space Missions
          </h2>
          <p className="text-slate-400 text-sm">
            Powered by domain-tuned aerospace knowledge bases and high-speed Groq AI models.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 transition-all group space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
