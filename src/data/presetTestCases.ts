import { PresetTestCase } from '../types';

export const PRESET_TEST_CASES: PresetTestCase[] = [
  {
    id: 'test-1',
    title: 'Wildfire Monitoring',
    prompt: 'Monitor forest fires in Jammu & Kashmir.',
    category: 'Disaster Management',
    location: 'Jammu & Kashmir, India',
    description: 'High thermal sensitivity imaging in mountainous pine forests.'
  },
  {
    id: 'test-2',
    title: 'Brahmaputra Flood Tracking',
    prompt: 'Monitor floods in Assam',
    category: 'Hydrology & Floods',
    location: 'Assam / Brahmaputra Basin',
    description: 'Synthetic Aperture Radar (SAR) for cloud-penetrating flood mapping.'
  },
  {
    id: 'test-3',
    title: 'Illegal Mining Observation',
    prompt: 'Track illegal mining in Rajasthan',
    category: 'Resource Protection',
    location: 'Rajasthan, India',
    description: 'Sub-meter optical surface excavation tracking and change detection.'
  },
  {
    id: 'test-4',
    title: 'Crop Health & Yield Monitoring',
    prompt: 'Observe crop health in Punjab',
    category: 'Precision Agriculture',
    location: 'Punjab, India',
    description: 'Multispectral NDVI/EVI vegetation index assessment.'
  },
  {
    id: 'test-5',
    title: 'Glacier Melt Dynamics',
    prompt: 'Monitor Himalayan glacier melting',
    category: 'Climate & Cryosphere',
    location: 'Himalayan Range',
    description: 'Altimetry and stereo-optical topographic elevation mapping.'
  },
  {
    id: 'test-6',
    title: 'Marine Oil & Plastic Pollution',
    prompt: 'Detect marine pollution in the Indian Ocean',
    category: 'Oceanography',
    location: 'Indian Ocean EEZ',
    description: 'Wide-swath optical multispectral & SAR oil slick discrimination.'
  }
];
