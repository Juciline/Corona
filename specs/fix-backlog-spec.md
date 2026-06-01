# Spec: Fix Backlog — CaronaShare

## Objective

Resolver todos os problemas identificados na revisão do projeto, dividido em duas fases:

**Fase 1 — Backend:** Implementar funcionalidades faltantes, gerar migrations, adicionar testes.
**Fase 2 — Frontend:** Conectar páginas mockadas à API real.

---

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Backend | NestJS 10 + TypeScript 5 + Prisma 5 + PostgreSQL |
| Frontend | Next.js 14 + Tailwind CSS 3 + Zustand 4 |
| Testes | Jest 29 |
| Auth | Passport + JWT + bcrypt |
| Realtime | Socket.io 4 |

---

## Commands

```bash
# Backend
cd backend
npm run test          # Jest unitários
npm run test:e2e      # Jest integração
npm run lint          # ESLint
npm run build         # Compilar
npm run prisma:generate  # Gerar Prisma client
npm run prisma:migrate   # Criar migrations

# Frontend
cd frontend
npm run lint          # Next lint
npm run build         # Build produção

# Docker
docker-compose up --build   # Subir tudo
```

---

## Fase 1 — Backend: O que será implementado

### 1.1 Refresh Token (POST /auth/refresh)

**Problema:** OpenAPI e user stories documentam refresh token, mas só accessToken é gerado.

**Solução:**
- Novo modelo `RefreshToken` no Prisma: `{ id, userId, token (unique), expiresAt, createdAt }`
- `AuthService.login()` e `register()` retornam `{ accessToken, refreshToken, user }`
- AccessToken: 24h, RefreshToken: 7 dias (armazenado no DB)
- Novo endpoint `POST /auth/refresh` — valida refresh token no DB, gera novo par, remove o antigo

**Arquivos:**
- `backend/prisma/schema.prisma` — novo modelo
- `backend/src/modules/auth/auth.controller.ts` — novo endpoint
- `backend/src/modules/auth/auth.service.ts` — lógica refresh
- `backend/src/modules/auth/dto/index.ts` — `RefreshDto`

### 1.2 Forgot / Reset Password

**Problema:** Frontend tem página de forgot-password, mas backend não tem endpoint.

**Solução:**
- `POST /auth/forgot-password` — recebe email, gera token de reset (JWT 15min), salva hash no User
- `POST /auth/reset-password` — recebe token + nova senha, valida e atualiza
- Em dev, o token é retornado na response (já que não há email de verdade)

**Arquivos:**
- `backend/src/modules/auth/auth.controller.ts` — novos endpoints
- `backend/src/modules/auth/auth.service.ts` — lógica
- `backend/src/modules/auth/dto/index.ts` — `ForgotPasswordDto`, `ResetPasswordDto`

### 1.3 Document Upload (CNH) — POST /users/me/document

**Problema:** Endpoint documentado na OpenAPI mas não implementado.

**Solução:**
- `POST /users/me/document` — multipart/form-data, recebe imagem
- Salva em disco (`uploads/documents/`) ou armazena URL
- Atualiza `documentUrl` e `documentStatus = PENDING`
- Cria notificação `DOCUMENT_STATUS` quando admin aprovar/rejeitar (manual por enquanto)
- Usar `multer` para file upload (já incluso no NestJS via `@nestjs/platform-express`)

**Arquivos:**
- `backend/src/modules/users/users.controller.ts` — novo endpoint
- `backend/src/modules/users/users.service.ts` — lógica upload

### 1.4 Rate Limiting

**Problema:** Test-plan cita rate limiting mas não implementado.

**Solução:**
- Usar `@nestjs/throttler` — pacote oficial NestJS para rate limiting
- Configurar global: 10 req/s, auth endpoints: 5 req/min
- Adicionar ThrottlerModule no AppModule

**Arquivos:**
- `backend/package.json` — add `@nestjs/throttler`
- `backend/src/app.module.ts` — ThrottlerModule config
- `backend/src/modules/auth/auth.controller.ts` — `@Throttle()` decorator

### 1.5 Prisma Migrations

**Problema:** Nenhuma migration commitada.

**Solução:**
- Executar `npx prisma migrate dev --name init` para gerar migration inicial
- Executar segunda migration para modelo `RefreshToken`
- Commit ambas

### 1.6 Testes Unitários

