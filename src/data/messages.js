// Multilingual messages for the chatbot
const messages = {
  english: {
    welcome: `🌾 Welcome to Agribot! 
I'm your AI farming assistant ready to help with crop recommendations.

Choose your language:`,
    
    greeting: `🙏 Namaste! I'm Agribot, your smart farming companion.

I can help you with:
🌱 Crop recommendations based on your soil & weather
🌦️ Weather-based farming advice  
💧 Irrigation & fertilizer guidance
📈 Market demand insights
🌿 Sustainable farming practices

Type 'help' anytime for assistance.
Let's start - what's your name?`,

    askName: "What should I call you?",
    
    askLocation: (name) => `Nice to meet you, ${name}! 🤝

To give you the best crop recommendations, I need to know your location. 
Please share:
📍 Your village/city name
📍 District and State

Example: "Pune, Maharashtra" or just send your location 📍`,

    askFarmDetails: `Great! Now tell me about your farm:

🌾 What's your farm size? (in acres/hectares)
🏞️ What type of soil do you have?
• Black soil (काली मिट्टी)
• Alluvial soil (जलोढ़ मिट्टी)  
• Clay soil (चिकनी मिट्टी)
• Sandy soil (बलुई मिट्टी)
• Loam soil (दोमट मिट्टी)

You can type the soil type or describe it.`,

    askSeason: `Which season are you planning to cultivate?

🌧️ Kharif (खरीफ) - June to November (Monsoon crops)
❄️ Rabi (रबी) - November to April (Winter crops)  
☀️ Zaid (जायद) - April to June (Summer crops)

Just type: Kharif, Rabi, or Zaid`,

    askWaterSource: `What's your water source for irrigation? 💧

• Rainwater only (बारिश का पानी)
• Well/Borewell (कुआं/बोरवेल)
• Canal irrigation (नहर)
• River/Pond (नदी/तालाब)
• Limited water (कम पानी)

This helps me recommend water-efficient crops.`,

    processingRecommendations: `🔍 Analyzing your farm conditions...

✅ Soil type analysis
✅ Weather data review  
✅ Seasonal compatibility check
✅ Market demand assessment

Generating your personalized crop recommendations... 🌱`,

    recommendationHeader: (name) => `🌾 ${name}, here are your top crop recommendations:`,

    cropRecommendation: (crop, index) => `
${index}. 🌱 ${crop.cropName}
📊 Suitability: ${crop.suitability} (${crop.score}%)
⏱️ Growth Period: ${crop.details.growthPeriod}
📈 Average Yield: ${crop.details.avgYield}
💰 Market Demand: ${crop.details.marketDemand}
💧 Water Requirement: ${crop.details.waterRequirement}

Key Points:
${crop.reasons.slice(0, 3).join('\n')}`,

    askMoreDetails: `Would you like more details about any of these crops?

1️⃣ Detailed farming tips
2️⃣ Fertilizer recommendations  
3️⃣ Irrigation schedule
4️⃣ Disease management
5️⃣ Market price trends

Reply with the crop name or number for details!`,

    fertilizerRecommendation: (cropName, fertilizer) => `🌾 Fertilizer Guide for ${cropName}:

💚 Nitrogen (Urea): ${fertilizer.nitrogen}
💙 Phosphorus (DAP): ${fertilizer.phosphorus}  
❤️ Potassium (Potash): ${fertilizer.potassium}
🌿 Organic Manure: ${fertilizer.organic}

📅 Application Schedule:
${fertilizer.timing.map((timing, i) => `${i + 1}. ${timing}`).join('\n')}

💡 Pro Tip: Always test soil before applying fertilizers!`,

    irrigationSchedule: (cropName, schedule) => `💧 Irrigation Guide for ${cropName}:

⏰ Frequency: ${schedule.frequency}
💦 Water Amount: ${schedule.amount}

🗓️ Critical Irrigation Stages:
${schedule.stages.map((stage, i) => `${i + 1}. ${stage}`).join('\n')}

🌡️ Tip: Irrigate early morning or evening to reduce water loss!`,

    weatherAlert: (weather) => `🌦️ Weather Update for your area:

Temperature: ${weather.temperature}°C
Humidity: ${weather.humidity}%  
Rainfall: ${weather.rainfall}mm expected

🚨 Farming Alert: ${weather.alert}`,

    helpMenu: `🆘 Agribot Help Menu:

🌾 Commands you can use:
• "recommend crops" - Get crop suggestions
• "weather" - Current weather & alerts
• "fertilizer [crop name]" - Fertilizer guide
• "irrigation [crop name]" - Watering schedule  
• "price [crop name]" - Market prices
• "tips [crop name]" - Farming tips
• "language" - Change language

💬 You can also just describe your farming query in simple words!

Example: "Best crop for black soil in monsoon"`,

    error: `😔 Sorry, I couldn't understand that. 

Try:
• Type 'help' for available commands
• Use simple words to describe your query
• Ask about specific crops like "rice farming tips"

I'm here to help! 🌾`,

    goodbye: `🙏 Thank you for using Agribot!

Remember:
🌱 Smart farming leads to better yields
💰 Knowledge is the best investment  
🌍 Sustainable practices protect our future

Feel free to return anytime for farming advice!
Happy farming! 🚜🌾`
  },

  hindi: {
    welcome: `🌾 अग्रीबॉट में आपका स्वागत है!
मैं आपका AI कृषि सहायक हूँ, फसल सुझाव देने के लिए तैयार।

अपनी भाषा चुनें:`,
    
    greeting: `🙏 नमस्ते! मैं अग्रीबॉट हूँ, आपका स्मार्ट कृषि साथी।

मैं आपकी इन चीजों में मदद कर सकता हूँ:
🌱 मिट्टी और मौसम के आधार पर फसल सुझाव
🌦️ मौसम आधारित कृषि सलाह
💧 सिंचाई और उर्वरक मार्गदर्शन  
📈 बाजार मांग की जानकारी
🌿 टिकाऊ कृषि प्रथाएं

सहायता के लिए कभी भी 'help' टाइप करें।
शुरू करते हैं - आपका नाम क्या है?`,

    askName: "आपको क्या कहकर बुलाऊं?",
    
    askLocation: (name) => `${name} जी, आपसे मिलकर खुशी हुई! 🤝

बेहतर फसल सुझाव के लिए मुझे आपकी जगह जानना जरूरी है।
कृपया बताएं:
📍 आपका गाँव/शहर का नाम
📍 जिला और राज्य

उदाहरण: "पुणे, महाराष्ट्र" या अपना location 📍 भेजें`,

    askFarmDetails: `बढ़िया! अब अपने खेत के बारे में बताएं:

🌾 आपके खेत का साइज़ क्या है? (एकड़/हेक्टेयर में)
🏞️ आपकी मिट्टी कैसी है?
• काली मिट्टी (Black soil)
• जलोढ़ मिट्टी (Alluvial soil)
• चिकनी मिट्टी (Clay soil)  
• बलुई मिट्टी (Sandy soil)
• दोमट मिट्टी (Loam soil)

मिट्टी का नाम लिखें या उसके बारे में बताएं।`,

    askSeason: `आप किस सीज़न में खेती करने की सोच रहे हैं?

🌧️ खरीफ - जून से नवंबर (बारिश की फसलें)
❄️ रबी - नवंबर से अप्रैल (सर्दी की फसलें)
☀️ जायद - अप्रैल से जून (गर्मी की फसलें)

सिर्फ लिखें: खरीफ, रबी, या जायद`,

    askWaterSource: `सिंचाई के लिए पानी का स्रोत क्या है? 💧

• सिर्फ बारिश का पानी
• कुआं/बोरवेल
• नहर
• नदी/तालाब  
• कम पानी उपलब्ध

इससे मैं पानी की बचत वाली फसलें सुझा सकूंगा।`,

    processingRecommendations: `🔍 आपके खेत की स्थिति का विश्लेषण कर रहा हूँ...

✅ मिट्टी प्रकार विश्लेषण
✅ मौसम डेटा समीक्षा
✅ मौसमी संगतता जांच
✅ बाजार मांग आकलन

आपके व्यक्तिगत फसल सुझाव तैयार कर रहा हूँ... 🌱`,

    recommendationHeader: (name) => `🌾 ${name} जी, यहाँ हैं आपके लिए बेहतरीन फसल सुझाव:`,

    cropRecommendation: (crop, index) => `
${index}. 🌱 ${crop.cropName}
📊 उपयुक्तता: ${crop.suitability} (${crop.score}%)
⏱️ बढ़ने का समय: ${crop.details.growthPeriod}  
📈 औसत उत्पादन: ${crop.details.avgYield}
💰 बाजार मांग: ${crop.details.marketDemand}
💧 पानी की आवश्यकता: ${crop.details.waterRequirement}

मुख्य बातें:
${crop.reasons.slice(0, 3).join('\n')}`,

    askMoreDetails: `क्या आप किसी फसल के बारे में और जानकारी चाहते हैं?

1️⃣ विस्तृत खेती के टिप्स
2️⃣ उर्वरक सिफारिशें
3️⃣ सिंचाई कार्यक्रम  
4️⃣ रोग प्रबंधन
5️⃣ बाजार भाव रुझान

फसल का नाम या नंबर लिखें विवरण के लिए!`,

    fertilizerRecommendation: (cropName, fertilizer) => `🌾 ${cropName} के लिए उर्वरक गाइड:

💚 नाइट्रोजन (यूरिया): ${fertilizer.nitrogen}
💙 फॉस्फोरस (DAP): ${fertilizer.phosphorus}
❤️ पोटाश: ${fertilizer.potassium}  
🌿 जैविक खाद: ${fertilizer.organic}

📅 प्रयोग कार्यक्रम:
${fertilizer.timing.map((timing, i) => `${i + 1}. ${timing}`).join('\n')}

💡 सुझाव: उर्वरक डालने से पहले मिट्टी की जांच जरूर कराएं!`,

    irrigationSchedule: (cropName, schedule) => `💧 ${cropName} के लिए सिंचाई गाइड:

⏰ आवृत्ति: ${schedule.frequency}
💦 पानी की मात्रा: ${schedule.amount}

🗓️ जरूरी सिंचाई के चरण:
${schedule.stages.map((stage, i) => `${i + 1}. ${stage}`).join('\n')}

🌡️ सुझाव: सुबह जल्दी या शाम को सिंचाई करें!`,

    weatherAlert: (weather) => `🌦️ आपके क्षेत्र का मौसम अपडेट:

तापमान: ${weather.temperature}°C
नमी: ${weather.humidity}%
बारिश: ${weather.rainfall}mm अपेक्षित

🚨 कृषि चेतावनी: ${weather.alert}`,

    helpMenu: `🆘 अग्रीबॉट सहायता मेन्यू:

🌾 आप ये कमांड इस्तेमाल कर सकते हैं:
• "फसल सुझाव" - फसल के सुझाव पाएं
• "मौसम" - वर्तमान मौसम और अलर्ट
• "उर्वरक [फसल नाम]" - उर्वरक गाइड
• "सिंचाई [फसल नाम]" - पानी देने का कार्यक्रम
• "भाव [फसल नाम]" - बाजार भाव
• "टिप्स [फसल नाम]" - खेती के टिप्स
• "भाषा" - भाषा बदलें

💬 आप अपना सवाल सरल शब्दों में भी पूछ सकते हैं!

उदाहरण: "बारिश में काली मिट्टी के लिए बेहतरीन फसल"`,

    error: `😔 माफ करें, मैं समझ नहीं पाया।

कोशिश करें:
• 'help' टाइप करें उपलब्ध कमांड के लिए  
• अपना सवाल सरल शब्दों में पूछें
• किसी खास फसल के बारे में पूछें जैसे "धान की खेती"

मैं यहाँ आपकी मदद के लिए हूँ! 🌾`,

    goodbye: `🙏 अग्रीबॉट इस्तेमाल करने के लिए धन्यवाद!

याद रखें:
🌱 स्मार्ट खेती से बेहतर उत्पादन
💰 ज्ञान सबसे अच्छा निवेश है
🌍 टिकाऊ प्रथाओं से भविष्य सुरक्षित

कृषि सलाह के लिए कभी भी वापस आएं!
खुश खेती! 🚜🌾`
  }
};

