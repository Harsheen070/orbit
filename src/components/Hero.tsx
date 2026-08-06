import React, { useEffect, useRef } from 'react';
import { Play, Sparkles, ArrowRight, Globe, Orbit, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onStartPlanning: () => void;
  onWatchDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartPlanning, onWatchDemo }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background animated starfield and orbiting satellite trajectory
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Star particle array
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.02 + 0.005
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw starry sky
      stars.forEach((star) => {
        star.alpha += Math.sin(Date.now() * star.speed) * 0.01;
        const currentAlpha = Math.max(0.1, Math.min(1, star.alpha));
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw stylized glowing orbital path
      const centerX = width * 0.75;
      const centerY = height * 0.5;
      const rx = Math.min(width * 0.35, 320);
      const ry = Math.min(height * 0.35, 140);

      // Orbital Ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(-Math.PI / 8);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.stroke();

      // Earth Core Glow
      const earthGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 70);
      earthGrad.addColorStop(0, 'rgba(59, 130, 246, 0.4)');
      earthGrad.addColorStop(0.6, 'rgba(14, 165, 233, 0.15)');
      earthGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 80, 0, Math.PI * 2);
      ctx.fill();

      // Satellite position along orbit
      angle += 0.012;
      const satX = Math.cos(angle) * rx;
      const satY = Math.sin(angle) * ry;

      // Draw Satellite trail
      ctx.beginPath();
      ctx.arc(satX, satY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 12;
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-slate-950 text-white">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-80" />

      {/* Decorative Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Democratizing Satellite Mission Engineering</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Plan Satellite Missions <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                With Next-Gen AI
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Generate professional satellite mission plans, orbit recommendations, payload suggestions, cost estimates, and mission reports in minutes from natural language objectives.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartPlanning}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 shadow-xl shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>Try OrbitIQ Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onWatchDemo}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 transition-all flex items-center justify-center space-x-2 group"
              >
                <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Play className="w-3 h-3 text-cyan-400 fill-cyan-400 ml-0.5" />
                </div>
                <span>Watch Interactive Demo</span>
              </button>
            </div>

            {/* Social Proof / Metrics row */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">10,000+</p>
                <p className="text-xs text-slate-400 mt-0.5">Orbits Simulated</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-tight">&lt; 3 Seconds</p>
                <p className="text-xs text-slate-400 mt-0.5">Plan Generation</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-indigo-400 tracking-tight">100% Free</p>
                <p className="text-xs text-slate-400 mt-0.5">Starter Tier</p>
              </div>
            </div>

          </div>

          {/* Right Card / Mockup Graphic Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/80 p-6 shadow-2xl backdrop-blur-xl">
              
              {/* Header bar inside preview card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center space-x-1.5 text-[11px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono">
                  <Orbit className="w-3 h-3 animate-spin text-cyan-400" />
                  <span>SSO Orbit Engine Active</span>
                </div>
              </div>

              {/* Sample Mission Plan Preview Card */}
              <div className="pt-4 space-y-4 text-left">
                
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Sample Prompt</span>
                  <p className="text-xs text-slate-200 font-medium italic">"Monitor forest fires in Jammu & Kashmir."</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                    <span className="text-[10px] text-slate-400 block">Satellite Bus</span>
                    <span className="text-xs font-semibold text-white block">6U CubeSat</span>
                    <span className="text-[10px] text-emerald-400 block">Mass: 12 kg</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                    <span className="text-[10px] text-slate-400 block">Recommended Orbit</span>
                    <span className="text-xs font-semibold text-cyan-400 block">SSO 550 km</span>
                    <span className="text-[10px] text-slate-300 block">Inclination: 97.6°</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Suggested Payload</span>
                    <span className="text-[10px] text-indigo-300 font-mono">GSD: 3.5m</span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">Thermal Infrared & Multispectral Camera</p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/30">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Est. Budget Range</span>
                    <span className="text-sm font-bold text-white">$1.2M - $2.8M USD</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">AI Confidence</span>
                    <span className="text-xs font-semibold text-emerald-400">96% Match</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
