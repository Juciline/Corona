# CaronaShare

Sistema web completo de caronas compartilhadas, estilo BlaBlaCar. Conecta motoristas e passageiros para viagens com caronas pontuais e recorrentes, cálculo automático de custos, camadas de segurança e sistema de reputação.

## Stack Técnica

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 + Tailwind CSS + Leaflet |
| Backend | NestJS (TypeScript) |
| Banco | PostgreSQL + Prisma ORM |
| Cache | Redis |
| Real-time | Socket.io |
| Pagamentos | Stripe Connect (sandbox) |
| Containerização | Docker + docker-compose |

## Estrutura do Projeto

```
Carona/
├── specs/                    # Especificações (OpenAPI, user stories, schema)
├── design/                   # Design system e wireframes HTML
├── backend/                  # API NestJS
│   ├── src/modules/          # Módulos: auth, users, rides, matching, payments, reviews, notifications, events
│   ├── prisma/               # Schema e migrações
│   └── Dockerfile
├── frontend/                 # App Next.js
│   ├── src/app/              # Páginas (App Router)
│   ├── src/components/       # Componentes React
│   └── Dockerfile
├── docker-compose.yml        # Desenvolvimento
├── docker-compose.prod.yml   # Produção
└── .env.example              # Variáveis de ambiente
```

## Início Rápido

### Pré-requisitos
- Docker e docker-compose
- Node.js 20+ (para desenvolvimento local)

### Com Docker (recomendado)

```bash
# Clonar e configurar
cp .env.example .env

# Subir todos os serviços
docker-compose up --build

# Acessar
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001/api
# Swagger docs: http://localhost:3001/api/docs
# MailHog UI: http://localhost:8025
```

### Desenvolvimento Local

```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev

# Frontend (em outro terminal)
cd frontend
npm install
npm run dev
```

## Skills Utilizadas

O projeto utiliza o sistema de skills modulares do OpenClaude:

| Skill | Versão | Uso |
|-------|--------|-----|
| `find-skills` | 1.0.0 | Descoberta de bibliotecas e APIs |
| `frontend-design` | 1.2.0 | Design system, wireframes, identidade visual |
| `spec-driven-development` | 2.0.1 | User stories, OpenAPI, schema DB, plano de testes |

O arquivo `skills-lock.json` rastreia as versões travadas de cada skill e suas dependências.

## Módulos do Backend

- **Auth**: Registro, login, JWT
- **Users**: Perfil, verificação de documentos
- **Vehicles**: CRUD de veículos
- **Rides**: Caronas pontuais e recorrentes, solicitações
- **Matching**: Algoritmo de matching por trecho (Haversine + direção)
- **Payments**: Stripe Connect (sandbox), retenção/liberação
- **Reviews**: Avaliação bidirecional, score de reputação
- **Notifications**: Notificações por tipo
- **Events**: WebSocket para tracking em tempo real

## API Endpoints Principais

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrar usuário |
| POST | `/api/auth/login` | Login |
| GET | `/api/rides` | Listar caronas |
| POST | `/api/rides` | Criar carona |
| POST | `/api/matching/search` | Buscar por matching |
| POST | `/api/rides/:id/requests` | Solicitar carona |
| POST | `/api/rides/:id/requests/:rid/accept` | Aceitar solicitação |
| POST | `/api/rides/:id/start` | Iniciar viagem |
| POST | `/api/rides/:id/complete` | Concluir viagem |

Documentação completa em `/api/docs` (Swagger UI).

## Commits

Este projeto segue [Conventional Commits](https://www.conventionalcommits.org/):

```
chore: init project structure and agent skills lock
docs(specs): add initial user stories and domain model
feat(ui): implement design system and responsive wireframes
feat(api): scaffold NestJS backend with all modules
feat(ui): implement Next.js frontend with pages and components
chore(docker): add multi-stage Dockerfiles and docker-compose
```

## Licença

Projeto educacional.
