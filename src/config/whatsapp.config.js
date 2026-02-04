const axios = require('axios');

class WhatsAppConfig {
  constructor() {
    this.apiUrl = process.env.WHATSAPP_API_URL;
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    this.accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    
    this.client = axios.create({
      baseURL: `${this.apiUrl}/${this.phoneNumberId}`,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async sendMessage(to, message) {
    try {
      const response = await this.client.post('/messages', {
        messaging_product: "whatsapp",
        to: to,
        type: "text",
        text: { body: message }
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error.response?.data || error.message);
      throw error;
    }
  }

  async sendTemplate(to, templateName, languageCode = "en_US", components = []) {
    const response = await this.client.post('/messages', {
      messaging_product: "whatsapp",
      to: to,
      type: "template",
      template: {
        name: templateName,
        language: { code: languageCode },
        components: components
      }
    });
    return response.data;
  }
}

module.exports = new WhatsAppConfig();