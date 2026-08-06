/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MissionInput } from './components/MissionInput';
import { MissionResults } from './components/MissionResults';
import { OrbitSimulator } from './components/OrbitSimulator';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Benefits } from './components/Benefits';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

import { HistoryDrawer } from './components/HistoryDrawer';
import { WatchDemoModal } from './components/WatchDemoModal';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import { PdfReportModal } from './components/PdfReportModal';

import { SatelliteMissionPlan } from './types';
import { generateLocalMissionPlan } from './services/aerospaceSolver';

export default function App() {
  const [currentPlan, setCurrentPlan] = useState<SatelliteMissionPlan | null>(null);
  const [history, setHistory] = useState<SatelliteMissionPlan[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customApiKey, setCustomApiKey] = useState('');
  const [apiProvider, setApiProvider] = useState('Groq AI');

  // Modals state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isApiSettingsOpen, setIsApiSettingsOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // Load saved state from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('orbitiq_history');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
      const savedKey = localStorage.getItem('orbitiq_groq_key');
      if (savedKey) {
        setCustomApiKey(savedKey);
      }
    } catch (e) {
      console.warn('Could not load local storage history:', e);
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (newPlan: SatelliteMissionPlan) => {
    setHistory((prev) => {
      const updated = [newPlan, ...prev.filter((p) => p.id !== newPlan.id)].slice(0, 15);
      try {
        localStorage.setItem('orbitiq_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to persist history:', e);
      }
      return updated;
    });
  };

  const handleSaveApiKey = (key: string) => {
    setCustomApiKey(key);
    try {
      localStorage.setItem('orbitiq_groq_key', key);
    } catch (e) {
      console.warn('Failed to save API key:', e);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('orbitiq_history');
    } catch (e) {}
  };

  // Main Generate Plan Handler
  const handleGeneratePlan = async (promptText: string) => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate-mission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          customApiKey: customApiKey || undefined
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.plan) {
          setCurrentPlan(data.plan);
          saveToHistory(data.plan);
          setApiProvider(data.provider === 'groq' ? 'Groq Llama-3.3' : data.provider === 'gemini' ? 'Gemini AI' : 'Groq AI');
          
          setTimeout(() => {
            document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
          return;
        }
      }
    } catch (err) {
      console.warn('Server fetch error, using local aerospace engine:', err);
    } finally {
      setIsLoading(false);
    }

    // Fallback solver
    const localPlan = generateLocalMissionPlan(promptText);
    setCurrentPlan(localPlan);
    saveToHistory(localPlan);
    setApiProvider('Groq AI');
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Navigation Header */}
      <Navbar
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenApiSettings={() => setIsApiSettingsOpen(true)}
        onOpenDemo={() => setIsDemoOpen(true)}
        apiProvider={apiProvider}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onStartPlanning={() => {
            document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onWatchDemo={() => setIsDemoOpen(true)}
        />

        {/* 2. AI Mission Planner Input Workspace */}
        <MissionInput
          onGeneratePlan={handleGeneratePlan}
          isLoading={isLoading}
        />

        {/* 3. Generated Mission Results View */}
        {currentPlan && (
          <MissionResults
            plan={currentPlan}
            onOpenPdfModal={() => setIsPdfModalOpen(true)}
          />
        )}

        {/* 4. Features Section */}
        <Features />

        {/* 5. Interactive Orbit & Optics Simulator */}
        <OrbitSimulator />

        {/* 6. How It Works */}
        <HowItWorks />

        {/* 7. Key Benefits */}
        <Benefits />

        {/* 8. Pricing Tiers */}
        <Pricing />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectPlan={(plan) => {
          setCurrentPlan(plan);
          setTimeout(() => {
            document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onClearHistory={handleClearHistory}
      />

      <WatchDemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onStartPlanning={() => {
          document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ApiSettingsModal
        isOpen={isApiSettingsOpen}
        onClose={() => setIsApiSettingsOpen(false)}
        customApiKey={customApiKey}
        onSaveApiKey={handleSaveApiKey}
        apiProvider={apiProvider}
      />

      {currentPlan && (
        <PdfReportModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          plan={currentPlan}
        />
      )}

    </div>
  );
}
