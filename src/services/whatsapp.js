const axios = require('axios');
const { logger } = require('../utils/logger');

class WhatsAppService {
  constructor() {
    this.accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    this.baseURL = `https://graph.facebook.com/v18.0/${this.phoneNumberId}`;
  }

  /**
   * Send a text message to a WhatsApp user
   */
  async sendTextMessage(to, text) {
    try {
      const response = await axios.post(
        `${this.baseURL}/messages`,
        {
          messaging_product: 'whatsapp',
          to: to,
          type: 'text',
          text: {
            body: text
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      logger.info(`✅ Message sent successfully to ${to}`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Failed to send message to ${to}:`, error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Send an interactive button message
   */
  async sendButtonMessage(to, text, buttons) {
    try {
      const response = await axios.post(
        `${this.baseURL}/messages`,
        {
          messaging_product: 'whatsapp',
          to: to,
          type: 'interactive',
          interactive: {
            type: 'button',
            body: {
              text: text
            },
            action: {
              buttons: buttons.map((button, index) => ({
                type: 'reply',
                reply: {
                  id: `btn_${index}`,
                  title: button
                }
              }))
            }
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      logger.info(`✅ Button message sent successfully to ${to}`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Failed to send button message to ${to}:`, error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Send a list message with multiple options
   */
  async sendListMessage(to, text, buttonText, sections) {
    try {
      const response = await axios.post(
        `${this.baseURL}/messages`,
        {
          messaging_product: 'whatsapp',
          to: to,
          type: 'interactive',
          interactive: {
            type: 'list',
            body: {
              text: text
            },
            action: {
              button: buttonText,
              sections: sections
            }
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      logger.info(`✅ List message sent successfully to ${to}`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Failed to send list message to ${to}:`, error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Mark a message as read
   */
  async markAsRead(messageId) {
    try {
      const response = await axios.post(
        `${this.baseURL}/messages`,
        {
          messaging_product: 'whatsapp',
          status: 'read',
          message_id: messageId
        },
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      logger.info(`✅ Message ${messageId} marked as read`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Failed to mark message ${messageId} as read:`, error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Download media file (for voice messages, images, etc.)
   */
  async downloadMedia(mediaId) {
    try {
      // First, get the media URL
      const mediaResponse = await axios.get(
        `https://graph.facebook.com/v18.0/${mediaId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`
          }
        }
      );

      const mediaUrl = mediaResponse.data.url;

      // Download the actual media file
      const fileResponse = await axios.get(mediaUrl, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`
        },
        responseType: 'arraybuffer'
      });

      logger.info(`✅ Media ${mediaId} downloaded successfully`);
      return {
        data: fileResponse.data,
        contentType: fileResponse.headers['content-type']
      };
    } catch (error) {
      logger.error(`❌ Failed to download media ${mediaId}:`, error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = { WhatsAppService };