# Planet Explorer 🌌 Uma aplicação para explorar planetas, estrelas e galáxias. Desenvolvida com **Node.js + MongoDB** (backend) e **Vue.js** (frontend).

---

## 📋 Pré-requisitos

* Node.js (versão 20 ou superior)
* Docker e Docker Compose (para desenvolvimento local)
* npm ou yarn

---

## 🗄️ Arquitetura do Sistema

### Stack Tecnológica

| Componente | Tecnologia |
|------------|------------|
| **Backend API** | Node.js + Express + MongoDB Driver |
| **Banco de Dados** | MongoDB (com Docker para dev, Atlas para produção) |
| **Frontend** | Vue.js + Vuetify |
| **Containerização** | Docker + Docker Compose |
| **Deploy** | Render.com (backend) + MongoDB Atlas (banco de dados) |

### Estrutura do Banco de Dados

```
astronomia_db/
├── universes/          # Universos contêm galáxias
├── galaxies/           # Galáxias contêm estrelas
├── stars/              # Estrelas contêm planetas
├── planets/            # Planetas com dados específicos
├── constellations/     # Constelações de estrelas
└── asteroids/          # Dados de asteroides
```

---

## 🚀 Como Executar o Projeto Localmente

### 1. Clonar o Repositório

```bash
git clone https://github.com/fe-sak/planet-app-nosql
cd planet-app-nosql
```

### 2. Configuração do Backend (MongoDB + Node.js)

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas configurações
```

### 3. Iniciar com Docker Compose (Recomendado)

```bash
# Iniciar todos os serviços (MongoDB + API + MongoDB Express)
npm run up

# Semear o banco de dados com dados iniciais
npm run seed

# Ver logs da aplicação
npm run logs
```

### 4. Alternativa: Executar sem Docker

```bash
# Pré-requisito: MongoDB rodando localmente
mongod --dbpath ./data/db

# Em outro terminal, iniciar o backend
cd backend
npm run dev
```

### 5. Configurar e Executar o Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Acessos Locais

| Serviço | URL | Credenciais |
|---------|-----|-------------|
| **Backend API** | http://localhost:3000 | - |
| **MongoDB Express** | http://localhost:8081 | admin / admin123 |
| **Frontend** | http://localhost:5173 | - |
| **MongoDB** | mongodb://localhost:27017 | - |

---

## 📊 Dados Iniciais (Seed)

O projeto inclui dados de exemplo:

- **5 Universos** (incluindo Universo Observável)
- **3 Galáxias** (Via Láctea, Andrômeda, Triângulo)
- **4 Estrelas** (Sol, Sirius, Betelgeuse, Rigel)
- **4 Planetas** (Terra, Marte, Júpiter, Saturno)
- **4 Constelações** (Órion, Ursa Maior, etc.)
- **4 Asteroides** (Ceres, Vesta, Pallas, Eros)

---

Desenvolvido para fins educacionais 🎓✨