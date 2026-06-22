# 🚀 Projeto Fullstack - Frontend + Backend + Docker

---

## 👨‍🎓 Informações do Aluno

Nome: Thiago Marinho da Silva  
Matrícula: 202322140  

---

## 📌 Descrição do Projeto

Este projeto consiste em uma aplicação fullstack completa desenvolvida com:

- Frontend em React (Vite + Tailwind CSS)
- Backend em Node.js com Express
- Banco de dados MySQL
- Containerização com Docker e Docker Compose

O objetivo principal é demonstrar a integração entre frontend e backend, com autenticação JWT, controle de rotas protegidas e operações CRUD completas.

---

## 🎯 Objetivo

Criar uma aplicação web moderna que permita:

- Autenticação de usuários
- Controle de acesso com JWT
- CRUD de usuários
- CRUD de itens
- Comunicação entre frontend e backend via API REST
- Execução completa via Docker

---

## 🧰 Tecnologias Utilizadas

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- JWT (JSON Web Token)
- MySQL

### Infraestrutura
- Docker
- Docker Compose
- Nginx (para produção do frontend)

---

## ⚙️ Funcionalidades

- Sistema de login com autenticação JWT
- Proteção de rotas no frontend
- CRUD completo de usuários
- CRUD completo de itens
- Integração total frontend + backend
- Tratamento de erros da API
- Interface responsiva (mobile e desktop)

---

## 🐳 Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Thiagomdasilva/Projeto_backend_frontend.git
cd Projeto

Subir os containers

docker-compose up --build

Parar os containers

docker-compose down

🌐 Acesso da aplicação

💻 Frontend: http://localhost:3002
🔌 Backend: http://localhost:3000
🗄️ MySQL: localhost:3306
📁 Estrutura do Projeto

Projeto/
├── backend/
│   ├── src/
│   ├── package.json
│   ├── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── Dockerfile
│   ├── vite.config.js
│
├── docker-compose.yml
└── README.md

🔐 Integração entre Frontend e Backend
O frontend consome a API do backend via Axios
Autenticação feita com JWT
Rotas protegidas no frontend
Comunicação entre containers via Docker network
Variáveis de ambiente configuráveis

🐳 Docker

O projeto é totalmente containerizado:

Frontend → React + Nginx
Backend → Node.js + Express
Banco → MySQL

Executado com:

docker-compose up --build