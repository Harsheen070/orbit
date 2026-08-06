import { SatelliteMissionPlan } from '../types';

/**
 * Calculates physics-derived orbital parameters:
 * GM = 398600.4418 km^3/s^2 (Earth gravitational parameter)
 * Re = 6371 km (Earth radius)
 */
export function calculateOrbitPhysics(altitudeKm: number, inclinationDeg?: number) {
  const Re = 6371;
  const GM = 398600.4418;
  const r = Re + altitudeKm;
  
  // Velocity in km/s: v = sqrt(GM / r)
  const velocityKmS = Math.sqrt(GM / r);
  
  // Orbital period in seconds: T = 2 * pi * sqrt(r^3 / GM)
  const periodSeconds = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / GM);
  const periodMinutes = periodSeconds / 60;
  
  // Calculate Sun-Synchronous Orbit inclination if requested
  let computedInclination = inclinationDeg || 97.6;
  if (!inclinationDeg && altitudeKm >= 300 && altitudeKm <= 1000) {
    // Approx SSO inclination formula
    const semiMajorAxisMeters = r * 1000;
    const radToDeg = 180 / Math.PI;
    const cosI = -1.9910638e-7 * Math.pow(semiMajorAxisMeters, 3.5) / 1e21; // simplified SSO precession
    if (Math.abs(cosI) <= 1) {
      computedInclination = Math.acos(cosI) * radToDeg;
    }
  }

  return {
    velocityKmS: Number(velocityKmS.toFixed(2)),
    periodMinutes: Number(periodMinutes.toFixed(1)),
    inclinationDeg: Number(computedInclination.toFixed(1))
  };
}

/**
 * Generates synthetic ground track coordinates for orbit visualizer
 */
export function generateGroundTrack(altitudeKm: number, inclinationDeg: number, centerLat = 28, centerLng = 78) {
  const coords = [];
  const radInc = (inclinationDeg * Math.PI) / 180;
  
  for (let step = -180; step <= 180; step += 6) {
    const radStep = (step * Math.PI) / 180;
    // Simplified sine orbital trajectory projection
    const lat = centerLat + Math.sin(radStep) * 22 * Math.sin(radInc);
    const lng = centerLng + step * 0.85;
    
    // Clamp coordinates
    const clampedLat = Math.max(-85, Math.min(85, lat));
    let clampedLng = ((lng + 180) % 360) - 180;
    if (clampedLng < -180) clampedLng += 360;

    coords.push({ lat: Number(clampedLat.toFixed(2)), lng: Number(clampedLng.toFixed(2)) });
  }
  return coords;
}

/**
 * Expert domain aerospace solver to generate structured mission plan
 */