**Problema:** Apenas 1 spec implementado (matching).

**Solução (baseado no test-plan):**
- `auth.service.spec.ts` — hash bcrypt, validação, JWT, register/login (mocks)
- `users.service.spec.ts` — findById, update
- `payments.service.spec.ts` — cálculo de fee, criação de payment intent
- `notifications.service.spec.ts` — CRUD básico

---

## Fase 2 — Frontend: O que será implementado

### 2.1 Dashboard — Conectar à API

**Problema:** Mock data — não reflete estado real.

**Solução:**
- Buscar dados reais via `api.rides.*`, `api.users.*`
- "Minhas Caronas" — `api.rides.list()` filtrado por driver (precisa de endpoint novo: `GET /rides/mine`)
- "Minhas Viagens" — `GET /users/me/trips` (novo endpoint no backend)
- "Solicitações" — `GET /rides/:id/requests` para cada carona ativa
- Botões Aceitar/Rejeitar chamam API real

**Endpoint novo no backend:**
- `GET /rides/mine` — @Auth, retorna rides do motorista logado
- `GET /users/me/trips` — @Auth, retorna ride requests ACCEPTED/COMPLETED do passageiro

### 2.2 Notifications — Conectar à API

**Problema:** Mock data.

**Solução:**
- Substituir `mockNotifications` por chamada `api.notifications.list(token)`
- Marcar como lido chama `api.notifications.markAsRead(token, id)`
- Marcar todas chama `api.notifications.markAllAsRead(token)`
- Usar `useNotificationStore` para unreadCount

### 2.3 Vehicles — Conectar à API + Fix Form

**Problema:** Mock data + form sem submit handler.

**Solução:**
- Carregar veículos via `api.vehicles.list(token)`
- Form "Salvar" chama `api.vehicles.create(token, data)`, com `useState` vinculado aos inputs (inputs atualmente sem `value`/`onChange`)
- Adicionar `useEffect` no mount para carregar dados

### 2.4 Ride Detail — Conectar à API

**Problema:** Mock data.

**Solução:**
- Substituir `mockRide` por `api.rides.getById(params.id)`
- "Solicitar Carona" chama `api.rides.request(token, id, data)` com pickup/dropoff
- Valores reais de preço e taxa vêm do backend

### 2.5 Profile — Conectar à API

**Problema:** Mock data.

**Solução:**
- Carregar perfil via `api.users.getById(params.id)`
- Carregar reviews via `api.reviews.getByUser(params.id)`

### 2.6 Review — Conectar à API

**Problema:** Mock data + submit local.

**Solução:**
- Submit chama `api.reviews.create(token, params.id, { targetId, rating, comment })`
- Carregar nome do alvo via API

### 2.7 Forgot Password — Conectar à API

**Problema:** Mock timeout.

**Solução:**
- Submit chama `POST /auth/forgot-password` (endpoint implementado na Fase 1)
- Tratar erro (email não encontrado) e sucesso

### 2.8 API Client — Adicionar métodos faltantes

**Problema:** `api.ts` não tem métodos para novos endpoints.

**Solução:**
- Adicionar `api.auth.forgotPassword(email)`, `api.auth.resetPassword(data)`
- Adicionar `api.rides.getMine(token)`
- Adicionar `api.users.getMyTrips(token)`
- Adicionar `api.users.uploadDocument(token, formData)`

---

## Project Structure (alterações)

```
backend/
├── prisma/
│   ├── schema.prisma          # + modelo RefreshToken
│   └── migrations/            # NOVO — migration init + refresh_token
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts  # + forgot-password, reset-password, refresh
│   │   │   ├── auth.service.ts     # + lógica refresh, forgot, reset
│   │   │   └── dto/index.ts        # + RefreshDto, ForgotPasswordDto, ResetPasswordDto
│   │   ├── users/
│   │   │   ├── users.controller.ts # + document upload, getMyTrips
│   │   │   ├── users.service.ts    # + upload logic
│   │   │   └── rides/
│   │   │       └── rides.controller.ts  # + GET /rides/mine
│   │   └── auth.service.spec.ts    # NOVO
│   │       users.service.spec.ts   # NOVO
│   │       payments.service.spec.ts # NOVO
│   │       notifications.service.spec.ts # NOVO
│   └── app.module.ts          # + ThrottlerModule
frontend/
├── src/
│   ├── app/
│   │   ├── dashboard/page.tsx     # Conectar API
│   │   ├── notifications/page.tsx # Conectar API
│   │   ├── vehicles/page.tsx      # Conectar API + fix form
│   │   ├── ride/[id]/page.tsx     # Conectar API
│   │   ├── ride/[id]/review/page.tsx # Conectar API
│   │   ├── profile/[id]/page.tsx  # Conectar API
│   │   └── forgot-password/page.tsx # Conectar API
│   └── lib/
│       └── api.ts              # + métodos novos
```

