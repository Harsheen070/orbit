import React from 'react';
import { Check, Sparkles, Rocket, Building2 } from 'lucide-react';

export const Pricing: React.FC = () => {
  const tiers = [
    {
      name: 'Starter',
      price: '$0',
      period: 'forever free',
      description: 'Ideal for students, researchers, and hobbyists exploring satellite mission concepts.',
      icon: Rocket,
      popular: false,
      buttonText: 'Get Started Free',
      features: [
        'Unlimited basic mission plan generations',
        'Standard satellite & orbit recommendations',
        '2D Orbit ground track visualization',
        'PDF export & copy to clipboard',
        'Community support'
      ]
    },
    {
      name: 'Pro',
      price: '$199',
      period: 'per month',
      description: 'Built for space startups and university labs requiring high-precision orbital simulations.',
      icon: Sparkles,
      popular: true,
      buttonText: 'Start Pro Trial',
      features: [
        'Everything in Starter',
        'Priority Groq Llama-3.3 AI synthesis',
        'Interactive Keplerian Orbit Trade-off Simulator',
        'Sub-meter optical GSD & SAR radar modeling',
        'Custom Constellation Revisit Frequency calculation',
        'Export raw JSON mission specifications'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored plans',
      description: 'For space agencies, defense primes, and satellite constellation operators.',
      icon: Building2,
      popular: false,
      buttonText: 'Contact Aerospace Sales',
      features: [
        'Everything in Pro',
        'Dedicated Groq Llama-3 70B fine-tuned instance',
        'Ground station pass window scheduling',
        'Custom telemetry API & ERP integrations',
        'Dedicated aerospace engineering advisor',
        'SLA & SOC-2 compliance guarantees'
      ]
    }
  ];

  return (
    <section id="pricing" className="scroll-mt-20 py-16 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            Simple Transparent Pricing
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Plans for Every Space Mission
          </h2>
          <p className="text-slate-400 text-sm">
            Start for free as a researcher or upgrade for constellation-level simulations.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <div
                key={idx}
                className={`relative p-8 rounded-2xl border flex flex-col justify-between transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-indigo-950/40 border-cyan-500 shadow-2xl shadow-cyan-500/10 scale-105'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-cyan-400">
                      <Icon className="w-5 h-5" />
                      <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                    </div>
                    <p className="text-xs text-slate-400">{tier.description}</p>
                  </div>

                  <div className="flex items-baseline space-x-1 font-mono">
                    <span className="text-4xl font-extrabold text-white tracking-tight">{tier.price}</span>
                    <span className="text-xs text-slate-400">/{tier.period}</span>
                  </div>

                  {/* Feature checklist */}
                  <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#planner"
                    className={`w-full py-3 rounded-xl font-semibold text-xs text-center block transition-all ${
                      tier.popular
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    {tier.buttonText}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
