// Simple in-memory database schema for demo purposes
// In production, use PostgreSQL, MongoDB, or any other database

class DatabaseService {
  constructor() {
    // Initialize in-memory storage
    this.farmers = new Map();
    this.sessions = new Map();
    this.recommendations = new Map();
    this.feedbacks = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  /**
   * Farmer management methods
   */
  async createFarmer(phoneNumber, farmerData) {
    const farmer = {
      id: this.generateId(),
      phoneNumber: phoneNumber,
      name: farmerData.name,
      location: farmerData.location,
      farmSize: farmerData.farmSize,
      soilType: farmerData.soilType,
      preferredLanguage: farmerData.language || 'english',
      waterSource: farmerData.waterAvailability,
      experience: farmerData.experience || 'beginner',
      registrationDate: new Date(),
      lastActive: new Date(),
      totalRecommendations: 0
    };

    this.farmers.set(phoneNumber, farmer);
    return farmer;
  }

  async getFarmer(phoneNumber) {
    return this.farmers.get(phoneNumber);
  }

  async updateFarmer(phoneNumber, updates) {
    const farmer = this.farmers.get(phoneNumber);
    if (farmer) {
      Object.assign(farmer, updates, { lastActive: new Date() });
      this.farmers.set(phoneNumber, farmer);
    }
    return farmer;
  }

  async getAllFarmers() {
    return Array.from(this.farmers.values());
  }

  /**
   * Session management methods
   */
  async createSession(phoneNumber, sessionData) {
    const session = {
      id: this.generateId(),
      phoneNumber: phoneNumber,
      state: sessionData.state || 'initial',
      language: sessionData.language || 'english',
      farmerData: sessionData.farmerData || {},
      recommendations: sessionData.recommendations || [],
      currentStep: sessionData.currentStep || 0,
      createdAt: new Date(),
      lastActivity: new Date()
    };

    this.sessions.set(phoneNumber, session);
    return session;
  }

  async getSession(phoneNumber) {
    return this.sessions.get(phoneNumber);
  }

  async updateSession(phoneNumber, updates) {
    const session = this.sessions.get(phoneNumber);
    if (session) {
      Object.assign(session, updates, { lastActivity: new Date() });
      this.sessions.set(phoneNumber, session);
    }
    return session;
  }

  async deleteSession(phoneNumber) {
    return this.sessions.delete(phoneNumber);
  }

  /**
   * Recommendation history methods
   */
  async saveRecommendation(phoneNumber, recommendationData) {
    const recommendation = {
      id: this.generateId(),
      phoneNumber: phoneNumber,
      farmerData: recommendationData.farmerData,
      crops: recommendationData.crops,
      season: recommendationData.season,
      confidence: recommendationData.confidence || 0,
      createdAt: new Date(),
      feedback: null
    };

    const farmerRecommendations = this.recommendations.get(phoneNumber) || [];
    farmerRecommendations.push(recommendation);
    this.recommendations.set(phoneNumber, farmerRecommendations);

    // Update farmer's total recommendations count
    const farmer = this.farmers.get(phoneNumber);
    if (farmer) {
      farmer.totalRecommendations = farmerRecommendations.length;
      this.farmers.set(phoneNumber, farmer);
    }

    return recommendation;
  }

  async getFarmerRecommendations(phoneNumber, limit = 10) {
    const recommendations = this.recommendations.get(phoneNumber) || [];
    return recommendations
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit);
  }

  async getRecommendationById(recommendationId) {
    for (const [phoneNumber, recommendations] of this.recommendations.entries()) {
      const recommendation = recommendations.find(r => r.id === recommendationId);
      if (recommendation) return recommendation;
    }
    return null;
  }

  /**
   * Feedback management methods
   */
  async saveFeedback(phoneNumber, recommendationId, feedbackData) {
    const feedback = {
      id: this.generateId(),
      phoneNumber: phoneNumber,
      recommendationId: recommendationId,
      rating: feedbackData.rating, // 1-5 stars
      comment: feedbackData.comment,
      helpful: feedbackData.helpful, // boolean
      cropImplemented: feedbackData.cropImplemented, // which crop was actually planted
      actualYield: feedbackData.actualYield, // actual yield achieved
      createdAt: new Date()
    };

    const farmerFeedbacks = this.feedbacks.get(phoneNumber) || [];
    farmerFeedbacks.push(feedback);
    this.feedbacks.set(phoneNumber, farmerFeedbacks);

    // Update the recommendation with feedback
    const recommendation = await this.getRecommendationById(recommendationId);
    if (recommendation) {
      recommendation.feedback = feedback;
    }

    return feedback;
  }

  async getFarmerFeedbacks(phoneNumber) {
    return this.feedbacks.get(phoneNumber) || [];
  }

