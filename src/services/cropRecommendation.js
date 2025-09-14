const { crops, soilTypes, weatherConditions, seasons } = require('../data/crops');
const { logger } = require('../utils/logger');

class CropRecommendationService {
  constructor() {
    this.crops = crops;
    this.soilTypes = soilTypes;
    this.weatherConditions = weatherConditions;
    this.seasons = seasons;
  }

  /**
   * Get crop recommendations based on farmer's input
   */
  recommendCrops(farmerData) {
    try {
      const {
        soilType,
        season,
        location,
        temperature,
        rainfall,
        farmSize,
        experience,
        waterAvailability
      } = farmerData;

      logger.info(`🔍 Generating recommendations for: ${JSON.stringify(farmerData)}`);

      let suitableCrops = [];
      let scores = {};

      // Analyze each crop for suitability
      Object.keys(this.crops).forEach(cropKey => {
        const crop = this.crops[cropKey];
        let score = 0;
        let reasons = [];

        // Soil compatibility (40% weightage)
        if (crop.soilTypes.includes(soilType)) {
          score += 40;
          reasons.push(`✅ Suitable for ${this.soilTypes[soilType]?.name || soilType} soil`);
        } else {
          reasons.push(`❌ Not ideal for ${this.soilTypes[soilType]?.name || soilType} soil`);
        }

        // Season compatibility (30% weightage)
        if (crop.seasons.includes(season) || crop.seasons.includes('perennial')) {
          score += 30;
          reasons.push(`✅ Perfect for ${this.seasons[season]?.name || season} season`);
        } else {
          reasons.push(`❌ Not suitable for ${this.seasons[season]?.name || season} season`);
        }

        // Temperature compatibility (15% weightage)
        if (temperature >= crop.temperatureRange.min && temperature <= crop.temperatureRange.max) {
          score += 15;
          reasons.push(`✅ Temperature range matches (${crop.temperatureRange.min}-${crop.temperatureRange.max}°C)`);
        } else {
          reasons.push(`⚠️ Temperature may not be optimal`);
        }

        // Water availability (15% weightage)
        const waterScore = this.calculateWaterCompatibility(crop.waterRequirement, waterAvailability);
        score += waterScore;
        if (waterScore > 10) {
          reasons.push(`✅ Water requirement matches availability`);
        } else {
          reasons.push(`⚠️ Water requirement may be challenging`);
        }

        scores[cropKey] = {
          score: score,
          crop: crop,
          reasons: reasons,
          suitability: this.getSuitabilityLevel(score)
        };
      });

      // Sort crops by score
      const sortedCrops = Object.keys(scores)
        .sort((a, b) => scores[b].score - scores[a].score)
        .slice(0, 3); // Top 3 recommendations

      // Format recommendations
      const recommendations = sortedCrops.map(cropKey => ({
        cropName: crops[cropKey].name,
        cropKey: cropKey,
        score: scores[cropKey].score,
        suitability: scores[cropKey].suitability,
        reasons: scores[cropKey].reasons,
        details: {
          growthPeriod: crops[cropKey].growthPeriod,
          avgYield: crops[cropKey].avgYield,
          marketDemand: crops[cropKey].marketDemand,
          waterRequirement: crops[cropKey].waterRequirement,
          fertilizer: crops[cropKey].fertilizer,
          diseases: crops[cropKey].diseases,
          tips: crops[cropKey].tips
        }
      }));

      logger.info(`✅ Generated ${recommendations.length} crop recommendations`);
      return recommendations;

    } catch (error) {
      logger.error('❌ Error generating crop recommendations:', error);
      throw error;
    }
  }

  /**
   * Calculate water compatibility score
   */
  calculateWaterCompatibility(cropWaterReq, farmerWaterAvailability) {
    const waterLevels = {
      'very-low': 1,
      'low': 2,
      'medium': 3,
      'high': 4,
      'very-high': 5
    };

    const cropLevel = waterLevels[cropWaterReq] || 3;
    const farmerLevel = waterLevels[farmerWaterAvailability] || 3;

    const difference = Math.abs(cropLevel - farmerLevel);
    
    if (difference === 0) return 15;
    if (difference === 1) return 10;
    if (difference === 2) return 5;
    return 0;
  }

  /**
   * Get suitability level based on score
   */
  getSuitabilityLevel(score) {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Very Good';
    if (score >= 40) return 'Good';
    if (score >= 20) return 'Fair';
    return 'Poor';
  }

  /**
   * Get specific crop information
   */
  getCropInfo(cropKey) {
    const crop = this.crops[cropKey];
    if (!crop) {
      throw new Error(`Crop '${cropKey}' not found`);
    }
    return crop;
  }

  /**
   * Get fertilizer recommendations for a specific crop
   */
  getFertilizerRecommendations(cropKey, farmSize) {
    const crop = this.getCropInfo(cropKey);
    const baseRecommendations = {
      urea: Math.round(farmSize * 120), // kg per hectare base
      dap: Math.round(farmSize * 80),
      potash: Math.round(farmSize * 60)
    };

    // Adjust based on crop requirements
    const multipliers = {
      'very-high': 1.5,
      'high': 1.2,
      'medium': 1.0,
      'low': 0.8,
      'very-low': 0.6
    };

    return {
      nitrogen: `${Math.round(baseRecommendations.urea * (multipliers[crop.fertilizer.nitrogen.toLowerCase()] || 1))} kg Urea`,
      phosphorus: `${Math.round(baseRecommendations.dap * (multipliers[crop.fertilizer.phosphorus.toLowerCase()] || 1))} kg DAP`,
      potassium: `${Math.round(baseRecommendations.potash * (multipliers[crop.fertilizer.potassium.toLowerCase()] || 1))} kg Potash`,
      organic: `${Math.round(farmSize * 5)} tons Farm Yard Manure`,
      timing: [
        'Apply 50% at sowing/planting',
        'Apply 25% at 30 days after sowing',
        'Apply 25% at flowering stage'
      ]
    };
  }

  /**
   * Get irrigation schedule for a crop
   */
  getIrrigationSchedule(cropKey, season) {
    const crop = this.getCropInfo(cropKey);
    
    const schedules = {
      'rice': {
        frequency: 'Continuous flooding',
        amount: '2-5 cm water level',
        stages: ['Maintain water throughout growing period', 'Drain 15 days before harvest']
      },
      'wheat': {
        frequency: '7-10 days interval',
        amount: '4-6 cm per irrigation',
        stages: ['Crown root stage', 'Tillering', 'Jointing', 'Flowering', 'Grain filling']
      },
      'cotton': {
        frequency: '10-15 days interval',
        amount: '5-7 cm per irrigation',
        stages: ['Squaring', 'Flowering', 'Boll formation', 'Boll development']
      },
      'default': {
        frequency: '7-12 days interval',
        amount: '4-6 cm per irrigation',
        stages: ['Vegetative growth', 'Flowering', 'Fruit development']
      }
    };

    return schedules[cropKey] || schedules['default'];
  }
}

module.exports = { CropRecommendationService };