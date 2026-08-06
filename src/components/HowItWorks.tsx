import React from 'react';
import { MessageSquare, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Describe Your Mission Objective',
      description: 'Enter your objective in natural English — for example: "Monitor forest fires in Jammu & Kashmir" or "Track floods in Assam".'
    },
    {
      number: '02',
      icon: Cpu,
      title: 'AI Analyzes Requirements',
      description: 'Groq AI models evaluate orbital geometry, optical resolution (GSD), ground swath, power budgets, and sensor requirements.'
    },
    {
      number: '03',
      icon: CheckCircle2,
      title: 'Receive Complete Mission Plan',
      description: 'Instantly view satellite recommendations, Keplerian orbital tracks, cost breakdown, risk matrix, and downloadable reports.'
    }
  ];

  return (
    <section id="how-it-works" className="scroll-mt-20 py-16 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            3-Step Workflow
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            How OrbitIQ Works
          </h2>
          <p className="text-slate-400 text-sm">
            From plain language to professional aerospace mission plans in seconds.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 text-left shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-slate-800 font-mono">{step.number}</span>
                </div>

                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
