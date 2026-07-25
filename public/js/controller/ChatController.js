// js/controller/ChatController.js
// Orquestra as interações entre o ChatModel (dados/API) e o ChatView (tela).

class ChatController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.onSubmit((text) => this._handleUserMessage(text));
    this.view.onQuickTopic((tema) => this._handleQuickTopic(tema));
  }

  iniciar() {
    const boasVindas =
      'E aí! Eu sou o Zé Piadista 🎤 Peça uma piada (de qualquer tema) ou clique em um dos botões abaixo!';
    this.view.addBotBubble(boasVindas);
    this.model.addMessage('assistant', boasVindas);
  }

  _handleQuickTopic(tema) {
    const texto = tema === 'aleatória' ? 'Conta uma piada aleatória!' : `Conta uma piada de ${tema}`;
    this._handleUserMessage(texto);
  }

  async _handleUserMessage(text) {
    this.view.addUserBubble(text);
    this.model.addMessage('user', text);
    this.view.clearInput();
    this.view.setSending(true);
    this.view.showTyping();

    try {
      const reply = await this.model.pedirPiada();
      this.view.hideTyping();
      this.view.addBotBubble(reply);
      this.model.addMessage('assistant', reply);
    } catch (err) {
      this.view.hideTyping();
      this.view.addErrorBubble(err.message || 'Não consegui buscar uma piada agora. Tenta de novo!');
    } finally {
      this.view.setSending(false);
    }
  }
}
