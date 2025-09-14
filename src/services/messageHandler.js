const { WhatsAppService } = require('./whatsapp');
const { CropRecommendationService } = require('./cropRecommendation');
const { WeatherService } = require('./weather');
const { messages, languageOptions, quickReplies } = require('../data/messages');
const { logger } = require('../utils/logger');

class MessageHandler {
  constructor() {
    this.whatsappService = new WhatsAppService();
    this.cropService = new CropRecommendationService();
    this.weatherService = new WeatherService();
    
    // In-memory user sessions (in production, use a database)
    this.userSessions = new Map();
  }

  /**
   * Main message handling function
   */
  async handleMessage(message, senderPhoneNumber) {
    try {
      const messageType = message.type;
      let userMessage = '';

      // Extract message content based on type
      switch (messageType) {
        case 'text':
          userMessage = message.text.body.toLowerCase().trim();
          break;
        case 'interactive':
          userMessage = message.interactive.button_reply?.title || 
                       message.interactive.list_reply?.title || '';
          break;
        case 'location':
          await this.handleLocationMessage(message, senderPhoneNumber);
          return;
        case 'audio':
        case 'voice':
          await this.handleVoiceMessage(message, senderPhoneNumber);
          return;
        default:
          userMessage = 'unsupported_message_type';
      }

      logger.info(`📝 Processing message: "${userMessage}" from ${senderPhoneNumber}`);

      // Get or create user session
      const userSession = this.getUserSession(senderPhoneNumber);
      
      // Mark message as read
      await this.whatsappService.markAsRead(message.id);

      // Handle the message based on conversation state
      await this.processUserMessage(userMessage, senderPhoneNumber, userSession);

    } catch (error) {
      logger.error('❌ Error handling message:', error);
      await this.sendErrorMessage(senderPhoneNumber);
    }
  }

  /**
   * Process user message based on conversation state
   */
  async processUserMessage(userMessage, phoneNumber, session) {
    const state = session.state || 'initial';
    const language = session.language || 'english';
    const msgs = messages[language];

    logger.info(`🔄 Processing state: ${state}, language: ${language}`);

    switch (state) {
      case 'initial':
        await this.handleInitialMessage(userMessage, phoneNumber, session);
        break;
      
      case 'language_selection':
        await this.handleLanguageSelection(userMessage, phoneNumber, session);
        break;
      
      case 'collecting_name':
        await this.handleNameCollection(userMessage, phoneNumber, session);
        break;
      
      case 'collecting_location':
        await this.handleLocationCollection(userMessage, phoneNumber, session);
        break;
      
      case 'collecting_farm_details':
        await this.handleFarmDetailsCollection(userMessage, phoneNumber, session);
        break;
      
      case 'collecting_season':
        await this.handleSeasonCollection(userMessage, phoneNumber, session);
        break;
      
      case 'collecting_water_source':
        await this.handleWaterSourceCollection(userMessage, phoneNumber, session);
        break;
      
      case 'showing_recommendations':
        await this.handleRecommendationQueries(userMessage, phoneNumber, session);
        break;
      
      default:
        await this.handleGeneralQueries(userMessage, phoneNumber, session);
    }
  }

  /**
   * Handle initial message and language selection
   */
  async handleInitialMessage(userMessage, phoneNumber, session) {
    if (userMessage.includes('hello') || userMessage.includes('hi') || 
        userMessage.includes('नमस्ते') || userMessage.includes('start')) {
      
      // Send language selection
      await this.whatsappService.sendButtonMessage(
        phoneNumber,
        messages.english.welcome,
        languageOptions.buttons
      );
      
      session.state = 'language_selection';
      this.updateUserSession(phoneNumber, session);
    } else {
      // Default to English and start conversation
      session.language = 'english';
      session.state = 'collecting_name';
      await this.whatsappService.sendTextMessage(phoneNumber, messages.english.greeting);
      this.updateUserSession(phoneNumber, session);
    }
  }