  /**
   * Analytics and reporting methods
   */
  async getAnalytics() {
    const totalFarmers = this.farmers.size;
    const totalRecommendations = Array.from(this.recommendations.values())
      .reduce((total, recs) => total + recs.length, 0);
    
    const totalFeedbacks = Array.from(this.feedbacks.values())
      .reduce((total, feedbacks) => total + feedbacks.length, 0);

    const languageDistribution = {};
    const soilTypeDistribution = {};
    const cropPopularity = {};

    // Calculate distributions
    for (const farmer of this.farmers.values()) {
      languageDistribution[farmer.preferredLanguage] = 
        (languageDistribution[farmer.preferredLanguage] || 0) + 1;
      
      soilTypeDistribution[farmer.soilType] = 
        (soilTypeDistribution[farmer.soilType] || 0) + 1;
    }

    // Calculate crop popularity
    for (const recommendations of this.recommendations.values()) {
      for (const rec of recommendations) {
        for (const crop of rec.crops) {
          cropPopularity[crop.cropKey] = 
            (cropPopularity[crop.cropKey] || 0) + 1;
        }
      }
    }

    return {
      totalFarmers,
      totalRecommendations,
      totalFeedbacks,
      averageRecommendationsPerFarmer: totalRecommendations / Math.max(totalFarmers, 1),
      languageDistribution,
      soilTypeDistribution,
      cropPopularity,
      feedbackRate: totalFeedbacks / Math.max(totalRecommendations, 1)
    };
  }

  /**
   * Search and filter methods
   */
  async searchFarmers(filters = {}) {
    let farmers = Array.from(this.farmers.values());

    if (filters.location) {
      farmers = farmers.filter(f => 
        f.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.soilType) {
      farmers = farmers.filter(f => f.soilType === filters.soilType);
    }

    if (filters.language) {
      farmers = farmers.filter(f => f.preferredLanguage === filters.language);
    }

    if (filters.minFarmSize) {
      farmers = farmers.filter(f => f.farmSize >= filters.minFarmSize);
    }

    return farmers;
  }

  /**
   * Data export methods
   */
  async exportFarmerData() {
    return {
      farmers: Array.from(this.farmers.values()),
      recommendations: Object.fromEntries(this.recommendations),
      feedbacks: Object.fromEntries(this.feedbacks),
      exportDate: new Date(),
      totalRecords: this.farmers.size
    };
  }

  async importFarmerData(data) {
    if (data.farmers) {
      for (const farmer of data.farmers) {
        this.farmers.set(farmer.phoneNumber, farmer);
      }
    }

    if (data.recommendations) {
      for (const [phoneNumber, recs] of Object.entries(data.recommendations)) {
        this.recommendations.set(phoneNumber, recs);
      }
    }

    if (data.feedbacks) {
      for (const [phoneNumber, feedbacks] of Object.entries(data.feedbacks)) {
        this.feedbacks.set(phoneNumber, feedbacks);
      }
    }

    return { success: true, importedRecords: data.farmers?.length || 0 };
  }

  /**
   * Utility methods
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  async cleanupOldSessions(maxAge = 24 * 60 * 60 * 1000) { // 24 hours
    const cutoffDate = new Date(Date.now() - maxAge);
    
    for (const [phoneNumber, session] of this.sessions.entries()) {
      if (session.lastActivity < cutoffDate) {
        this.sessions.delete(phoneNumber);
      }
    }
  }

  /**
   * Initialize sample data for demo
   */
  initializeSampleData() {
    // Sample farmers data
    const sampleFarmers = [
      {
        phoneNumber: '+919876543210',
        name: 'राम कुमार',
        location: 'Pune, Maharashtra',
        farmSize: 2,
        soilType: 'black',
        preferredLanguage: 'hindi',
        waterAvailability: 'medium',
        experience: 'experienced'
      },
      {
        phoneNumber: '+918765432109',
        name: 'Suresh Patil',
        location: 'Nashik, Maharashtra', 
        farmSize: 5,
        soilType: 'alluvial',
        preferredLanguage: 'english',
        waterAvailability: 'high',
        experience: 'expert'
      }
    ];

    // Create sample farmers
    sampleFarmers.forEach(farmer => {
      const farmerData = {
        id: this.generateId(),
        ...farmer,
        registrationDate: new Date(),
        lastActive: new Date(),
        totalRecommendations: 0
      };
      this.farmers.set(farmer.phoneNumber, farmerData);
    });
  }
}

// Singleton instance
let databaseInstance = null;

function getDatabase() {
  if (!databaseInstance) {
    databaseInstance = new DatabaseService();
  }
  return databaseInstance;
}

module.exports = {
  DatabaseService,
  getDatabase
};