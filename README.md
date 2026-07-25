# Joke AI Agent

Um agente de IA capaz de gerar piadas e interagir com o usuário em tempo real utilizando a **Groq API**. O projeto foi desenvolvido com foco na organização do código através da arquitetura **Model-View-Presenter (MVP)**, promovendo a separação de responsabilidades entre interface, lógica de negócio e controle da aplicação.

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

## 🏛 Arquitetura MVP

A aplicação foi desenvolvida utilizando o padrão **Model-View-Presenter (MVP)**, garantindo a separação entre interface, regras de negócio e controle da aplicação. Essa arquitetura facilita a manutenção, reutilização e evolução do projeto.

<p align="center">
  <img src="mvp.png" alt="Arquitetura MVP do Joke AI Agent" width="900">
</p>

### Model

Responsável pela lógica de negócio e pelos dados da aplicação.

- Armazena o histórico das mensagens;
- Realiza a comunicação com o backend;
- Processa as respostas da IA.

**Arquivo:**

```text
ChatModel.js
```

### View

Responsável pela interface com o usuário.

- Exibe mensagens na tela;
- Captura as ações do usuário;
- Atualiza os elementos da interface;
- Exibe estados de carregamento.

**Arquivo:**

```text
ChatView.js
```

### Presenter (Controller)

Responsável por intermediar a comunicação entre a View e o Model.

- Recebe os eventos da View;
- Coordena o fluxo da aplicação;
- Solicita dados ao Model;
- Atualiza a View com os resultados.

**Arquivo:**

```text
ChatController.js
```

> **Observação:** embora a pasta seja chamada **controller**, a classe `ChatController` exerce o papel de **Presenter** dentro da arquitetura MVP.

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

## 🚀 Como executar o projeto

### Clone o repositório

```bash
git clone https://github.com/dearthaina/joke-ai-agent.git
```

### Acesse a pasta do projeto

```bash
cd joke-ai-agent
```

### Instale as dependências

```bash
npm install
```

### Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API da Groq:

```env
GROQ_API_KEY=sua_chave_aqui
```

### Execute o projeto

```bash
netlify dev
```

A aplicação ficará disponível em:

```text
http://localhost:8888
```

---

## 🎯 Objetivos de Aprendizagem

Este projeto foi desenvolvido para praticar conceitos como:

- Arquitetura MVP;
- Organização de projetos Front-end;
- Consumo de APIs REST;
- JavaScript moderno (ES6+);
- Programação assíncrona (`async/await`);
- Manipulação do DOM;
- Separação de responsabilidades;
- Boas práticas de desenvolvimento.

---

