/**
 * Gemini Chat Example using templates
 */

const fs = require('fs');
const path = require('path');

class GeminiChat {
  constructor(apiKey = null) {
    this.apiKey = apiKey || process.env.GEMINI_API_KEY;
    if (!this.apiKey) {
      throw new Error('GEMINI_API_KEY not set');
    }
    this.templatesDir = path.join(__dirname, '..', '..', 'templates');
  }

  loadTemplate(name) {
    const templatePath = path.join(this.templatesDir, `${name}.json`);
    return JSON.parse(fs.readFileSync(templatePath, 'utf8'));
  }

  async chat(message, template = 'chat/conversation') {
    const tmpl = this.loadTemplate(template);
    
    // Format template with message
    const content = tmpl.messages[0].content.replace('{{input}}', message);
    
    const {GoogleGenAI} = require('@google/genai');
    const ai = new GoogleGenAI({apiKey: this.apiKey});
    
    const response = await ai.models.generateContent({
      model: tmpl.model,
      contents: content,
      config: {
        temperature: tmpl.config.temperature,
        topP: tmpl.config.top_p,
        topK: tmpl.config.top_k,
        maxOutputTokens: tmpl.config.max_output_tokens,
        systemInstruction: tmpl.system_instruction
      }
    });
    
    return response.text;
  }
}

module.exports = {GeminiChat};

// Example usage
if (require.main === module) {
  (async () => {
    const chat = new GeminiChat();
    const response = await chat.chat('Hello! What can you help me with?');
    console.log(response);
  })();
}
