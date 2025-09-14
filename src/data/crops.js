// Crop database with Indian agricultural data
const crops = {
  'rice': {
    name: 'Rice (चावल)',
    seasons: ['kharif'],
    soilTypes: ['clay', 'clayey-loam', 'alluvial'],
    waterRequirement: 'high',
    temperatureRange: { min: 20, max: 35 },
    rainfallRequirement: { min: 100, max: 200 },
    growthPeriod: '90-120 days',
    fertilizer: {
      nitrogen: 'High',
      phosphorus: 'Medium', 
      potassium: 'Medium'
    },
    marketDemand: 'Very High',
    avgYield: '3-4 tons/hectare',
    diseases: ['Blast', 'Bacterial Blight', 'Sheath Blight'],
    tips: [
      'Maintain 2-5 cm water level in field',
      'Use certified seeds for better yield',
      'Apply organic matter regularly'
    ]
  },
  'wheat': {
    name: 'Wheat (गेहूं)',
    seasons: ['rabi'],
    soilTypes: ['loam', 'clay-loam', 'alluvial'],
    waterRequirement: 'medium',
    temperatureRange: { min: 10, max: 25 },
    rainfallRequirement: { min: 30, max: 100 },
    growthPeriod: '110-130 days',
    fertilizer: {
      nitrogen: 'High',
      phosphorus: 'High',
      potassium: 'Medium'
    },
    marketDemand: 'Very High',
    avgYield: '3-5 tons/hectare',
    diseases: ['Rust', 'Smut', 'Powdery Mildew'],
    tips: [
      'Sow at optimal time (November-December)',
      'Ensure proper drainage',
      'Use balanced fertilization'
    ]
  },
  'cotton': {
    name: 'Cotton (कपास)',
    seasons: ['kharif'],
    soilTypes: ['black', 'alluvial', 'sandy-loam'],
    waterRequirement: 'medium',
    temperatureRange: { min: 20, max: 35 },
    rainfallRequirement: { min: 60, max: 120 },
    growthPeriod: '150-180 days',
    fertilizer: {
      nitrogen: 'High',
      phosphorus: 'Medium',
      potassium: 'High'
    },
    marketDemand: 'High',
    avgYield: '1.5-2.5 tons/hectare',
    diseases: ['Bollworm', 'Bacterial Blight', 'Fusarium Wilt'],
    tips: [
      'Use Bt cotton varieties',
      'Integrated pest management essential',
      'Maintain proper plant spacing'
    ]
  },
  'sugarcane': {
    name: 'Sugarcane (गन्ना)',
    seasons: ['perennial'],
    soilTypes: ['loam', 'clay-loam', 'alluvial'],
    waterRequirement: 'very-high',
    temperatureRange: { min: 20, max: 35 },
    rainfallRequirement: { min: 75, max: 150 },
    growthPeriod: '10-12 months',
    fertilizer: {
      nitrogen: 'Very High',
      phosphorus: 'Medium',
      potassium: 'High'
    },
    marketDemand: 'High',
    avgYield: '60-80 tons/hectare',
    diseases: ['Red Rot', 'Smut', 'Wilt'],
    tips: [
      'Ensure continuous water supply',
      'Use disease-resistant varieties',
      'Proper fertilizer scheduling important'
    ]
  },
  'maize': {
    name: 'Maize (मक्का)',
    seasons: ['kharif', 'rabi'],
    soilTypes: ['loam', 'sandy-loam', 'alluvial'],
    waterRequirement: 'medium',
    temperatureRange: { min: 15, max: 35 },
    rainfallRequirement: { min: 50, max: 100 },
    growthPeriod: '90-110 days',
    fertilizer: {
      nitrogen: 'High',
      phosphorus: 'Medium',
      potassium: 'Medium'
    },
    marketDemand: 'High',
    avgYield: '4-6 tons/hectare',
    diseases: ['Borer', 'Leaf Blight', 'Downy Mildew'],
    tips: [
      'Hybrid varieties give better yield',
      'Proper drainage essential',
      'Apply balanced nutrition'
    ]
  },
  'soybean': {
    name: 'Soybean (सोयाबीन)',
    seasons: ['kharif'],
    soilTypes: ['black', 'clay-loam', 'alluvial'],
    waterRequirement: 'medium',
    temperatureRange: { min: 20, max: 32 },
    rainfallRequirement: { min: 60, max: 120 },
    growthPeriod: '90-120 days',
    fertilizer: {
      nitrogen: 'Low', // Fixes nitrogen
      phosphorus: 'High',
      potassium: 'Medium'
    },
    marketDemand: 'Very High',
    avgYield: '1.5-2.5 tons/hectare',
    diseases: ['Rust', 'Bacterial Pustule', 'Mosaic Virus'],
    tips: [
      'Inoculate seeds with Rhizobium',
      'Avoid waterlogging',
      'Use recommended varieties'
    ]
  }
};

// Soil types and their characteristics
const soilTypes = {
  'black': {
    name: 'Black Soil (काली मिट्टी)',
    characteristics: ['High water retention', 'Rich in nutrients', 'Good for cotton and soybean'],
    pH: '6.5-8.0',
    drainage: 'Poor to moderate'
  },
  'alluvial': {
    name: 'Alluvial Soil (जलोढ़ मिट्टी)',
    characteristics: ['Very fertile', 'Good water retention', 'Suitable for most crops'],
    pH: '6.0-7.5',
    drainage: 'Good'
  },
  'clay': {
    name: 'Clay Soil (चिकनी मिट्टी)',
    characteristics: ['High water retention', 'Poor drainage', 'Good for rice'],
    pH: '6.0-7.0',
    drainage: 'Poor'
  },
  'sandy': {
    name: 'Sandy Soil (बलुई मिट्टी)',
    characteristics: ['Good drainage', 'Low water retention', 'Easy to work'],
    pH: '6.0-7.5',
    drainage: 'Excellent'
  },
  'loam': {
    name: 'Loam Soil (दोमट मिट्टी)',
    characteristics: ['Balanced soil', 'Good for most crops', 'Ideal farming soil'],
    pH: '6.0-7.5',
    drainage: 'Good'
  }
};

// Weather conditions and crop suitability
const weatherConditions = {
  'hot_humid': {
    name: 'Hot and Humid',
    suitableCrops: ['rice', 'sugarcane', 'cotton'],
    temperature: '>30°C',
    humidity: '>70%'
  },
  'moderate': {
    name: 'Moderate Climate',
    suitableCrops: ['maize', 'wheat', 'soybean'],
    temperature: '20-30°C',
    humidity: '40-70%'
  },
  'cool_dry': {
    name: 'Cool and Dry',
    suitableCrops: ['wheat', 'gram', 'mustard'],
    temperature: '<20°C',
    humidity: '<40%'
  }
};

// Seasons in Indian agriculture
const seasons = {
  'kharif': {
    name: 'Kharif (खरीफ)',
    months: 'June-November',
    description: 'Monsoon season crops',
    characteristics: ['High rainfall', 'Warm weather', 'Monsoon dependent']
  },
  'rabi': {
    name: 'Rabi (रबी)',
    months: 'November-April',
    description: 'Winter season crops',
    characteristics: ['Cool weather', 'Irrigation dependent', 'Good for wheat']
  },
  'zaid': {
    name: 'Zaid (जायद)',
    months: 'April-June',
    description: 'Summer season crops',
    characteristics: ['Hot weather', 'Irrigation essential', 'Limited crops']
  }
};

module.exports = {
  crops,
  soilTypes,
  weatherConditions,
  seasons
};