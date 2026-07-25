// js/model/ChatModel.js
// Responsável por guardar o histórico da conversa e falar com o backend
// (netlify/functions/chat.js), que por sua vez chama a Groq API.

class ChatModel {
  constructor() {
    this.messages = []; // [{ role: 'user' | 'assistant', content: string }]
  }

  addMessage(role, content) {
    this.messages.push({ role, content });
  }

  getHistory() {
    return this.messages;
  }

  async pedirPiada() {
    const response = await fetch('/.netlify/functions/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: this.messages }),
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.error || `Erro ${response.status} ao falar com o servidor.`);
    }

    const data = await response.json();
    return data.reply;
  }
}
