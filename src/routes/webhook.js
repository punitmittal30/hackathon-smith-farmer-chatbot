const express = require('express');
const { logger } = require('../utils/logger');
const { WhatsAppService } = require('../services/whatsapp');
const { MessageHandler } = require('../services/messageHandler');

const router = express.Router();
const whatsappService = new WhatsAppService();
const messageHandler = new MessageHandler();

// Webhook verification (GET request)
router.get('/', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN) {
    logger.info('✅ Webhook verified successfully');
    res.status(200).send(challenge);
  } else {
    logger.error('❌ Webhook verification failed');
    res.status(403).send('Forbidden');
  }
});

// Webhook endpoint for receiving messages (POST request)
router.post('/', async (req, res) => {
  try {
    logger.info('📨 Received webhook data:', JSON.stringify(req.body, null, 2));

    const body = req.body;
    
    // Check if this is a WhatsApp message
    if (body.object === 'whatsapp_business_account') {
      if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.messages) {
        const message = body.entry[0].changes[0].value.messages[0];
        const senderPhoneNumber = message.from;
        const messageType = message.type;

        logger.info(`📱 New message from ${senderPhoneNumber}, type: ${messageType}`);

        // Process the message through message handler
        await messageHandler.handleMessage(message, senderPhoneNumber);
      }

      // Handle message status updates (delivered, read, etc.)
      if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.statuses) {
        const status = body.entry[0].changes[0].value.statuses[0];
        logger.info(`📊 Message status update:`, status);
      }
    }

    res.status(200).send('OK');
  } catch (error) {
    logger.error('❌ Error processing webhook:', error);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;