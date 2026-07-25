// js/view/ChatView.js
// Responsável por toda a renderização do chat na tela.

class ChatView {
  constructor() {
    this.chatEl = document.getElementById('chat');
    this.inputEl = document.getElementById('input');
    this.sendBtn = document.getElementById('sendBtn');
    this.formEl = document.getElementById('composer');
    this.quickbarEl = document.getElementById('quickbar');
  }

  addUserBubble(text) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble bubble--user';
    bubble.textContent = text;
    this.chatEl.appendChild(bubble);
    this._scrollToBottom();
  }

  addBotBubble(text) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble bubble--bot';
    bubble.textContent = text;
    this.chatEl.appendChild(bubble);
    this._scrollToBottom();
  }

  addErrorBubble(text) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble bubble--error';
    bubble.textContent = `⚠️ ${text}`;
    this.chatEl.appendChild(bubble);
    this._scrollToBottom();
  }

  showTyping() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble bubble--bot bubble--typing';
    bubble.id = 'typingBubble';
    bubble.innerHTML = '<span></span><span></span><span></span>';
    this.chatEl.appendChild(bubble);
    this._scrollToBottom();
  }

  hideTyping() {
    const el = document.getElementById('typingBubble');
    if (el) el.remove();
  }

  setSending(isSending) {
    this.sendBtn.disabled = isSending;
    this.inputEl.disabled = isSending;
  }

  clearInput() {
    this.inputEl.value = '';
    this.inputEl.focus();
  }

  onSubmit(handler) {
    this.formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = this.inputEl.value.trim();
      if (!text) return;
      handler(text);
    });
  }

  onQuickTopic(handler) {
    this.quickbarEl.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      handler(chip.dataset.tema);
    });
  }

  _scrollToBottom() {
    this.chatEl.scrollTop = this.chatEl.scrollHeight;
  }
}
