// js/app.js
// Ponto de entrada: instancia Model, View e Controller.

document.addEventListener('DOMContentLoaded', () => {
  const model = new ChatModel();
  const view = new ChatView();
  const controller = new ChatController(model, view);
  controller.iniciar();
});
