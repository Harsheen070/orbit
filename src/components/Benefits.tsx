import React from 'react';
import { Clock, ShieldCheck, GraduationCap, Share2, Sparkles } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefitsList = [
    {
      icon: Clock,
      title: 'Saves Hours of Manual Planning',
      description: 'Replaces weeks of complex orbital trade-off studies with instantaneous, physics-accurate mission synthesis.'
    },
    {
      icon: ShieldCheck,
      title: 'Data-Driven & Physics-Accurate',
      description: 'Uses Keplerian orbital equations and real satellite bus telemetry specs to ensure realistic feasibility.'
    },
    {
      icon: GraduationCap,
      title: 'Democratized Aerospace Knowledge',
      description: 'Designed for students, researchers, and early space startups who lack dedicated mission design teams.'
    },
    {
      icon: Share2,
      title: 'Professional Shareable Reports',
      description: 'Generates clean PDF executive briefs and markdown reports ready to submit to investors, advisors, or grant committees.'
    }
  ];

  return (
    <section className="py-16 bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why Space Teams Choose OrbitIQ</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Key Advantages & Benefits
          </h2>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefitsList.map((ben, idx) => {
            const Icon = ben.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start space-x-4 shadow-lg hover:border-cyan-500/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">{ben.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{ben.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
