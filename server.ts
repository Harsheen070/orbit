import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { generateLocalMissionPlan, calculateOrbitPhysics, generateGroundTrack } from './src/services/aerospaceSolver.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'OrbitIQ Server',
      groqConfigured: Boolean(process.env.GROQ_API_KEY),
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // Main Mission Planning API endpoint
  app.post('/api/generate-mission', async (req, res) => {
    try {
      const { prompt, customApiKey } = req.body;
      if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
        return res.status(400).json({ error: 'Mission objective prompt is required.' });
      }

      const groqKey = customApiKey || process.env.GROQ_API_KEY;
      const geminiKey = process.env.GEMINI_API_KEY;

      const systemPrompt = `You are OrbitIQ, an expert AI Aerospace Mission Planner.
Analyze the user's satellite mission objective prompt and produce a detailed, JSON-formatted satellite mission specification.

Respond ONLY with valid JSON matching this exact structure:
{
  "targetRegion": "Specific geographic target region or Earth coverage area",
  "confidenceScore": 95,
  "satelliteType": {
    "name": "e.g. 6U CubeSat / MicroSat / SmallSat",
    "category": "e.g. Nanosatellite / Micro-Satellite",
    "massKg": 12,
    "dimensions": "30cm x 20cm x 10cm",
    "powerWatts": 45,
    "description": "Brief description of satellite bus"
  },
  "orbit": {
    "name": "e.g. Sun-Synchronous Orbit (SSO)",
    "code": "SSO",
    "altitudeKm": 550,
    "inclinationDeg": 97.6,
    "periodMinutes": 95.6,
    "revisitTimeHours": 12,
    "repeatCycleDays": 3,
    "eccentricity": 0.001,
    "velocityKmS": 7.59,
    "suitableLaunchVehicles": ["ISRO PSLV", "SpaceX Falcon 9", "Rocket Lab Electron"],
    "description": "Explanation of why this orbit is optimal"
  },
  "payload": {
    "primarySensor": "Full sensor name",
    "spectralBands": ["Band 1", "Band 2"],
    "resolutionGsdMeters": 3.5,
    "swathWidthKm": 40,
    "dataRateMbps": 150,
    "onboardStorageGb": 128,
    "massKg": 4.5,
    "powerConsumptionWatts": 18,
    "description": "Description of optics and sensor capabilities"
  },
  "duration": {
    "operationalLifeYears": 5,
    "deorbitPlanYears": 2,
    "phaseTimeline": [
      { "phase": "PDR & CDR Phase", "months": 6 },
      { "phase": "AIT & Testing", "months": 8 },
      { "phase": "Launch & Commissioning", "months": 3 },
      { "phase": "Primary Operations", "months": 36 }
    ]
  },
  "budget": {
    "totalEstimatedUSDMin": 1200000,
    "totalEstimatedUSDMax": 2800000,
    "currency": "USD",
    "breakdown": [
      { "category": "Satellite Bus & Manufacturing", "costMinUSD": 420000, "costMaxUSD": 980000, "percentage": 35 },
      { "category": "Payload Sensors & Integration", "costMinUSD": 300000, "costMaxUSD": 700000, "percentage": 25 },
      { "category": "Launch Services & Insertion", "costMinUSD": 240000, "costMaxUSD": 560000, "percentage": 20 },
      { "category": "Ground Station & Operations", "costMinUSD": 144000, "costMaxUSD": 336000, "percentage": 12 },
      { "category": "Insurance & Contingency", "costMinUSD": 96000, "costMaxUSD": 224000, "percentage": 8 }
    ]
  },
  "risks": [
    {
      "title": "Risk title",
      "category": "Payload/Optical",
      "severity": "High",
      "mitigation": "Mitigation strategy"
    }
  ],
  "aiMissionSummary": "A concise 2-3 sentence executive summary of the mission plan.",
  "technicalReport": "# Technical Feasibility Report\\nFull aerospace markdown report describing orbital trade-offs, payload optics, ground communication, and financial breakdown."
}`;

      // 1. Prefer Groq API if key is present
      if (groqKey) {
        try {
          console.log('Generating mission plan using Groq API...');
          const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${groqKey}`
            },
            body: JSON.stringify({
              model: 'llama-3.3-70b-versatile',
              messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: `Mission Objective: "${prompt}"` }
              ],
              temperature: 0.2,
              response_format: { type: 'json_object' }
            })
          });

          if (response.ok) {
            const data = await response.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              const parsed = JSON.parse(content);
              
              // Validate physics & attach ground track
              const altitude = parsed.orbit?.altitudeKm || 550;
              const physics = calculateOrbitPhysics(altitude, parsed.orbit?.inclinationDeg);
              
              const plan = {
                id: `groq-${Date.now()}`,
                timestamp: Date.now(),
                missionObjective: prompt,
                targetRegion: parsed.targetRegion || 'Global Earth Target',
                confidenceScore: parsed.confidenceScore || 95,
                satelliteType: parsed.satelliteType,
                orbit: {
                  ...parsed.orbit,
                  periodMinutes: physics.periodMinutes,
                  velocityKmS: physics.velocityKmS,
                  inclinationDeg: physics.inclinationDeg
                },
                payload: parsed.payload,
                duration: parsed.duration,
                budget: parsed.budget,
                risks: parsed.risks || [],
                aiMissionSummary: parsed.aiMissionSummary,
                technicalReport: parsed.technicalReport,
                groundTrackCoords: generateGroundTrack(altitude, physics.inclinationDeg)
              };

              return res.json({ success: true, provider: 'groq', plan });
            }
          } else {
            const errText = await response.text();
            console.warn('Groq API returned error status:', response.status, errText);
          }
        } catch (groqErr) {
          console.error('Groq API error:', groqErr);
        }
      }

      // 2. Fallback to Gemini API if available
      if (geminiKey) {
        try {
          console.log('Generating mission plan using Gemini API...');
          const ai = new GoogleGenAI({ apiKey: geminiKey });
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${systemPrompt}\n\nMission Objective: "${prompt}"`,
            config: {
              responseMimeType: 'application/json'
            }
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            const altitude = parsed.orbit?.altitudeKm || 550;
            const physics = calculateOrbitPhysics(altitude, parsed.orbit?.inclinationDeg);

            const plan = {
              id: `gemini-${Date.now()}`,
              timestamp: Date.now(),
              missionObjective: prompt,
              targetRegion: parsed.targetRegion || 'Global Target',
              confidenceScore: parsed.confidenceScore || 96,
              satelliteType: parsed.satelliteType,
              orbit: {
                ...parsed.orbit,
                periodMinutes: physics.periodMinutes,
                velocityKmS: physics.velocityKmS,
                inclinationDeg: physics.inclinationDeg
              },
              payload: parsed.payload,
              duration: parsed.duration,
              budget: parsed.budget,
              risks: parsed.risks || [],
              aiMissionSummary: parsed.aiMissionSummary,
              technicalReport: parsed.technicalReport,
              groundTrackCoords: generateGroundTrack(altitude, physics.inclinationDeg)
            };

            return res.json({ success: true, provider: 'gemini', plan });
          }
        } catch (geminiErr) {
          console.error('Gemini API error:', geminiErr);
        }
      }

      // 3. Fallback to high-precision domain local aerospace solver
      console.log('Using Aerospace Mission Solver Engine for offline synthesis...');
      const localPlan = generateLocalMissionPlan(prompt);
      return res.json({ success: true, provider: 'local-aerospace-solver', plan: localPlan });

    } catch (err: any) {
      console.error('Mission plan generation server error:', err);
      const fallbackPlan = generateLocalMissionPlan(req.body?.prompt || 'Satellite Mission');
      return res.json({ success: true, provider: 'fallback', plan: fallbackPlan });
    }
  });

  // Vite development vs production static server setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OrbitIQ Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