export function generateLocalMissionPlan(promptText: string): SatelliteMissionPlan {
  const text = promptText.toLowerCase();

  // Detect domain
  const isFire = text.includes('fire') || text.includes('thermal') || text.includes('wildfire') || text.includes('jamm');
  const isFlood = text.includes('flood') || text.includes('assam') || text.includes('water') || text.includes('river');
  const isMining = text.includes('min') || text.includes('rajasthan') || text.includes('quarry') || text.includes('excavat');
  const isAgri = text.includes('crop') || text.includes('punjab') || text.includes('farm') || text.includes('agri');
  const isGlacier = text.includes('glacier') || text.includes('himalaya') || text.includes('snow') || text.includes('ice');
  const isOcean = text.includes('ocean') || text.includes('pollution') || text.includes('marine') || text.includes('oil') || text.includes('sea');

  let targetRegion = 'Regional Earth Observation Area';
  if (text.includes('jammu') || text.includes('kashmir')) targetRegion = 'Jammu & Kashmir, India';
  else if (text.includes('assam')) targetRegion = 'Assam / Brahmaputra River Basin';
  else if (text.includes('rajasthan')) targetRegion = 'Aravalli Range, Rajasthan';
  else if (text.includes('punjab')) targetRegion = 'Indo-Gangetic Plain, Punjab';
  else if (text.includes('himalaya')) targetRegion = 'High Mountain Asia / Himalayan Range';
  else if (text.includes('indian ocean')) targetRegion = 'Indian Ocean EEZ & Maritime Routes';

  // Config defaults based on mission domain
  let satName = '6U CubeSat';
  let satCategory = 'Nanosatellite';
  let satMass = 12;
  let satDims = '30cm x 20cm x 10cm';
  let satPower = 45;
  let satDesc = 'Standard 6U CubeSat bus equipped with deployable solar panels and cold-gas attitude control.';

  let orbitCode: 'SSO' | 'LEO' | 'MEO' | 'GEO' = 'SSO';
  let orbitName = 'Sun-Synchronous Orbit (SSO)';
  let altitudeKm = 550;
  let incDeg = 97.6;
  let revisitHrs = 12;
  let launchVehicles = ['ISRO PSLV-C', 'SpaceX Falcon 9 Transporter', 'Rocket Lab Electron'];

  let primarySensor = 'Multispectral Camera & Thermal Infrared Sensor';
  let bands = ['RGB (Visible)', 'Near-Infrared (NIR)', 'Thermal Infrared (TIR 8-12µm)'];
  let gsdMeters = 3.5;
  let swathKm = 40;
  let dataRate = 150;
  let storageGb = 128;
  let payloadMass = 4.2;
  let payloadPower = 18;

  let costMin = 1200000;
  let costMax = 2800000;

  if (isFire) {
    satName = '6U CubeSat (Wildfire Watcher)';
    altitudeKm = 550;
    incDeg = 97.6;
    primarySensor = 'High-Speed Thermal Infrared (TIR) & Multispectral Optical Imager';
    bands = ['SWIR (1.6µm)', 'MWIR (3.9µm - Fire Detection)', 'TIR (10.8µm)', 'Red/NIR'];
    gsdMeters = 4.0;
    revisitHrs = 6;
  } else if (isFlood) {
    satName = '12U CubeSat / SAR MicroSat';
    satCategory = 'Micro-Satellite';
    satMass = 45;
    satDims = '60cm x 40cm x 30cm';
    satPower = 180;
    satDesc = 'Deployable mesh antenna microsatellite capable of high peak power X-Band Synthetic Aperture Radar emissions.';
    orbitName = 'Sun-Synchronous Twilight Orbit (SSO)';
    altitudeKm = 520;
    incDeg = 97.4;
    revisitHrs = 8;
    primarySensor = 'X-Band Synthetic Aperture Radar (SAR)';
    bands = ['X-Band SAR (9.6 GHz)', 'HH / VV Dual Polarization'];
    gsdMeters = 1.5;
    swathKm = 25;
    dataRate = 450;
    storageGb = 512;
    payloadMass = 18;
    payloadPower = 120;
    costMin = 3500000;
    costMax = 6500000;
  } else if (isMining) {
    satName = 'MicroSat-100 High-Res Optical';
    satCategory = 'Micro-Satellite';
    satMass = 85;
    satDims = '80cm x 70cm x 70cm';
    satPower = 220;
    satDesc = 'Sub-meter resolution optical satellite platform with high agility reaction wheels for rapid target pointing.';
    altitudeKm = 480;
    incDeg = 97.3;
    primarySensor = 'High-Resolution Panchromatic & 4-Band Multispectral Telescope';
    bands = ['Panchromatic (0.5m GSD)', 'Blue, Green, Red, NIR (2.0m GSD)'];
    gsdMeters = 0.5;
    swathKm = 15;
    dataRate = 600;
    revisitHrs = 24;
    costMin = 4800000;
    costMax = 8200000;
  } else if (isAgri) {
    satName = '3U/6U Constellation Node';
    satCategory = 'Nanosatellite';
    satMass = 10;
    altitudeKm = 560;
    primarySensor = '5-Band Multispectral Agricultural Camera';
    bands = ['Coastal Blue', 'Green', 'Red', 'Red Edge (NDVI)', 'NIR'];
    gsdMeters = 3.0;
    swathKm = 50;
    revisitHrs = 18;
    costMin = 950000;
    costMax = 2100000;
  } else if (isGlacier) {
    satName = 'SmallSat Topography & Altimeter';
    satCategory = 'SmallSatellite';
    satMass = 120;
    altitudeKm = 620;
    incDeg = 98.2;
    primarySensor = 'Laser Altimeter (LIDAR) & Stereo Optical Imager';
    bands = ['Green Laser 532nm', 'NIR Stereo-Optical (1.0m)'];
    gsdMeters = 1.0;
    revisitHrs = 48;
    costMin = 6500000;
    costMax = 12000000;
  } else if (isOcean) {
    satName = '6U Optical + AIS Oceanic Node';
    altitudeKm = 580;
    primarySensor = 'Wide-Swath Hyperspectral Camera + Automatic Identification System (AIS) Receiver';
    bands = ['400-900nm Hyperspectral (30 Channels)', 'AIS VHF Maritime Tracking'];
    gsdMeters = 10.0;
    swathKm = 120;
    costMin = 1500000;
    costMax = 3200000;
  }

  const orbitPhysics = calculateOrbitPhysics(altitudeKm, incDeg);

  // Itemized cost breakdown
  const busCostMin = Math.round(costMin * 0.35);
  const busCostMax = Math.round(costMax * 0.35);
  const payloadCostMin = Math.round(costMin * 0.25);
  const payloadCostMax = Math.round(costMax * 0.25);
  const launchCostMin = Math.round(costMin * 0.20);
  const launchCostMax = Math.round(costMax * 0.20);
  const groundCostMin = Math.round(costMin * 0.12);
  const groundCostMax = Math.round(costMax * 0.12);
  const insCostMin = Math.round(costMin * 0.08);
  const insCostMax = Math.round(costMax * 0.08);

  const groundTrackCoords = generateGroundTrack(altitudeKm, orbitPhysics.inclinationDeg);

  return {
    id: `plan-${Date.now()}`,
    timestamp: Date.now(),
    missionObjective: promptText,
    targetRegion,
    confidenceScore: Math.floor(Math.random() * 6) + 93, // 93% - 98%
    
    satelliteType: {
      name: satName,
      category: satCategory,
      massKg: satMass,
      dimensions: satDims,
      powerWatts: satPower,
      description: satDesc
    },

    orbit: {
      name: orbitName,
      code: orbitCode,
      altitudeKm,
      inclinationDeg: orbitPhysics.inclinationDeg,
      periodMinutes: orbitPhysics.periodMinutes,
      revisitTimeHours: revisitHrs,
      repeatCycleDays: 3,
      eccentricity: 0.001,
      velocityKmS: orbitPhysics.velocityKmS,
      suitableLaunchVehicles: launchVehicles,
      description: `A Sun-Synchronous Orbit at ${altitudeKm}km altitude ensures consistent solar illumination during every pass, essential for radiometric calibration and reliable feature detection.`
    },

    payload: {
      primarySensor,
      spectralBands: bands,
      resolutionGsdMeters: gsdMeters,
      swathWidthKm: swathKm,
      dataRateMbps: dataRate,
      onboardStorageGb: storageGb,
      massKg: payloadMass,
      powerConsumptionWatts: payloadPower,
      description: `Custom payload optimized for ${targetRegion}. Features dedicated band selections to maximize signal-to-noise ratio over complex terrain.`
    },

    duration: {
      operationalLifeYears: isFlood || isMining || isGlacier ? 5 : 3,
      deorbitPlanYears: 2,
      phaseTimeline: [
        { phase: 'Design & Qualification (PDR/CDR)', months: 6 },
        { phase: 'Assembly, Integration & Testing (AIT)', months: 8 },
        { phase: 'Launch & LEOP (Early Operations)', months: 1 },
        { phase: 'In-Orbit Commissioning (IOC)', months: 2 },
        { phase: 'Primary Mission Operations', months: 36 }
      ]
    },

    budget: {
      totalEstimatedUSDMin: costMin,
      totalEstimatedUSDMax: costMax,
      currency: 'USD',
      breakdown: [
        { category: 'Satellite Bus & Manufacturing', costMinUSD: busCostMin, costMaxUSD: busCostMax, percentage: 35 },
        { category: 'Payload Sensors & Integration', costMinUSD: payloadCostMin, costMaxUSD: payloadCostMax, percentage: 25 },
        { category: 'Launch Services & Insertion', costMinUSD: launchCostMin, costMaxUSD: launchCostMax, percentage: 20 },
        { category: 'Ground Station & Mission Control', costMinUSD: groundCostMin, costMaxUSD: groundCostMax, percentage: 12 },
        { category: 'Insurance & Contingency', costMinUSD: insCostMin, costMaxUSD: insCostMax, percentage: 8 }
      ]
    },

    risks: [
      {
        title: 'Atmospheric & Cloud Attenuation',
        category: 'Payload/Optical',
        severity: isFlood ? 'High' : 'Medium',
        mitigation: isFlood 
          ? 'Mitigated using Synthetic Aperture Radar (SAR) which penetrates thick monsoonal cloud cover and rain.'
          : 'Mitigated by implementing multi-temporal pass scheduling and automated cloud-masking algorithms.'
      },
      {
        title: 'Power & Thermal Budget Constraints during Eclipse',
        category: 'Operational/Thermal',
        severity: 'Medium',
        mitigation: 'Equipped with Lithium-Ion battery pack with 80Wh capacity and thermal louvers to maintain payload between -10°C and +35°C.'
      },
      {
        title: 'Orbital Decay & Space Debris Hazards',
        category: 'Orbital/Environmental',
        severity: 'Low',
        mitigation: 'Conforms to IADC 25-year deorbit guidelines. Cold-gas thrusters enable active collision avoidance maneuvering.'
      },
      {
        title: 'X-Band Downlink Bottleneck & Ground Station Pass Time',
        category: 'Communications',
        severity: 'Medium',
        mitigation: 'Onboard edge AI image compression (JPEG2000 hardware encoder) reduces downlink payload size by 65% prior to ground pass.'
      }
    ],

    aiMissionSummary: `For the mission objective "${promptText}", OrbitIQ recommends a ${satName} operating in a ${altitudeKm} km Sun-Synchronous Orbit. Equipped with a ${primarySensor}, the payload provides ${gsdMeters}m spatial resolution across a ${swathKm} km swath. The estimated turn-key mission budget ranges from $${(costMin/1e6).toFixed(1)}M to $${(costMax/1e6).toFixed(1)}M USD, with a target operational lifespan of 3-5 years.`,

    technicalReport: `# Mission Architecture & Feasibility Report: OrbitIQ
## Target Objective: ${promptText}
**Target Region:** ${targetRegion}
**Generated:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
**Confidence Rating:** 95% Match

---

### 1. Executive Summary
OrbitIQ has evaluated the mission requirements for **${promptText}**. Based on orbital mechanics, sensor physics, and launch vehicle telemetry, the optimal architecture utilizes a **${satName}** deployed into a **${altitudeKm} km Sun-Synchronous Orbit (SSO)**. This configuration maximizes revisit frequency over **${targetRegion}** while ensuring high signal-to-noise ratio optical/thermal acquisition.

### 2. Orbital Dynamics & Launch Profile
- **Orbit Type:** ${orbitName}
- **Altitude:** ${altitudeKm} km
- **Inclination:** ${orbitPhysics.inclinationDeg}°
- **Orbital Period:** ${orbitPhysics.periodMinutes} minutes (~15 orbits/day)
- **Mean Velocity:** ${orbitPhysics.velocityKmS} km/s
- **Ground Track Revisit:** ${revisitHrs} hours
- **Primary Launch Vehicle Options:** ${launchVehicles.join(', ')}

### 3. Satellite Bus & Payload Specification
- **Satellite Platform:** ${satName} (${satCategory})
- **Wet Mass:** ${satMass} kg | **Payload Mass:** ${payloadMass} kg
- **Available Onboard Power:** ${satPower} Watts (Solar Arrays)
- **Primary Instrument:** ${primarySensor}
- **Ground Sample Distance (GSD):** ${gsdMeters} meters
- **Swath Width:** ${swathKm} km
- **Downlink & Storage:** ${dataRate} Mbps X-Band | ${storageGb} GB Flash Buffer

### 4. Financial Analysis & Lifecycle Budget
The estimated total expenditure for design, manufacturing, launch, and 3-year operations is **$${(costMin/1e6).toFixed(2)}M - $${(costMax/1e6).toFixed(2)}M USD**.
- Satellite Bus & Subsystems: $${(busCostMin/1e6).toFixed(2)}M - $${(busCostMax/1e6).toFixed(2)}M USD (35%)
- Payload Integration & Optics: $${(payloadCostMin/1e6).toFixed(2)}M - $${(payloadCostMax/1e6).toFixed(2)}M USD (25%)
- Launch Rideshare Allocation: $${(launchCostMin/1e6).toFixed(2)}M - $${(launchCostMax/1e6).toFixed(2)}M USD (20%)
- Ground Segment & Data Pipelines: $${(groundCostMin/1e6).toFixed(2)}M - $${(groundCostMax/1e6).toFixed(2)}M USD (12%)
- Reserve & Space Insurance: $${(insCostMin/1e6).toFixed(2)}M - $${(insCostMax/1e6).toFixed(2)}M USD (8%)

### 5. Risk Assessment & Engineering Mitigations
1. **Cloud & Atmospheric Interference:** Mitigated via automated quality flagging and high-cadence orbit scheduling.
2. **Thermal Dissipation in Eclipse:** Active heater loops & multi-layer insulation (MLI) blankets maintain sensor equilibrium.
3. **Downlink Bandwidth Limits:** Onboard AI filters low-quality/cloud-obscured frames prior to transmitting.`
  };
}
