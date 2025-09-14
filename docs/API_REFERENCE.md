# 📚 API Reference - Agribot WhatsApp Chatbot

Complete API documentation for the Agribot WhatsApp crop recommendation chatbot.

## 🌐 Base URL

```
Production: https://your-domain.com
Local Development: http://localhost:3000
```

## 🔗 Endpoints Overview

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| GET | `/` | Bot information | None |
| GET | `/health` | Health check | None |
| GET | `/webhook` | Webhook verification | Token |
| POST | `/webhook` | Receive WhatsApp messages | Token |

## 📋 Detailed API Reference

### 1. Bot Information

Get general information about the bot.

**Endpoint**: `GET /`

**Response**:
```json
{
  "message": "WhatsApp Crop Recommendation Bot - Agribot",
  "description": "AI-powered chatbot for farmers to get crop recommendations",
  "team": "HackSmiths - SIH 2025",
  "endpoints": {
    "health": "/health",
    "webhook": "/webhook"
  }
}
```

**Example**:
```bash
curl -X GET https://your-domain.com/
```

---

### 2. Health Check

Monitor bot health and status.

**Endpoint**: `GET /health`

**Response**:
```json
{
  "status": "OK",
  "message": "WhatsApp Crop Bot Server is running",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

**Status Codes**:
- `200`: Service healthy
- `500`: Service unhealthy

**Example**:
```bash
curl -X GET https://your-domain.com/health
```

---

### 3. Webhook Verification

Verify webhook for WhatsApp Cloud API integration.

**Endpoint**: `GET /webhook`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hub.mode` | string | Yes | Must be "subscribe" |
| `hub.verify_token` | string | Yes | Verification token |
| `hub.challenge` | string | Yes | Challenge string |

**Success Response**:
```
Status: 200
Body: {hub.challenge value}
```

**Error Response**:
```
Status: 403
Body: "Forbidden"
```

**Example**:
```bash
curl -X GET "https://your-domain.com/webhook?hub.mode=subscribe&hub.verify_token=your_token&hub.challenge=test_challenge"
```

---

### 4. Receive WhatsApp Messages

Process incoming WhatsApp messages.

**Endpoint**: `POST /webhook`

**Headers**:
```
Content-Type: application/json
X-Hub-Signature-256: sha256={signature} (optional)
```

**Request Body Structure**:
```json
{
  "object": "whatsapp_business_account",
  "entry": [
    {
      "id": "WHATSAPP_BUSINESS_ACCOUNT_ID",
      "changes": [
        {
          "value": {
            "messaging_product": "whatsapp",
            "metadata": {
              "display_phone_number": "PHONE_NUMBER",
              "phone_number_id": "PHONE_NUMBER_ID"
            },
            "contacts": [
              {
                "profile": {
                  "name": "CONTACT_NAME"
                },
                "wa_id": "WHATSAPP_ID"
              }
            ],
            "messages": [
              {
                "from": "PHONE_NUMBER",
                "id": "wamid.MESSAGE_ID",
                "timestamp": "TIMESTAMP",
                "type": "text",
                "text": {
                  "body": "MESSAGE_BODY"
                }
              }
            ]
          },
          "field": "messages"
        }
      ]
    }
  ]
}
```

**Message Types Supported**:

#### Text Message
```json
{
  "type": "text",
  "text": {
    "body": "Hello, I need crop recommendations"
  }
}
```

#### Interactive Button Reply
```json
{
  "type": "interactive",
  "interactive": {
    "type": "button_reply",
    "button_reply": {
      "id": "btn_0",
      "title": "English"
    }
  }
}
```

#### Interactive List Reply
```json
{
  "type": "interactive",
  "interactive": {
    "type": "list_reply",
    "list_reply": {
      "id": "soil_black",
      "title": "Black Soil",
      "description": "काली मिट्टी"
    }
  }
}
```

#### Location Message
```json
{
  "type": "location",
  "location": {
    "latitude": 18.5204,
    "longitude": 73.8567,
    "name": "Pune, Maharashtra",
    "address": "Pune, Maharashtra, India"
  }
}
```

#### Voice/Audio Message
```json
{
  "type": "audio",
  "audio": {
    "id": "MEDIA_ID",
    "mime_type": "audio/ogg; codecs=opus"
  }
}
```

**Response**:
```json
{
  "status": "success",
  "message": "Message processed"
}
```

