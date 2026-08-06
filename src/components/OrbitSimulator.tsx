import React, { useState } from 'react';
import { Sliders, Calculator, Zap, Sparkles, Orbit, DollarSign, Camera } from 'lucide-react';
import { calculateOrbitPhysics } from '../services/aerospaceSolver';

export const OrbitSimulator: React.FC = () => {
  const [altitude, setAltitude] = useState(550);
  const [focalLength, setFocalLength] = useState(300); // mm
  const [pixelSize, setPixelSize] = useState(3.45); // microns
  const [satelliteMass, setSatelliteMass] = useState(12); // kg

  // Physics trade-off calculations
  const orbitPhysics = calculateOrbitPhysics(altitude);
  
  // GSD formula: GSD = (altitude * 1000 * pixelSize * 10^-6) / (focalLength * 10^-3) in meters
  const calculatedGsd = ((altitude * 1000 * (pixelSize * 1e-6)) / (focalLength * 1e-3)).toFixed(2);
  
  // Swath width approximation (km)
  const calculatedSwath = Math.round((Number(calculatedGsd) * 4096) / 1000); // assuming 4k sensor array

  // Estimated budget scaling model
  const estimatedCostMinUSD = Math.round((satelliteMass * 90000 + (1200 - altitude) * 800) / 10000) * 10000;
  const estimatedCostMaxUSD = Math.round(estimatedCostMinUSD * 2.1);

  return (
    <section id="simulator" className="scroll-mt-20 py-16 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Aerospace Trade-Off Calculator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Orbital Mechanics & Optics Trade-off Simulator
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Adjust altitude, optics focal length, and satellite mass to simulate real-time effects on Ground Sample Distance (GSD), swath width, orbital period, and mission cost.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-sm font-bold text-white flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-cyan-400" />
                <span>Simulation Input Controls</span>
              </span>
              <span className="text-[11px] text-cyan-400 font-mono bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                Live Physics Engine
              </span>
            </div>

            {/* Slider 1: Orbital Altitude */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <label className="text-slate-300 flex items-center space-x-1.5">
                  <Orbit className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Orbital Altitude (km)</span>
                </label>
                <span className="text-cyan-400 font-mono text-sm font-bold">{altitude} km</span>
              </div>
              <input
                type="range"
                min={300}
                max={1200}
                step={10}
                value={altitude}
                onChange={(e) => setAltitude(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>300 km (Very Low Earth)</span>
                <span>550 km (Standard LEO)</span>
                <span>1200 km (Upper LEO)</span>
              </div>
            </div>

            {/* Slider 2: Optics Focal Length */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <label className="text-slate-300 flex items-center space-x-1.5">
                  <Camera className="w-3.5 h-3.5 text-purple-400" />
                  <span>Telescope Focal Length (mm)</span>
                </label>
                <span className="text-purple-400 font-mono text-sm font-bold">{focalLength} mm</span>
              </div>
              <input
                type="range"
                min={50}
                max={800}
                step={10}
                value={focalLength}
                onChange={(e) => setFocalLength(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>50 mm (Wide Angle)</span>
                <span>300 mm (Medium Telephoto)</span>
                <span>800 mm (High-Res Lens)</span>
              </div>
            </div>

            {/* Slider 3: Satellite Bus Mass */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <label className="text-slate-300 flex items-center space-x-1.5">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Satellite Bus Mass (kg)</span>
                </label>
                <span className="text-emerald-400 font-mono text-sm font-bold">{satelliteMass} kg</span>
              </div>
              <input
                type="range"
                min={3}
                max={250}
                step={1}
                value={satelliteMass}
                onChange={(e) => setSatelliteMass(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>3 kg (3U CubeSat)</span>
                <span>12 kg (6U CubeSat)</span>
                <span>250 kg (SmallSat)</span>
              </div>
            </div>

          </div>

          {/* Real-time Outputs Column */}
          <div className="lg:col-span-6 space-y-4">
            
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Simulated Output Performance Metrics</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                
                {/* GSD Card */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block font-medium">Ground Sample Distance (GSD)</span>
                  <span className="text-2xl font-black text-cyan-400 block mt-1 font-mono">{calculatedGsd} m</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Spatial resolution per pixel</span>
                </div>

                {/* Swath Width Card */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block font-medium">Swath Width</span>
                  <span className="text-2xl font-black text-purple-400 block mt-1 font-mono">{calculatedSwath} km</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Ground strip width captured</span>
                </div>

                {/* Orbital Period */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block font-medium">Orbital Period</span>
                  <span className="text-2xl font-black text-amber-400 block mt-1 font-mono">{orbitPhysics.periodMinutes} min</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">{(1440 / orbitPhysics.periodMinutes).toFixed(1)} orbits / day</span>
                </div>

                {/* Mean Velocity */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block font-medium">Orbital Velocity</span>
                  <span className="text-2xl font-black text-emerald-400 block mt-1 font-mono">{orbitPhysics.velocityKmS} km/s</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">{(orbitPhysics.velocityKmS * 3600).toLocaleString()} km/h</span>
                </div>

              </div>

              {/* Cost Range Card */}
              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-medium block">Simulated Mission Cost Range</span>
                  <span className="text-lg font-bold text-white mt-0.5 block font-mono">
                    ${(estimatedCostMinUSD / 1e6).toFixed(2)}M - ${(estimatedCostMaxUSD / 1e6).toFixed(2)}M USD
                  </span>
                </div>
                <DollarSign className="w-8 h-8 text-indigo-400 p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20" />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