// Language options for initial selection
const languageOptions = {
  buttons: ['English', 'हिंदी (Hindi)'],
  list: [
    {
      title: 'Language Options',
      rows: [
        { id: 'lang_en', title: 'English', description: 'Continue in English' },
        { id: 'lang_hi', title: 'हिंदी (Hindi)', description: 'हिंदी में जारी रखें' }
      ]
    }
  ]
};

// Quick reply options
const quickReplies = {
  english: {
    mainMenu: ['🌾 Crop Recommendations', '🌦️ Weather', '💡 Farming Tips', '🆘 Help'],
    soilTypes: ['Black Soil', 'Alluvial Soil', 'Clay Soil', 'Sandy Soil', 'Loam Soil'],
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    waterSources: ['Rainwater', 'Well/Borewell', 'Canal', 'River/Pond', 'Limited Water'],
    moreInfo: ['Farming Tips', 'Fertilizer Guide', 'Irrigation Schedule', 'Disease Management', 'Market Prices']
  },
  hindi: {
    mainMenu: ['🌾 फसल सुझाव', '🌦️ मौसम', '💡 खेती टिप्स', '🆘 मदद'],
    soilTypes: ['काली मिट्टी', 'जलोढ़ मिट्टी', 'चिकनी मिट्टी', 'बलुई मिट्टी', 'दोमट मिट्टी'],
    seasons: ['खरीफ', 'रबी', 'जायद'],
    waterSources: ['बारिश का पानी', 'कुआं/बोरवेल', 'नहर', 'नदी/तालाब', 'कम पानी'],
    moreInfo: ['खेती टिप्स', 'उर्वरक गाइड', 'सिंचाई कार्यक्रम', 'रोग प्रबंधन', 'बाजार भाव']
  }
};

module.exports = {
  messages,
  languageOptions,
  quickReplies
};