**Status Codes**:
- `200`: Message processed successfully
- `400`: Invalid request body
- `401`: Invalid webhook token
- `500`: Internal server error

---

## 🤖 Bot Conversation Flow

### Conversation States

| State | Description | User Input Expected |
|-------|-------------|-------------------|
| `initial` | Bot startup | Greeting message |
| `language_selection` | Choose language | "English" or "Hindi" |
| `collecting_name` | Get farmer's name | Any text |
| `collecting_location` | Get location | City/state or GPS |
| `collecting_farm_details` | Get farm info | Farm size and soil type |
| `collecting_season` | Get season | Kharif/Rabi/Zaid |
| `collecting_water_source` | Get water info | Water availability |
| `showing_recommendations` | Display results | Follow-up queries |

### Command Reference

| Command | Language | Description |
|---------|----------|-------------|
| `hello`, `hi`, `start` | Both | Start conversation |
| `help` | English | Show help menu |
| `मदद` | Hindi | Show help menu |
| `restart`, `start over` | English | Reset conversation |
| `language`, `भाषा` | Both | Change language |
| `weather`, `मौसम` | Both | Get weather update |
| `fertilizer [crop]` | English | Get fertilizer guide |
| `उर्वरक [फसल]` | Hindi | Get fertilizer guide |
| `irrigation [crop]` | English | Get irrigation schedule |
| `सिंचाई [फसल]` | Hindi | Get irrigation schedule |

## 📊 Data Models

### Farmer Data Structure
```json
{
  "id": "unique_id",
  "phoneNumber": "+919876543210",
  "name": "राम कुमार",
  "location": "Pune, Maharashtra",
  "farmSize": 2,
  "soilType": "black",
  "season": "kharif",
  "waterAvailability": "medium",
  "preferredLanguage": "hindi",
  "experience": "experienced",
  "temperature": 28,
  "rainfall": 50
}
```

### Crop Recommendation Structure
```json
{
  "cropName": "Cotton (कपास)",
  "cropKey": "cotton",
  "score": 85,
  "suitability": "Excellent",
  "reasons": [
    "✅ Suitable for black soil",
    "✅ Perfect for kharif season",
    "✅ Water requirement matches availability"
  ],
  "details": {
    "growthPeriod": "150-180 days",
    "avgYield": "1.5-2.5 tons/hectare",
    "marketDemand": "High",
    "waterRequirement": "medium",
    "fertilizer": {
      "nitrogen": "High",
      "phosphorus": "Medium", 
      "potassium": "High"
    },
    "diseases": ["Bollworm", "Bacterial Blight", "Fusarium Wilt"],
    "tips": [
      "Use Bt cotton varieties",
      "Integrated pest management essential"
    ]
  }
}
```

### Session Data Structure
```json
{
  "id": "session_id",
  "phoneNumber": "+919876543210",
  "state": "showing_recommendations",
  "language": "hindi",
  "farmerData": {
    "name": "राम कुमार",
    "location": "Pune, Maharashtra"
  },
  "recommendations": [],
  "currentStep": 5,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "lastActivity": "2025-01-15T10:35:00.000Z"
}
```

## 🌾 Crop Database Schema

### Supported Crops
```json
{
  "rice": {
    "name": "Rice (चावल)",
    "seasons": ["kharif"],
    "soilTypes": ["clay", "clayey-loam", "alluvial"],
    "waterRequirement": "high",
    "temperatureRange": { "min": 20, "max": 35 },
    "rainfallRequirement": { "min": 100, "max": 200 },
    "growthPeriod": "90-120 days",
    "marketDemand": "Very High",
    "avgYield": "3-4 tons/hectare"
  }
}
```

### Soil Types
```json
{
  "black": {
    "name": "Black Soil (काली मिट्टी)",
    "characteristics": ["High water retention", "Rich in nutrients"],
    "pH": "6.5-8.0",
    "drainage": "Poor to moderate"
  }
}
```

### Seasons
```json
{
  "kharif": {
    "name": "Kharif (खरीफ)",
    "months": "June-November",
    "description": "Monsoon season crops",
    "characteristics": ["High rainfall", "Warm weather"]
  }
}
```

## 🌤️ Weather API Integration

### Weather Data Structure
```json
{
  "location": "Pune, Maharashtra",
  "temperature": 28,
  "humidity": 65,
  "rainfall": 15,
  "description": "Light rain",
  "windSpeed": 3.8,
  "pressure": 1010,
  "alert": "🌧️ Light rain expected! Good for kharif crops"
}
```

