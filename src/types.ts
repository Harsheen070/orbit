export interface SatelliteType {
  name: string;
  category: string;
  massKg: number;
  dimensions: string;
  powerWatts: number;
  description: string;
}

export interface OrbitDetails {
  name: string;
  code: 'SSO' | 'LEO' | 'MEO' | 'GEO' | 'MOLNIYA' | 'EQUATORIAL';
  altitudeKm: number;
  inclinationDeg: number;
  periodMinutes: number;
  revisitTimeHours: number;
  repeatCycleDays: number;
  eccentricity: number;
  velocityKmS: number;
  suitableLaunchVehicles: string[];
  description: string;
}

export interface PayloadDetails {
  primarySensor: string;
  spectralBands: string[];
  resolutionGsdMeters: number;
  swathWidthKm: number;
  dataRateMbps: number;
  onboardStorageGb: number;
  massKg: number;
  powerConsumptionWatts: number;
  description: string;
}

export interface PhaseItem {
  phase: string;
  months: number;
}

export interface MissionDuration {
  operationalLifeYears: number;
  deorbitPlanYears: number;
  phaseTimeline: PhaseItem[];
}

export interface CostBreakdownItem {
  category: string;
  costMinUSD: number;
  costMaxUSD: number;
  percentage: number;
}

export interface BudgetDetails {
  totalEstimatedUSDMin: number;
  totalEstimatedUSDMax: number;
  currency: string;
  breakdown: CostBreakdownItem[];
}

export interface RiskItem {
  title: string;
  category: 'Orbital/Environmental' | 'Operational/Thermal' | 'Payload/Optical' | 'Communications' | 'Financial/Launch';
  severity: 'Low' | 'Medium' | 'High';
  mitigation: string;
}

export interface SatelliteMissionPlan {
  id: string;
  timestamp: number;
  missionObjective: string;
  targetRegion: string;
  confidenceScore: number;
  
  satelliteType: SatelliteType;
  orbit: OrbitDetails;
  payload: PayloadDetails;
  duration: MissionDuration;
  budget: BudgetDetails;
  risks: RiskItem[];
  
  aiMissionSummary: string;
  technicalReport: string;
  
  groundTrackCoords?: { lat: number; lng: number }[];
}

export interface PresetTestCase {
  id: string;
  title: string;
  prompt: string;
  category: string;
  location: string;
  description: string;
}

export interface UserPreferences {
  customApiKey?: string;
  apiProvider?: 'groq' | 'auto';
  selectedModel?: string;
}
