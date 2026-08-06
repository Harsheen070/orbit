import React, { useState, useEffect, useRef } from 'react';
import { Orbit, Compass, Globe, MapPin, Eye, Play, Pause, Layers } from 'lucide-react';
import { OrbitDetails } from '../types';

interface OrbitVisualizerProps {
  orbit: OrbitDetails;
  targetRegion: string;
  groundTrackCoords?: { lat: number; lng: number }[];
}

export const OrbitVisualizer: React.FC<OrbitVisualizerProps> = ({
  orbit,
  targetRegion,
  groundTrackCoords = []
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCoordsTable, setShowCoordsTable] = useState(false);
  const [activeTab, setActiveTab] = useState<'groundTrack' | 'globe3d'>('groundTrack');

  // Canvas animation for 2D Equirectangular Ground Track Map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let satProgress = 0;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    const height = (canvas.height = 360);

    // Convert lat/lng to canvas x/y
    const latLngToXY = (lat: number, lng: number) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      return { x, y };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background Equirectangular Map Slate
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // Draw Grid Lines (Lat / Lng)
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 0.5;

      // Latitude lines
      for (let lat = -60; lat <= 60; lat += 30) {
        const { y } = latLngToXY(lat, 0);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      // Longitude lines
      for (let lng = -150; lng <= 150; lng += 30) {
        const { x } = latLngToXY(0, lng);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw Continents Silhouette (simplified SVG path coordinates or grid continent blobs)
      ctx.fillStyle = '#0f172a';
      // India / South Asia region outline
      const indiaPts = [
        { lat: 35, lng: 75 }, { lat: 30, lng: 88 }, { lat: 20, lng: 85 },
        { lat: 10, lng: 78 }, { lat: 15, lng: 73 }, { lat: 25, lng: 68 }
      ];
      ctx.beginPath();
      indiaPts.forEach((pt, i) => {
        const { x, y } = latLngToXY(pt.lat, pt.lng);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();

      // Target Region Highlight Glow
      const centerPt = latLngToXY(28, 78); // Approx India center
      ctx.beginPath();
      ctx.arc(centerPt.x, centerPt.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.fill();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Orbit Trajectory Line
      if (groundTrackCoords.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;

        groundTrackCoords.forEach((pt, idx) => {
          const { x, y } = latLngToXY(pt.lat, pt.lng);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Draw Ground Track Swath Envelope
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 14;
        groundTrackCoords.forEach((pt, idx) => {
          const { x, y } = latLngToXY(pt.lat, pt.lng);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Animate Satellite along ground track
        if (isPlaying) {
          satProgress = (satProgress + 0.003) % 1;
        }

        const pointIdx = Math.floor(satProgress * (groundTrackCoords.length - 1));
        const currentPt = groundTrackCoords[pointIdx] || groundTrackCoords[0];
        const satPos = latLngToXY(currentPt.lat, currentPt.lng);

        // Satellite icon glow
        ctx.beginPath();
        ctx.arc(satPos.x, satPos.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.3)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(satPos.x, satPos.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.fill();

        // Label above satellite
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '10px monospace';
        ctx.fillText(`SAT [${currentPt.lat.toFixed(1)}°, ${currentPt.lng.toFixed(1)}°]`, satPos.x + 10, satPos.y - 6);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [groundTrackCoords, isPlaying]);

  return (
    <div className="space-y-4">
      
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Orbit className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">{orbit.name} ({orbit.code})</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Target Region: <span className="text-slate-200 font-medium">{targetRegion}</span>
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isPlaying ? 'Pause Track' : 'Animate Orbit'}</span>
          </button>

          <button
            onClick={() => setShowCoordsTable(!showCoordsTable)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>{showCoordsTable ? 'Hide Ephemeris' : 'View Ephemeris'}</span>
          </button>
        </div>
      </div>

      {/* Orbit Visualization Canvas Container */}
      <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden p-2 shadow-xl">
        <canvas ref={canvasRef} className="w-full h-[360px] rounded-xl block" />

        {/* Floating Telemetry Stats Widget */}
        <div className="absolute top-4 left-4 p-3 rounded-xl bg-slate-900/90 border border-slate-800/90 backdrop-blur-md space-y-1 text-xs font-mono shadow-lg max-w-[220px]">
          <div className="flex justify-between items-center text-slate-400">
            <span>Altitude:</span>
            <span className="text-cyan-400 font-bold">{orbit.altitudeKm} km</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Inclination:</span>
            <span className="text-slate-200 font-bold">{orbit.inclinationDeg}°</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Velocity:</span>
            <span className="text-emerald-400 font-bold">{orbit.velocityKmS} km/s</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Period:</span>
            <span className="text-amber-400 font-bold">{orbit.periodMinutes} min</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Revisit:</span>
            <span className="text-indigo-400 font-bold">{orbit.revisitTimeHours} hrs</span>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/90 backdrop-blur-md text-[11px] space-y-1 font-mono">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-cyan-400 rounded-full" />
            <span className="text-slate-300">Ground Track</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white" />
            <span className="text-slate-300">Live Satellite Position</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500/20 border border-cyan-400" />
            <span className="text-slate-300">Target Ground Swath</span>
          </div>
        </div>
      </div>

      {/* Keplerian Parameters Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Semi-Major Axis</span>
          <span className="text-sm font-bold text-white block mt-0.5">{(6371 + orbit.altitudeKm).toLocaleString()} km</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Eccentricity</span>
          <span className="text-sm font-bold text-cyan-400 block mt-0.5">{orbit.eccentricity} (Circular)</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Repeat Cycle</span>
          <span className="text-sm font-bold text-indigo-400 block mt-0.5">{orbit.repeatCycleDays} Days</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Suitable Launchers</span>
          <span className="text-xs font-semibold text-slate-200 block mt-0.5 truncate">{orbit.suitableLaunchVehicles.join(', ')}</span>
        </div>
      </div>

      {/* Ephemeris Ground Track Data Table Toggle */}
      {showCoordsTable && (
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Ground Track Ephemeris Coordinates</h4>
          <div className="max-h-48 overflow-y-auto font-mono text-xs text-slate-300 border border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-950 sticky top-0 text-slate-400 text-[11px]">
                <tr>
                  <th className="p-2 border-b border-slate-800">Step</th>
                  <th className="p-2 border-b border-slate-800">Latitude</th>
                  <th className="p-2 border-b border-slate-800">Longitude</th>
                  <th className="p-2 border-b border-slate-800">Altitude (km)</th>
                </tr>
              </thead>
              <tbody>
                {groundTrackCoords.map((pt, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50 border-b border-slate-800/40">
                    <td className="p-2 text-slate-500">#{idx + 1}</td>
                    <td className="p-2 text-cyan-400">{pt.lat}°</td>
                    <td className="p-2 text-indigo-300">{pt.lng}°</td>
                    <td className="p-2 text-slate-300">{orbit.altitudeKm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