---

## Code Style

Segue o padrão existente no código. Exemplo de como serão os novos endpoints:

```typescript
// Controller (segue padrão NestJS)
@Post('refresh')
@ApiOperation({ summary: 'Renovar token' })
async refresh(@Body() dto: RefreshDto) {
  return this.authService.refresh(dto.refreshToken);
}

// Service (segue padrão existente)
async refresh(refreshToken: string) {
  const stored = await this.prisma.refreshToken.findUnique({
    where: { token: refreshToken },
  });
  if (!stored || stored.expiresAt < new Date()) {
    throw new UnauthorizedException('Refresh token inválido ou expirado');
  }
  // ...
}
```

Convenções:
- Nomes de arquivos: `kebab-case` para DTOs, `camelCase` para métodos
- Prefixo DTO com `Create`, `Update` etc.
- Validação via `class-validator` com decorators
- Swagger via `@ApiProperty`, `@ApiOperation`
- `@UseGuards(AuthGuard('jwt'))` para endpoints autenticados

---

## Testing Strategy

| Nível | Framework | Onde | O que testar |
|-------|-----------|------|-------------|
| Unitário | Jest | `src/modules/*/*.spec.ts` | Services com Prisma mockado |

Padrão de mock (seguindo `matching.service.spec.ts`):
```typescript
const module: TestingModule = await Test.createTestingModule({
  providers: [
    AuthService,
    { provide: PrismaService, useValue: { user: { findUnique: jest.fn(), create: jest.fn() } } },
    { provide: JwtService, useValue: { sign: jest.fn() } },
  ],
}).compile();
```

---

## Boundaries

**Always do:**
- Rodar `npm run test` antes de dar como done
- Rodar `npm run build` no backend e frontend
- Seguir o padrão de código existente (decorators, DTOs, etc)
- Atualizar a OpenAPI spec se adicionar novos endpoints
- Usar `@ApiTags` e `@ApiOperation` em todos os endpoints novos

**Ask first:**
- Adicionar novas dependências npm além das listadas
- Mudar estrutura do Prisma schema sem approval
- Alterar configuração de CORS ou security

**Never do:**
- Commitar secrets ou .env
- Remover testes existentes
- Quebrar compatibilidade da API client (`api.ts`)
- Usar `any` onde um tipo existe

---

## Success Criteria

- [ ] `POST /auth/refresh` retorna novo par de tokens
- [ ] `POST /auth/forgot-password` + `reset-password` funcionam
- [ ] `POST /users/me/document` aceita upload e atualiza status
- [ ] Rate limiting ativo em auth endpoints (5/min)
- [ ] `npx prisma migrate deploy` executa sem erros
- [ ] `npm run test` passa com os novos specs
- [ ] `npm run build` compila sem erros
- [ ] Dashboard, Notifications, Vehicles exibem dados reais da API
- [ ] Ride Detail, Profile, Review carregam dados da API
- [ ] Forgot Password chama endpoint real
- [ ] Vehicles form "Salvar" cria veículo via API

---

## Open Questions

1. Refresh token — devo invalidar todos os refresh tokens de um usuário ao trocar senha?
2. Document upload — usar armazenamento local (`uploads/`) ou serviço externo (S3)?

---

## Implementation Order (dependências)

```
1. Prisma: modelo RefreshToken + migration
2. Backend: Refresh Token
3. Backend: Forgot/Reset Password
4. Backend: Document Upload
5. Backend: Rate Limiting
6. Backend: GET /rides/mine + GET /users/me/trips
7. Backend: Testes unitários
8. Frontend: API client — novos métodos
9. Frontend: Dashboard → API real
10. Frontend: Notifications → API real
11. Frontend: Vehicles → API real + fix form
12. Frontend: Ride Detail → API real
13. Frontend: Profile → API real
14. Frontend: Review → API real
15. Frontend: Forgot Password → API real
```
