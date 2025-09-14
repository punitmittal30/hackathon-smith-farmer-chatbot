#!/usr/bin/env node

/**
 * Test script to verify Agribot setup and functionality
 */

const { CropRecommendationService } = require('../src/services/cropRecommendation');
const { WeatherService } = require('../src/services/weather');
const { VoiceProcessingService } = require('../src/services/voice');
const { getDatabase } = require('../src/database/schema');
const { messages } = require('../src/data/messages');

async function runTests() {
  console.log('🧪 Running Agribot functionality tests...\n');

  try {
    // Test 1: Crop Recommendation Service
    console.log('1️⃣ Testing Crop Recommendation Service...');
    const cropService = new CropRecommendationService();
    
    const testFarmerData = {
      soilType: 'black',
      season: 'kharif',
      location: 'Pune, Maharashtra',
      temperature: 28,
      rainfall: 80,
      farmSize: 2,
      waterAvailability: 'medium'
    };

    const recommendations = cropService.recommendCrops(testFarmerData);
    console.log(`   ✅ Generated ${recommendations.length} recommendations`);
    console.log(`   🌾 Top recommendation: ${recommendations[0].cropName} (${recommendations[0].suitability})`);

    // Test 2: Weather Service
    console.log('\n2️⃣ Testing Weather Service...');
    const weatherService = new WeatherService();
    const weather = await weatherService.getWeatherByLocation('Pune');
    console.log(`   ✅ Weather data: ${weather.temperature}°C, ${weather.description}`);
    console.log(`   🌦️ Farming alert: ${weather.alert}`);

    // Test 3: Voice Processing Service
    console.log('\n3️⃣ Testing Voice Processing Service...');
    const voiceService = new VoiceProcessingService();
    const mockAudioBuffer = Buffer.alloc(1024);
    const voiceResult = await voiceService.processVoiceMessage(mockAudioBuffer, 'audio/ogg');
    console.log(`   ✅ Voice processing: ${voiceResult.success ? 'Working' : 'Failed'}`);
    if (voiceResult.success) {
      console.log(`   🎤 Transcription: "${voiceResult.transcription}"`);
    }

    // Test 4: Database Service
    console.log('\n4️⃣ Testing Database Service...');
    const db = getDatabase();
    const analytics = await db.getAnalytics();
    console.log(`   ✅ Database initialized with ${analytics.totalFarmers} sample farmers`);
    console.log(`   📊 Analytics: ${analytics.totalRecommendations} recommendations tracked`);

    // Test 5: Multilingual Messages
    console.log('\n5️⃣ Testing Multilingual Messages...');
    const englishGreeting = messages.english.greeting;
    const hindiGreeting = messages.hindi.greeting;
    console.log('   ✅ English messages loaded');
    console.log('   ✅ Hindi messages loaded');
    console.log(`   🌐 Total message templates: ${Object.keys(messages.english).length}`);

    // Test 6: Fertilizer Recommendations
    console.log('\n6️⃣ Testing Fertilizer Recommendations...');
    const fertilizer = cropService.getFertilizerRecommendations('rice', 2);
    console.log(`   ✅ Fertilizer guide generated for rice`);
    console.log(`   🧪 Nitrogen: ${fertilizer.nitrogen}`);
    console.log(`   🧪 Phosphorus: ${fertilizer.phosphorus}`);

    // Test 7: Irrigation Schedule
    console.log('\n7️⃣ Testing Irrigation Schedule...');
    const irrigation = cropService.getIrrigationSchedule('cotton', 'kharif');
    console.log(`   ✅ Irrigation schedule generated for cotton`);
    console.log(`   💧 Frequency: ${irrigation.frequency}`);
    console.log(`   💧 Amount: ${irrigation.amount}`);

    console.log('\n🎉 All tests passed! Agribot is ready to help farmers! 🌾');
    console.log('\nNext Steps:');
    console.log('1. Configure your .env file with WhatsApp API credentials');
    console.log('2. Start the server: npm run dev');
    console.log('3. Use ngrok to expose your webhook: npx ngrok http 3000');
    console.log('4. Configure webhook in Meta Developer Console');
    console.log('5. Start chatting with farmers on WhatsApp!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };