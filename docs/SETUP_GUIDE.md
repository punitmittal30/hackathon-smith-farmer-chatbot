# 🛠️ Complete Setup Guide - Agribot WhatsApp Chatbot

This comprehensive guide will help you set up and deploy the Agribot WhatsApp crop recommendation chatbot from scratch.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [WhatsApp Business API Setup](#whatsapp-business-api-setup)
3. [Project Setup](#project-setup)
4. [Environment Configuration](#environment-configuration)
5. [Testing Setup](#testing-setup)
6. [Production Deployment](#production-deployment)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements
- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher
- **Git**: For version control
- **Code Editor**: VS Code recommended

### Third-Party Accounts Required
1. **Meta Developer Account** (for WhatsApp API)
2. **OpenWeatherMap Account** (optional, for weather data)
3. **Google Cloud Account** (optional, for voice processing)
4. **Deployment Platform**: Railway, Render, or Heroku

## WhatsApp Business API Setup

### Step 1: Create Meta Developer Account

1. Visit [developers.facebook.com](https://developers.facebook.com)
2. Click **"Get Started"** and log in with Facebook/Meta account
3. Complete account verification if required

### Step 2: Create WhatsApp Business App

1. Go to **"My Apps"** → **"Create App"**
2. Choose **"Business"** app type
3. Fill in app details:
   - **App Name**: "Agribot Crop Assistant"
   - **Contact Email**: Your email
   - **Business Manager Account**: Select or create

### Step 3: Add WhatsApp Product

1. In your app dashboard, click **"Add Product"**
2. Find **"WhatsApp"** and click **"Set Up"**
3. In WhatsApp settings:
   - Select **"API Setup"** tab
   - Note down your **Access Token**
   - Note down your **Phone Number ID**
   - Note down **WhatsApp Business Account ID**

### Step 4: Configure Webhook

1. In WhatsApp settings, go to **"Configuration"**
2. Set up webhook:
   - **Callback URL**: `https://your-domain.com/webhook`
   - **Verify Token**: Create a secure random string (save this)
   - **Webhook Fields**: Select `messages`, `message_deliveries`, `message_reads`

### Step 5: Add Phone Number

1. Go to **"Phone Numbers"** tab
2. Add and verify your WhatsApp Business phone number
3. Complete business verification process

## Project Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/your-username/whatsapp-crop-bot.git
cd whatsapp-crop-bot
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create Directory Structure

Ensure your project has this structure:
```
whatsapp-crop-bot/
├── src/
│   ├── data/
│   ├── database/
│   ├── routes/
│   ├── services/
│   └── utils/
├── logs/
├── temp/
├── docs/
├── package.json
├── .env
└── README.md
```

Create missing directories:
```bash
mkdir -p logs temp
```

## Environment Configuration

### Step 1: Create Environment File

```bash
cp .env.example .env
```

### Step 2: Configure Basic Settings

Edit `.env` file:

```env
# Server Configuration
PORT=3000
NODE_ENV=development
LOG_LEVEL=info

# WhatsApp Cloud API - REQUIRED
WHATSAPP_ACCESS_TOKEN=EAAxxxxxxxxxxxxxxx
WHATSAPP_PHONE_NUMBER_ID=123456789012345
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_secure_random_token_here

# WhatsApp Business Account (Optional)
WHATSAPP_BUSINESS_ACCOUNT_ID=123456789012345
```

### Step 3: Weather API Setup (Optional)

1. **Get OpenWeather API Key**:
   - Visit [openweathermap.org](https://openweathermap.org/api)
   - Sign up for free account
   - Get API key from dashboard

2. **Add to .env**:
   ```env
   OPENWEATHER_API_KEY=your_openweather_api_key_here
   ```

### Step 4: Voice Processing Setup (Optional)

1. **Google Speech-to-Text**:
   - Create project at [console.cloud.google.com](https://console.cloud.google.com)
   - Enable Speech-to-Text API
   - Create service account and download JSON key
   - Place JSON file in project root

2. **Add to .env**:
   ```env
   GOOGLE_APPLICATION_CREDENTIALS=./service-account-key.json
   GOOGLE_CLOUD_PROJECT_ID=your-project-id
   ```

## Testing Setup

### Step 1: Local Development Server

```bash
npm run dev
```

The server should start on `http://localhost:3000`

### Step 2: Expose Local Server

For webhook testing, use ngrok:

```bash
# Install ngrok
npm install -g ngrok

# Expose local server
ngrok http 3000
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

### Step 3: Update Webhook URL

1. Go to Meta Developer Console
2. WhatsApp → Configuration
3. Update Callback URL: `https://abc123.ngrok.io/webhook`
4. Click **"Verify and Save"**

### Step 4: Test Webhook

Check if webhook is working:
1. Send a test message to your WhatsApp number
2. Check server logs for incoming messages
3. Verify bot responds correctly

### Step 5: Manual Testing Checklist

Test these scenarios:

- [ ] **Basic Flow**:
  - Send "Hello" to bot
  - Choose language (English/Hindi)
  - Complete full conversation flow
  - Receive crop recommendations

- [ ] **Commands**:
  - `help` - Show help menu
  - `weather` - Get weather update
  - `restart` - Reset conversation

- [ ] **Edge Cases**:
  - Invalid responses
  - Unsupported message types
  - Long text messages
  - Special characters

- [ ] **Multilingual**:
  - Switch between English and Hindi
  - Test Hindi input/output
  - Verify font rendering

## Production Deployment

### Option 1: Deploy to Railway

1. **Create Railway Account**: Visit [railway.app](https://railway.app)

2. **Connect Repository**:
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and deploy
   railway login
   railway deploy
   ```

3. **Set Environment Variables**:
   - Go to Railway dashboard
   - Add all environment variables from `.env`
   - Set `NODE_ENV=production`

4. **Update Webhook URL**:
   - Note your Railway app URL
   - Update webhook in Meta Console: `https://your-app.railway.app/webhook`

### Option 2: Deploy to Render

1. **Create Render Account**: Visit [render.com](https://render.com)

2. **Create Web Service**:
   - Connect GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Set environment variables

3. **Configure Environment**:
   - Add all variables from `.env`
   - Set `NODE_ENV=production`

4. **Update Webhook**: Use your Render service URL

### Option 3: Deploy to Heroku

1. **Install Heroku CLI**:
   ```bash
   npm install -g heroku
   ```

2. **Deploy**:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

3. **Set Environment Variables**:
   ```bash
   heroku config:set WHATSAPP_ACCESS_TOKEN=your_token
   heroku config:set WHATSAPP_PHONE_NUMBER_ID=your_id
   heroku config:set WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_token
   ```

## Database Setup (Optional)

### For Production Use

Replace in-memory storage with persistent database:

#### PostgreSQL Setup

1. **Install PostgreSQL dependencies**:
   ```bash
   npm install pg
   ```

2. **Get Database URL**:
   - Railway: Provision PostgreSQL add-on
   - Render: Create PostgreSQL instance
   - Heroku: Add Heroku Postgres

3. **Update Environment**:
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database
   ```

#### MongoDB Setup

1. **Install MongoDB dependencies**:
   ```bash
   npm install mongodb
   ```

2. **Get Database URL**:
   - Use MongoDB Atlas (cloud)
   - Or self-hosted MongoDB

3. **Update Environment**:
   ```env
   DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/database
   ```

## Performance Optimization

### Step 1: Enable Logging

```env
LOG_LEVEL=info
NODE_ENV=production
```

### Step 2: Set Up Monitoring

Add monitoring service:
- **Sentry**: For error tracking
- **New Relic**: For performance monitoring
- **LogRocket**: For user session recording

### Step 3: Implement Caching

For high-traffic scenarios:
- Add Redis for session storage
- Cache weather API responses
- Implement rate limiting

### Step 4: Database Optimization

- Index frequently queried fields
- Implement connection pooling
- Set up read replicas for scaling

## Security Configuration

### Step 1: Secure Environment Variables

- Never commit `.env` to version control
- Use platform-specific secret management
- Rotate API keys regularly

### Step 2: Rate Limiting

Add rate limiting middleware:
```bash
npm install express-rate-limit
```

### Step 3: Input Validation

- Sanitize all user inputs
- Validate webhook signatures
- Implement CORS properly

### Step 4: HTTPS Only

- Ensure all endpoints use HTTPS
- Set secure headers
- Validate SSL certificates

## Troubleshooting

### Common Issues

#### 1. Webhook Verification Failed

**Symptoms**: Can't verify webhook in Meta Console

**Solutions**:
- Check webhook URL is publicly accessible
- Verify token matches exactly
- Check server logs for errors
- Test with curl:
  ```bash
  curl -X GET "https://your-domain.com/webhook?hub.mode=subscribe&hub.verify_token=your_token&hub.challenge=test"
  ```

#### 2. Messages Not Received

**Symptoms**: Bot doesn't respond to messages

**Solutions**:
- Check webhook is verified and active
- Verify Access Token is valid
- Check phone number permissions
- Review WhatsApp API quotas

#### 3. "Invalid Access Token" Error

**Symptoms**: API calls return 401 errors

**Solutions**:
- Regenerate access token in Meta Console
- Check token has required permissions
- Verify app is approved for production

#### 4. Voice Messages Not Working

**Symptoms**: Voice processing fails

**Solutions**:
- Check Google Cloud credentials
- Verify Speech-to-Text API is enabled
- Check temporary directory permissions
- Monitor API quotas

### Debug Commands

```bash
# Check server status
curl https://your-domain.com/health

# Test webhook manually
curl -X POST https://your-domain.com/webhook \
  -H "Content-Type: application/json" \
  -d '{"test": "message"}'

# Check logs
heroku logs --tail  # For Heroku
railway logs        # For Railway
```

### Getting Help

If you encounter issues:

1. **Check Documentation**: Review WhatsApp API docs
2. **Community Support**: Join Meta Developer Community
3. **Stack Overflow**: Search for similar issues
4. **GitHub Issues**: Create issue in repository

## Next Steps

After successful setup:

1. **Monitor Performance**: Track response times and error rates
2. **Gather Feedback**: Collect user feedback for improvements
3. **Scale Infrastructure**: Plan for increased usage
4. **Add Features**: Implement advanced features like ML models
5. **Security Audit**: Regular security reviews

## Production Checklist

Before going live:

- [ ] All environment variables configured
- [ ] Webhook verified and working
- [ ] Database properly configured
- [ ] Logging and monitoring set up
- [ ] Error handling tested
- [ ] Rate limiting implemented
- [ ] Security measures in place
- [ ] Performance optimized
- [ ] Backup and recovery plan
- [ ] Documentation updated

---

**🎉 Congratulations!** Your Agribot WhatsApp chatbot should now be fully operational and ready to help farmers with crop recommendations!