  /**
   * Handle language selection
   */
  async handleLanguageSelection(userMessage, phoneNumber, session) {
    if (userMessage.includes('english') || userMessage.includes('en')) {
      session.language = 'english';
    } else if (userMessage.includes('hindi') || userMessage.includes('हिंदी')) {
      session.language = 'hindi';
    } else {
      session.language = 'english'; // Default
    }

    session.state = 'collecting_name';
    const msgs = messages[session.language];
    
    await this.whatsappService.sendTextMessage(phoneNumber, msgs.greeting);
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Handle name collection
   */
  async handleNameCollection(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    // Extract name from message
    session.farmerData = session.farmerData || {};
    session.farmerData.name = this.extractName(userMessage);
    session.state = 'collecting_location';
    
    await this.whatsappService.sendTextMessage(
      phoneNumber, 
      msgs.askLocation(session.farmerData.name)
    );
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Handle location collection
   */
  async handleLocationCollection(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    session.farmerData.location = userMessage;
    session.state = 'collecting_farm_details';
    
    // Try to get weather data for the location
    try {
      const weather = await this.weatherService.getWeatherByLocation(userMessage);
      session.farmerData.temperature = weather.temperature;
      session.farmerData.rainfall = weather.rainfall;
    } catch (error) {
      logger.warn('Could not fetch weather data:', error.message);
      // Set default values
      session.farmerData.temperature = 25;
      session.farmerData.rainfall = 50;
    }
    
    await this.whatsappService.sendButtonMessage(
      phoneNumber, 
      msgs.askFarmDetails,
      quickReplies[session.language].soilTypes
    );
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Handle farm details collection
   */
  async handleFarmDetailsCollection(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    // Parse farm size and soil type from message
    const farmSize = this.extractFarmSize(userMessage);
    const soilType = this.extractSoilType(userMessage);
    
    session.farmerData.farmSize = farmSize;
    session.farmerData.soilType = soilType;
    session.state = 'collecting_season';
    
    await this.whatsappService.sendButtonMessage(
      phoneNumber, 
      msgs.askSeason,
      quickReplies[session.language].seasons
    );
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Handle season collection
   */
  async handleSeasonCollection(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    const season = this.extractSeason(userMessage);
    session.farmerData.season = season;
    session.state = 'collecting_water_source';
    
    await this.whatsappService.sendButtonMessage(
      phoneNumber, 
      msgs.askWaterSource,
      quickReplies[session.language].waterSources
    );
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Handle water source collection and generate recommendations
   */
  async handleWaterSourceCollection(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    const waterSource = this.extractWaterSource(userMessage);
    session.farmerData.waterAvailability = waterSource;
    
    // Show processing message
    await this.whatsappService.sendTextMessage(phoneNumber, msgs.processingRecommendations);
    
    // Generate crop recommendations
    try {
      const recommendations = this.cropService.recommendCrops(session.farmerData);
      session.recommendations = recommendations;
      session.state = 'showing_recommendations';
      
      // Send recommendations
      await this.sendCropRecommendations(phoneNumber, session);
      
    } catch (error) {
      logger.error('Error generating recommendations:', error);
      await this.whatsappService.sendTextMessage(phoneNumber, msgs.error);
    }
    
    this.updateUserSession(phoneNumber, session);
  }

  /**
   * Send crop recommendations to user
   */
  async sendCropRecommendations(phoneNumber, session) {
    const msgs = messages[session.language];
    const { recommendations, farmerData } = session;
    
    // Send header
    await this.whatsappService.sendTextMessage(
      phoneNumber, 
      msgs.recommendationHeader(farmerData.name)
    );
    
    // Send each recommendation
    for (let i = 0; i < recommendations.length; i++) {
      const crop = recommendations[i];
      await this.whatsappService.sendTextMessage(
        phoneNumber, 
        msgs.cropRecommendation(crop, i + 1)
      );
    }
    
    // Ask for more details
    await this.whatsappService.sendButtonMessage(
      phoneNumber, 
      msgs.askMoreDetails,
      quickReplies[session.language].moreInfo
    );
  }

  /**
   * Handle queries after showing recommendations
   */
  async handleRecommendationQueries(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    if (userMessage.includes('fertilizer') || userMessage.includes('उर्वरक')) {
      await this.sendFertilizerRecommendations(userMessage, phoneNumber, session);
    } else if (userMessage.includes('irrigation') || userMessage.includes('सिंचाई')) {
      await this.sendIrrigationSchedule(userMessage, phoneNumber, session);
    } else if (userMessage.includes('tips') || userMessage.includes('टिप्स')) {
      await this.sendFarmingTips(userMessage, phoneNumber, session);
    } else if (userMessage.includes('weather') || userMessage.includes('मौसम')) {
      await this.sendWeatherUpdate(phoneNumber, session);
    } else {
      await this.handleGeneralQueries(userMessage, phoneNumber, session);
    }
  }

  /**
   * Send fertilizer recommendations
   */
  async sendFertilizerRecommendations(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    const cropKey = this.extractCropFromMessage(userMessage, session.recommendations);
    
    if (cropKey) {
      const crop = session.recommendations.find(r => r.cropKey === cropKey);
      const fertilizer = this.cropService.getFertilizerRecommendations(
        cropKey, 
        session.farmerData.farmSize
      );
      
      await this.whatsappService.sendTextMessage(
        phoneNumber,
        msgs.fertilizerRecommendation(crop.cropName, fertilizer)
      );
    } else {
      await this.whatsappService.sendTextMessage(phoneNumber, msgs.error);
    }
  }

  /**
   * Send irrigation schedule
   */
  async sendIrrigationSchedule(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    const cropKey = this.extractCropFromMessage(userMessage, session.recommendations);
    
    if (cropKey) {
      const crop = session.recommendations.find(r => r.cropKey === cropKey);
      const schedule = this.cropService.getIrrigationSchedule(
        cropKey, 
        session.farmerData.season
      );
      
      await this.whatsappService.sendTextMessage(
        phoneNumber,
        msgs.irrigationSchedule(crop.cropName, schedule)
      );
    } else {
      await this.whatsappService.sendTextMessage(phoneNumber, msgs.error);
    }
  }

  /**
   * Handle general queries and commands
   */
  async handleGeneralQueries(userMessage, phoneNumber, session) {
    const msgs = messages[session.language];
    
    if (userMessage.includes('help') || userMessage.includes('मदद')) {
      await this.whatsappService.sendTextMessage(phoneNumber, msgs.helpMenu);
    } else if (userMessage.includes('restart') || userMessage.includes('start over')) {
      // Reset session
      this.userSessions.delete(phoneNumber);
      await this.handleInitialMessage('start', phoneNumber, this.getUserSession(phoneNumber));
    } else if (userMessage.includes('language') || userMessage.includes('भाषा')) {
      session.state = 'language_selection';
      await this.whatsappService.sendButtonMessage(
        phoneNumber,
        messages.english.welcome,
        languageOptions.buttons
      );
    } else {
      await this.whatsappService.sendTextMessage(phoneNumber, msgs.error);
    }
  }

  /**
   * Handle location messages
   */
  async handleLocationMessage(message, phoneNumber) {
    const location = message.location;
    const session = this.getUserSession(phoneNumber);
    
    if (session.state === 'collecting_location') {
      session.farmerData = session.farmerData || {};
      session.farmerData.location = `Lat: ${location.latitude}, Lng: ${location.longitude}`;
      
      // Continue to farm details
      const msgs = messages[session.language];
      session.state = 'collecting_farm_details';
      
      await this.whatsappService.sendButtonMessage(
        phoneNumber, 
        msgs.askFarmDetails,
        quickReplies[session.language].soilTypes
      );
      this.updateUserSession(phoneNumber, session);
    }
  }

  /**
   * Handle voice messages
   */
  async handleVoiceMessage(message, phoneNumber) {
    try {
      // Download and process voice message
      const mediaId = message.audio?.id || message.voice?.id;
      if (mediaId) {
        // For demo purposes, send a response about voice support
        const session = this.getUserSession(phoneNumber);
        const msgs = messages[session.language];
        
        await this.whatsappService.sendTextMessage(
          phoneNumber,
          `🎤 Voice message received! Currently processing voice messages is in development. Please type your message for now.`
        );
      }
    } catch (error) {
      logger.error('Error handling voice message:', error);
    }
  }

  /**
   * Utility functions for extracting information from messages
   */
  extractName(message) {
    // Simple name extraction
    const words = message.split(' ');
    return words.find(word => word.length > 2 && !['my', 'name', 'is', 'i', 'am'].includes(word)) || 'Friend';
  }

  extractFarmSize(message) {
    const numbers = message.match(/\d+\.?\d*/g);
    return numbers ? parseFloat(numbers[0]) : 1;
  }

  extractSoilType(message) {
    const soilMap = {
      'black': 'black',
      'काली': 'black',
      'alluvial': 'alluvial', 
      'जलोढ़': 'alluvial',
      'clay': 'clay',
      'चिकनी': 'clay',
      'sandy': 'sandy',
      'बलुई': 'sandy',
      'loam': 'loam',
      'दोमट': 'loam'
    };

    for (const [key, value] of Object.entries(soilMap)) {
      if (message.toLowerCase().includes(key)) {
        return value;
      }
    }
    return 'loam'; // default
  }

  extractSeason(message) {
    const seasonMap = {
      'kharif': 'kharif',
      'खरीफ': 'kharif',
      'rabi': 'rabi', 
      'रबी': 'rabi',
      'zaid': 'zaid',
      'जायद': 'zaid'
    };

    for (const [key, value] of Object.entries(seasonMap)) {
      if (message.toLowerCase().includes(key)) {
        return value;
      }
    }
    return 'kharif'; // default
  }

  extractWaterSource(message) {
    if (message.includes('rain') || message.includes('बारिश')) return 'low';
    if (message.includes('well') || message.includes('bore') || message.includes('कुआं')) return 'medium';
    if (message.includes('canal') || message.includes('नहर')) return 'high';
    if (message.includes('river') || message.includes('नदी')) return 'high';
    if (message.includes('limited') || message.includes('कम')) return 'very-low';
    return 'medium'; // default
  }

  extractCropFromMessage(message, recommendations) {
    // Try to find crop name in message
    for (const rec of recommendations) {
      if (message.includes(rec.cropKey) || message.includes(rec.cropName.toLowerCase())) {
        return rec.cropKey;
      }
    }
    // Return first recommendation if no specific crop mentioned
    return recommendations[0]?.cropKey;
  }

  /**
   * Session management
   */
  getUserSession(phoneNumber) {
    if (!this.userSessions.has(phoneNumber)) {
      this.userSessions.set(phoneNumber, {
        state: 'initial',
        language: 'english',
        farmerData: {},
        recommendations: [],
        lastActivity: new Date()
      });
    }
    return this.userSessions.get(phoneNumber);
  }

  updateUserSession(phoneNumber, session) {
    session.lastActivity = new Date();
    this.userSessions.set(phoneNumber, session);
  }

  async sendErrorMessage(phoneNumber) {
    const session = this.getUserSession(phoneNumber);
    const msgs = messages[session.language];
    await this.whatsappService.sendTextMessage(phoneNumber, msgs.error);
  }
}

module.exports = { MessageHandler };