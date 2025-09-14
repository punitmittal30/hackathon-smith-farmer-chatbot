# 🌾 Agribot - WhatsApp Crop Recommendation Chatbot

[![Smart India Hackathon 2025](https://img.shields.io/badge/SIH-2025-orange.svg)](https://sih.gov.in/)
[![Team](https://img.shields.io/badge/Team-HackSmiths-green.svg)](#)
[![Node.js](https://img.shields.io/badge/Node.js-18+-brightgreen.svg)](https://nodejs.org/)
[![WhatsApp API](https://img.shields.io/badge/WhatsApp-Cloud_API-25D366.svg)](https://developers.facebook.com/docs/whatsapp)

An AI-powered WhatsApp chatbot that provides personalized crop recommendations to farmers based on soil type, weather conditions, season, and location. Built for Smart India Hackathon 2025 Problem Statement SIH25030.

## 🌟 Features

### Core Capabilities
- 🤖 **AI-Powered Recommendations**: Intelligent crop suggestions based on multiple parameters
- 🌐 **Bilingual Support**: Fluent conversation in Hindi (हिंदी) and English
- 🎤 **Voice Message Support**: Process voice queries from farmers
- 📱 **WhatsApp Integration**: Easy access through WhatsApp - no app download needed
- 🌦️ **Real-time Weather Data**: Weather-based farming advice and alerts
- 💧 **Smart Irrigation Guidance**: Water-efficient crop recommendations
- 🌱 **Sustainable Practices**: Eco-friendly farming suggestions

### Advanced Features  
- 📊 **Market Demand Analysis**: Crop recommendations based on market trends
- 🧪 **Fertilizer Calculations**: Precise fertilizer recommendations per crop
- 📅 **Seasonal Planning**: Season-specific crop guidance
- 🗺️ **Location-Based Advice**: Region-specific farming practices
- 📈 **Yield Predictions**: Expected productivity estimates
- 🛡️ **Disease Management**: Preventive care suggestions

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   WhatsApp      │    │   Webhook        │    │  Message        │
│   User          │◄──►│   Server         │◄──►│  Handler        │
│                 │    │  (Express.js)    │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
                    ┌──────────────────┐    ┌─────────────────┐
                    │   WhatsApp       │    │  Crop           │
                    │   Cloud API      │    │  Recommendation │
                    │                  │    │  Engine         │
                    └──────────────────┘    └─────────────────┘
                                                    │
                            ┌───────────────────────┼───────────────────────┐
                            ▼                       ▼                       ▼
                ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
                │   Weather       │    │   Voice         │    │   Database      │
                │   Service       │    │   Processing    │    │   Service       │
                │                 │    │                 │    │                 │
                └─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

Before setting up the project, make sure you have:

1. **Node.js 18+** installed
2. **WhatsApp Business Account** with Cloud API access
3. **Meta Developer Account** for WhatsApp API credentials
4. **OpenWeather API Key** (optional, for real weather data)
5. **ngrok** or similar tool for webhook testing

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/your-username/whatsapp-crop-bot.git
cd whatsapp-crop-bot
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Fill in your credentials:

```env
# WhatsApp Cloud API Configuration
WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_webhook_verify_token_here

# Server Configuration
PORT=3000
NODE_ENV=development

# Weather API Configuration (Optional)
OPENWEATHER_API_KEY=your_openweather_api_key_here

# Google Speech-to-Text API (Optional)
GOOGLE_APPLICATION_CREDENTIALS=path_to_service_account_key.json
```

### 3. WhatsApp Cloud API Setup

1. **Create a Meta Developer Account**: Visit [developers.facebook.com](https://developers.facebook.com)
2. **Create a WhatsApp Business App**
3. **Get your credentials**:
   - Access Token
   - Phone Number ID
   - Webhook Verify Token
4. **Set up webhook URL**: `https://your-domain.com/webhook`

### 4. Start the Server

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

### 5. Webhook Verification

1. **Expose your local server** (for development):
   ```bash
   npx ngrok http 3000
   ```

2. **Configure webhook in Meta Developer Console**:
   - Webhook URL: `https://your-ngrok-url.ngrok.io/webhook`
   - Verify Token: (same as in your .env file)

## 💬 How to Use

### Starting a Conversation

1. **Send a WhatsApp message** to your bot number
2. **Choose your language**: English or Hindi (हिंदी)
3. **Follow the conversation flow**:
   - Provide your name
   - Share your location
   - Describe your farm (size, soil type)
   - Select farming season
   - Specify water availability

### Sample Conversation

```
👤 User: Hello

🤖 Agribot: 🌾 Welcome to Agribot! 
Choose your language:
[English] [हिंदी (Hindi)]

👤 User: English

🤖 Agribot: 🙏 Namaste! I'm Agribot, your smart farming companion.
What should I call you?

👤 User: My name is Suresh

🤖 Agribot: Nice to meet you, Suresh! 🤝
Please share your village/city name and state.

👤 User: Pune, Maharashtra

🤖 Agribot: Great! Tell me about your farm:
- Farm size? (in acres/hectares)  
- Soil type? (Black/Clay/Sandy/Loam/Alluvial)

👤 User: 3 acres, black soil

🤖 Agribot: Which season are you planning to cultivate?
[Kharif] [Rabi] [Zaid]

👤 User: Kharif

🤖 Agribot: 🔍 Analyzing your farm conditions...
Generating your personalized crop recommendations... 🌱

🌾 Suresh, here are your top crop recommendations:

1. 🌱 Cotton (कपास)
📊 Suitability: Excellent (95%)
⏱️ Growth Period: 150-180 days
📈 Average Yield: 1.5-2.5 tons/hectare
💰 Market Demand: High
```

## 🛠️ API Endpoints

### Webhook Endpoints
- `GET /webhook` - Webhook verification
- `POST /webhook` - Receive WhatsApp messages

### Utility Endpoints
- `GET /` - Bot information and status
- `GET /health` - Health check

## 📊 Supported Crops

The bot provides recommendations for major Indian crops:

| Crop | Season | Soil Types | Water Req. |
|------|--------|------------|------------|
| Rice (चावल) | Kharif | Clay, Alluvial | High |
| Wheat (गेहूं) | Rabi | Loam, Clay-loam | Medium |
| Cotton (कपास) | Kharif | Black, Alluvial | Medium |
| Sugarcane (गन्ना) | Perennial | Loam, Clay-loam | Very High |
| Maize (मक्का) | Kharif/Rabi | Loam, Sandy-loam | Medium |
| Soybean (सोयाबीन) | Kharif | Black, Clay-loam | Medium |

## 🌐 Supported Languages

- **English**: Full conversational support
- **हिंदी (Hindi)**: Complete bilingual experience
- **Voice Support**: Process voice messages in both languages

## 🔧 Configuration

### Weather API Setup (Optional)

1. Get API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Add to `.env` file: `OPENWEATHER_API_KEY=your_key`
3. Enable real-time weather data and alerts

### Voice Processing Setup (Optional)

1. **Google Speech-to-Text**:
   - Create Google Cloud Project
   - Enable Speech-to-Text API
   - Download service account key
   - Set `GOOGLE_APPLICATION_CREDENTIALS` path

### Database Integration

Current implementation uses in-memory storage for demo. For production:

1. **PostgreSQL Setup**:
   ```bash
   npm install pg
   # Update DATABASE_URL in .env
   ```

2. **MongoDB Setup**:
   ```bash
   npm install mongodb
   # Update DATABASE_URL in .env
   ```

## 🧪 Testing

### Manual Testing
1. **Send test messages** to your WhatsApp bot
2. **Try different conversation flows**
3. **Test voice messages** (if configured)
4. **Verify multilingual support**

### Automated Testing
```bash
npm test
```

## 📈 Analytics & Monitoring

The bot tracks various metrics:
- Total farmers registered
- Recommendations generated
- Language preferences
- Popular crops by region
- User feedback and ratings

Access analytics through the database service:
```javascript
const { getDatabase } = require('./src/database/schema');
const db = getDatabase();
const analytics = await db.getAnalytics();
```

## 🔍 Troubleshooting

### Common Issues

1. **Webhook not receiving messages**
   - Check webhook URL is publicly accessible
   - Verify webhook token matches
   - Check Meta Developer Console logs

2. **Bot not responding**
   - Check server logs: `npm run dev`
   - Verify WhatsApp credentials
   - Test health endpoint: `/health`

3. **Voice messages not working**
   - Check Google Cloud credentials
   - Verify Speech-to-Text API is enabled
   - Check temporary directory permissions

### Debug Mode
```bash
NODE_ENV=development LOG_LEVEL=debug npm run dev
```

## 🚀 Deployment

### Deploy to Railway

1. **Connect repository** to Railway
2. **Set environment variables**
3. **Deploy automatically**

### Deploy to Render

1. **Create new Web Service**
2. **Connect GitHub repository**
3. **Configure build and start commands**:
   - Build: `npm install`
   - Start: `npm start`

### Deploy to Heroku

```bash
heroku create your-app-name
heroku config:set WHATSAPP_ACCESS_TOKEN=your_token
heroku config:set WHATSAPP_PHONE_NUMBER_ID=your_id
git push heroku main
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team HackSmiths

- **Problem Statement**: SIH25030 - AI-Based Crop Recommendations for Farmers
- **Theme**: Agriculture, FoodTech and Rural Development
- **Category**: Software
- **Event**: Smart India Hackathon 2025

## 🙏 Acknowledgments

- **Smart India Hackathon 2025** for the opportunity
- **Meta WhatsApp Business API** for messaging platform
- **OpenWeatherMap** for weather data
- **Indian Council of Agricultural Research (ICAR)** for crop data references
- **Ministry of Agriculture & Farmers Welfare** for agricultural guidelines

## 📞 Support

For support and queries:
- Create an issue in this repository
- Email: [your-email@domain.com]
- WhatsApp: [Your bot number] (for testing)

---

<div align="center">

**🌾 Empowering Farmers with AI-Driven Agriculture 🌾**

Made with ❤️ by Team HackSmiths for Smart India Hackathon 2025

</div>