### Weather Alerts
- Temperature alerts (hot/cold warnings)
- Humidity alerts (disease risk)
- Rain alerts (irrigation/drainage advice)
- Storm warnings (crop protection)

## 🎤 Voice Processing

### Voice Message Processing
```json
{
  "success": true,
  "transcription": "मुझे धान की खेती के बारे में जानकारी चाहिए",
  "confidence": 0.95,
  "language": "hindi"
}
```

### Supported Audio Formats
- `audio/ogg` - WhatsApp voice messages
- `audio/mpeg` - MP3 files
- `audio/wav` - WAV files
- `audio/mp4` - MP4 audio

## 🔒 Security & Authentication

### Webhook Verification
WhatsApp webhooks include signature verification:
```
X-Hub-Signature-256: sha256=signature_hash
```

### Rate Limiting
- 1000 requests per hour per phone number
- 100 requests per minute per phone number
- Webhook timeout: 20 seconds

### Data Privacy
- User data stored temporarily for conversation flow
- No persistent storage of personal information
- GDPR compliant data handling

## 📈 Analytics & Monitoring

### Key Metrics Tracked
```json
{
  "totalFarmers": 150,
  "totalRecommendations": 420,
  "totalFeedbacks": 89,
  "averageRecommendationsPerFarmer": 2.8,
  "languageDistribution": {
    "english": 60,
    "hindi": 90
  },
  "soilTypeDistribution": {
    "black": 45,
    "alluvial": 32,
    "clay": 28
  },
  "cropPopularity": {
    "rice": 89,
    "wheat": 67,
    "cotton": 54
  }
}
```

## 🚨 Error Handling

### Error Response Format
```json
{
  "error": "Invalid request",
  "code": "INVALID_REQUEST",
  "message": "Missing required field: phone_number",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

### Common Error Codes
| Code | HTTP Status | Description |
|------|------------|-------------|
| `INVALID_REQUEST` | 400 | Malformed request body |
| `UNAUTHORIZED` | 401 | Invalid webhook token |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |
| `SERVICE_UNAVAILABLE` | 503 | Temporary outage |

## 🧪 Testing

### Test Message Examples

#### Basic Flow Test
```bash
curl -X POST https://your-domain.com/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "object": "whatsapp_business_account",
    "entry": [{
      "changes": [{
        "value": {
          "messages": [{
            "from": "919876543210",
            "id": "test_message_id",
            "timestamp": "1642234567",
            "type": "text",
            "text": {"body": "hello"}
          }]
        }
      }]
    }]
  }'
```

#### Interactive Button Test
```json
{
  "type": "interactive",
  "interactive": {
    "type": "button_reply", 
    "button_reply": {
      "id": "btn_0",
      "title": "English"
    }
  }
}
```

### Load Testing
```bash
# Install artillery for load testing
npm install -g artillery

# Run load test
artillery run load-test-config.yml
```

## 📚 External APIs

### WhatsApp Cloud API
- **Base URL**: `https://graph.facebook.com/v18.0`
- **Authentication**: Bearer token
- **Rate Limits**: 1000 messages/second

### OpenWeatherMap API  
- **Base URL**: `https://api.openweathermap.org/data/2.5`
- **Authentication**: API key
- **Rate Limits**: 1000 calls/day (free tier)

### Google Speech-to-Text API
- **Base URL**: `https://speech.googleapis.com/v1`
- **Authentication**: Service account JSON
- **Rate Limits**: 1000 requests/minute

---

## 🔧 SDK & Libraries

### Node.js Integration
```javascript
const { WhatsAppService } = require('./src/services/whatsapp');
const { CropRecommendationService } = require('./src/services/cropRecommendation');

const whatsapp = new WhatsAppService();
const cropService = new CropRecommendationService();

// Send message
await whatsapp.sendTextMessage(phoneNumber, 'Hello from Agribot!');

// Get recommendations  
const recommendations = cropService.recommendCrops(farmerData);
```

### Environment Variables Required
```bash
WHATSAPP_ACCESS_TOKEN=your_token
WHATSAPP_PHONE_NUMBER_ID=your_id
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_verify_token
OPENWEATHER_API_KEY=your_weather_key
GOOGLE_APPLICATION_CREDENTIALS=./service-key.json
PORT=3000
NODE_ENV=production
```

---

**📞 Support**: For API-related questions, please create an issue in the GitHub repository or contact the development team.