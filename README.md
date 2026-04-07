# 🎓 OlloApp Engineering Lab — Portal Educacional

<p align="center">
  <img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase" alt="Firebase">
  <img src="https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?logo=tailwindcss" alt="Tailwind">
  <img src="https://img.shields.io/badge/PWA-Suportado-5A0FC8?logo=pwa" alt="PWA">
  <img src="https://img.shields.io/badge/NotebookLM-Podcasts-4285F4?logo=google" alt="NotebookLM">
  <img src="https://img.shields.io/badge/Status-Produção-0D4D44" alt="Status">
</p>

<p align="center">
  <strong>Portal educacional interativo do ecossistema OLLO — aprenda Eletrônica Digital, Circuitos Elétricos e Redes de Computadores com quizzes, podcasts e linha do tempo histórica.</strong>
</p>

<p align="center">
  🌐 <a href="https://edu.olloapp.com.br">edu.olloapp.com.br</a>
</p>

---

## 📋 Visão Geral

O **OlloApp Engineering Lab** é o braço educacional da plataforma OLLO, hospedado no subdomínio `edu.olloapp.com.br`. O portal oferece conteúdo técnico gratuito nas três disciplinas fundamentais da Engenharia de Computação, com foco em aprendizado interativo, sem cadastro e sem coleta de dados pessoais.

---

## ✨ Funcionalidades

### 🧠 Módulos de Conteúdo

Três módulos completos com conteúdo teórico, exemplos práticos e exercícios:

- **🔲 Eletrônica Digital** — Portas lógicas, sistemas de numeração, flip-flops, circuitos combinacionais e sequenciais
- **⚡ Circuitos Elétricos** — Lei de Ohm, Kirchhoff, CA/CC, potência, motores e automação
- **🌐 Redes de Computadores** — Modelo OSI, TCP/IP, IPv4/IPv6, segurança e roteamento

### 🎯 Quiz Interativo (90 questões)

Sistema de quiz completo com 30 questões por disciplina divididas em 3 níveis:

| Nível         | Quantidade  | Descrição              |
| ------------- | ----------- | ---------------------- |
| Básico        | 10 questões | Conceitos fundamentais |
| Intermediário | 10 questões | Aplicações práticas    |
| Avançado      | 10 questões | Cálculos e análise     |

Cada questão inclui:

- Contexto explicativo
- Badge de dificuldade e tópico
- Feedback visual imediato (correto/errado)
- Explicação detalhada da resposta
- Resultado final com percentual de acerto

### 🎙️ Podcasts (NotebookLM)

Podcasts gerados com Google NotebookLM sobre cada disciplina:

- Eletrônica Digital
- Circuitos Elétricos
- Redes de Computadores

### 📜 História da Tecnologia

Linha do tempo interativa com marcos históricos por disciplina:

**Eletrônica Digital:**

- 1947 — Invenção do Transistor (Bell Labs)
- 1958 — Circuito Integrado (Jack Kilby)
- 1971 — Primeiro Microprocessador (Intel 4004)

**Circuitos Elétricos:**

- 1800 — Primeira Bateria (Alessandro Volta)
- 1827 — Lei de Ohm (Georg Ohm)
- 1879 — Lâmpada Incandescente (Thomas Edison)

**Redes de Computadores:**

- 1969 — ARPANET: primeira mensagem da internet
- 1973 — TCP/IP (Vinton Cerf e Robert Kahn)
- 1989 — World Wide Web (Tim Berners-Lee)

**Mentes que Mudaram o Mundo:**

- Jack Kilby — Prêmio Nobel 2000, inventor do circuito integrado
- Nikola Tesla — Pai da corrente alternada
- Tim Berners-Lee — Criador da WWW

### 🛡️ Painel Admin

Área restrita com autenticação Firebase para visualização de estatísticas de acesso e métricas do portal.

---

## 🛠️ Stack Tecnológica

| Camada             | Tecnologia                | Descrição                      |
| ------------------ | ------------------------- | ------------------------------ |
| **Frontend**       | HTML5 + CSS + JavaScript  | Sem frameworks — leve e rápido |
| **Estilização**    | Tailwind CSS 3.4.1        | Dark mode nativo por classe    |
| **Hospedagem**     | Firebase Hosting          | CDN global, HTTPS obrigatório  |
| **Banco de dados** | Firestore                 | Rastreamento de visitas        |
| **Podcasts**       | Google NotebookLM         | IA generativa de áudio         |
| **PWA**            | Service Worker + Manifest | Instalável como app            |

---

## 🌙 Dark Mode

Dark mode nativo com:

- Alternância por botão em todas as páginas
- Persistência no `localStorage`
- Respeita preferência do sistema (`prefers-color-scheme`)

---

## 📱 PWA

O portal pode ser instalado como aplicativo:

- `manifest.json` com ícones e configurações
- Service Worker para cache
- Ícones para Android e iOS
- Suporte a `mobile-web-app-capable`

---

## 🔒 Segurança e Privacidade

- **Sem cadastro** — nenhum dado pessoal coletado
- **Firestore Rules** — coleção `edu_visitas` com validação de campos contra flood e injeção de dados
- Apenas 3 campos aceitos: `pagina`, `dispositivo`, `timestamp`
- Leitura dos logs restrita ao administrador

---

## 📂 Estrutura do Projeto

```
educacao-digital/
├── public/
│   ├── index.html        ← Página inicial
│   ├── eletronica.html   ← Módulo Eletrônica Digital
│   ├── circuitos.html    ← Módulo Circuitos Elétricos
│   ├── redes.html        ← Módulo Redes de Computadores
│   ├── quiz.html         ← Quiz interativo (90 questões)
│   ├── historia.html     ← Linha do tempo histórica
│   ├── podcasts.html     ← Podcasts NotebookLM
│   ├── admin.html        ← Painel administrativo
│   ├── manifest.json     ← PWA manifest
│   ├── sw.js             ← Service Worker
│   ├── icons/            ← Ícones PWA
│   └── js/               ← Scripts JavaScript
├── server/               ← API Node.js (estatísticas)
├── firebase.json         ← Configuração Firebase Hosting
└── .firebaserc           ← Projeto Firebase vinculado
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos

- Firebase CLI instalado (`npm install -g firebase-tools`)

### Rodar o emulador local

```bash
cd educacao-digital
firebase serve --only hosting
```

Acessa em: `http://localhost:5000`

### Deploy para produção

```bash
firebase deploy --only hosting:edu
```

---

## 🔗 Links

- **Portal:** [edu.olloapp.com.br](https://edu.olloapp.com.br)
- **Plataforma principal:** [olloapp.com.br](https://olloapp.com.br)
- **Repositório OLLO:** [github.com/Thiago-spba/App-OLLO](https://github.com/Thiago-spba/App-OLLO)

---

## 👨‍💻 Autor

**Thiago Santos** — Estudante de Engenharia de Computação

- GitHub: [@Thiago-spba](https://github.com/Thiago-spba)

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT.

---

<p align="center">
  Feito com ☕ em São Paulo, Brasil • OlloApp Engineering Lab 2026
</p>
