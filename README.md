# Joke AI Agent

Um agente de IA capaz de gerar piadas e interagir com o usuário em tempo real utilizando a **Groq API**. O projeto foi desenvolvido com foco na organização do código através da arquitetura **Model-View-Presenter (MVP)**, promovendo a separação de responsabilidades entre interface, lógica de negócio e controle da aplicação.

---

## 📚 Contexto do Projeto

Este projeto foi desenvolvido como parte do curso **Programação com IA Generativa**, com o objetivo de aplicar conceitos de desenvolvimento web aliados à integração com modelos de Inteligência Artificial.

Durante o desenvolvimento, foram utilizadas técnicas de **Engenharia de Prompts**, utilizando estruturas como:

- **COSTAR** – para estruturar prompts de forma clara e eficiente;
- **R-A-O (Role, Action, Output)** – para definir o papel da IA, a ação esperada e o formato da resposta.

Essas técnicas contribuíram para a criação de prompts mais consistentes e respostas mais precisas.

---

## ✨ Funcionalidades

- 💬 Chat interativo com Inteligência Artificial
- 😂 Geração de piadas em tempo real
- 📜 Histórico da conversa durante a sessão
- ⚡ Interface dinâmica e responsiva
- 🔄 Comunicação assíncrona com o backend
- 🔒 Proteção da chave da API utilizando Netlify Functions

---

## 🛠 Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- Netlify Functions
- Groq API

---

## 🌐 Acesse a aplicação

Você pode utilizar a aplicação diretamente pelo navegador, sem necessidade de instalação.

🔗 **https://joke-ai-agent.netlify.app/**

---

## 🏛 Arquitetura MVP

O projeto foi desenvolvido utilizando a arquitetura **Model-View-Presenter (MVP)** para separar as responsabilidades entre interface, controle e lógica de negócio.

<p align="center">
  <img src="mvp.png" alt="Arquitetura MVP do Joke AI Agent" width="900">
</p>

---

## 📁 Estrutura do Projeto

```text
public/
└── js/
    ├── app.js
    ├── controller/
    │   └── ChatController.js
    ├── model/
    │   └── ChatModel.js
    └── view/
        └── ChatView.js

netlify/
└── functions/
    └── chat.js
```

---

## 🔄 Fluxo da Aplicação

```text
Usuário
   │
   ▼
View
(ChatView.js)
   │
   ▼
Presenter
(ChatController.js)
   │
   ▼
Model
(ChatModel.js)
   │
   ▼
Netlify Function
(chat.js)
   │
   ▼
Groq API
   │
   ▼
Resposta
   │
   ▼
Model
   │
   ▼
Presenter
   │
   ▼
View
```

---

## 🚀 Executando localmente

Clone o repositório e execute os comandos abaixo:

```bash
git clone https://github.com/dearthaina/joke-ai-agent.git

cd joke-ai-agent

npm install

netlify dev
```

---

## 🎯 Objetivos de Aprendizagem

Este projeto foi desenvolvido para praticar conceitos como:

- Arquitetura MVP;
- Organização de projetos Front-end;
- Consumo de APIs REST;
- Integração com modelos de IA utilizando a Groq API;
- Engenharia de Prompts (COSTAR e R-A-O);
- JavaScript moderno (ES6+);
- Programação assíncrona (`async/await`);
- Manipulação do DOM;
- Separação de responsabilidades;
- Boas práticas de desenvolvimento.

---

## 👩‍💻 Desenvolvido por

**Thainá Gomes Amaral**

GitHub: https://github.com/dearthaina
