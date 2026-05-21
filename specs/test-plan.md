# CaronaShare - Test Plan

## Estratégia Geral

| Nível | Framework | Cobertura | Foco |
|-------|-----------|-----------|------|
| Unitário | Jest | >80% | Lógica de negócio, utils, matching |
| Integração | Jest + Supertest | >70% | Endpoints, DB, auth flow |
| E2E | Playwright | Críticos | Fluxos completos do usuário |

---

## Testes Unitários (Backend)

### Módulo: Matching Service
- [ ] Calcula distância Haversine corretamente entre dois pontos
- [ ] Retorna 0 para pontos idênticos
- [ ] Calcula distância São Paulo → Rio (~360km) com margem de erro < 1%
- [ ] Encontra rides com desvio < maxDetourKm
- [ ] Não encontra rides com desvio > maxDetourKm
- [ ] Ordena resultados por score de compatibilidade
- [ ] Score 1.0 para embarque na origem exata
- [ ] Score diminui com aumento do desvio
- [ ] Calcula preço proporcional ao trecho percorrido
- [ ] Trata corretamente quando não há rides disponíveis

### Módulo: Price Calculator
- [ ] Calcula preço base (R$1.50/km) para 100km = R$150
- [ ] Aplica desconto para viagens longas (>300km)
- [ ] Calcula preço proporcional para trecho parcial
- [ ] Respeita mínimo de R$5.00
- [ ] Arredonda para 2 casas decimais

### Módulo: Reputation Service
- [ ] Calcula média simples para 1 review
- [ ] Calcula média ponderada (reviews recentes pesam mais)
- [ ] Atualiza score ao receber nova review
- [ ] Score mínimo = 1.0, máximo = 5.0
- [ ] Trata caso sem reviews (retorna 0)

### Módulo: Auth Service
- [ ] Gera hash de senha com bcrypt (12 rounds)
- [ ] Valida senha correta
- [ ] Rejeita senha incorreta
- [ ] Gera JWT válido com payload correto
- [ ] Verifica JWT expirado
- [ ] Verifica JWT com assinatura inválida

### Módulo: User Service
- [ ] Cria usuário com dados válidos
- [ ] Rejeita e-mail duplicado
- [ ] Rejeita CPF duplicado
- [ ] Valida formato de CPF
- [ ] Valida formato de e-mail

### Módulo: Ride Service
- [ ] Cria carona com dados válidos
- [ ] Rejeita criação sem CNH aprovada
- [ ] Gera instâncias recorrentes corretamente
- [ ] Cancela carona e notifica passageiros
- [ ] Decrementa vagas ao aceitar passageiro
- [ ] Incrementa vagas ao rejeitar/cancelar solicitação

---

## Testes de Integração (API)

### Auth Endpoints
- [ ] POST /auth/register → 201 com token
- [ ] POST /auth/register (email duplicado) → 409
- [ ] POST /auth/register (CPF inválido) → 400
- [ ] POST /auth/login → 200 com token
- [ ] POST /auth/login (senha errada) → 401
- [ ] POST /auth/refresh → 200 com novo token
- [ ] GET /users/me (sem token) → 401
- [ ] GET /users/me (token válido) → 200

### Vehicle Endpoints
- [ ] POST /vehicles → 201 veículo criado
- [ ] GET /vehicles → 200 lista do usuário
- [ ] PUT /vehicles/:id → 200 atualizado
- [ ] DELETE /vehicles/:id → 204 removido
- [ ] DELETE /vehicles/:id (de outro user) → 403

### Ride Endpoints
- [ ] POST /rides → 201 carona criada
- [ ] POST /rides (sem CNH aprovada) → 403
- [ ] GET /rides → 200 lista com filtros
- [ ] GET /rides/:id → 200 detalhes
- [ ] PATCH /rides/:id → 200 atualizada
- [ ] POST /rides/:id/cancel → 200 cancelada
- [ ] POST /rides/:id/start → 200 iniciada
- [ ] POST /rides/:id/complete → 200 concluída

### Request Endpoints
- [ ] POST /rides/:id/requests → 201 solicitação criada
- [ ] POST /rides/:id/requests (duplicada) → 409
- [ ] POST /rides/:id/requests/:rid/accept → 200 aceita
- [ ] POST /rides/:id/requests/:rid/reject → 200 rejeitada
- [ ] POST /rides/:id/requests/:rid/accept (sem vagas) → 400

### Matching Endpoint
- [ ] POST /matching/search → 200 com resultados
- [ ] POST /matching/search (sem caronas) → 200 array vazio
- [ ] POST /matching/search (coordenadas inválidas) → 400

### Review Endpoints
- [ ] POST /rides/:id/reviews → 201 review criada
- [ ] POST /rides/:id/reviews (duplicada) → 409
- [ ] POST /rides/:id/reviews (viagem não concluída) → 400
- [ ] GET /users/:id/reviews → 200 lista

### Notification Endpoints
- [ ] GET /notifications → 200 lista
- [ ] GET /notifications?unreadOnly=true → 200 só não-lidas
- [ ] POST /notifications/:id/read → 200 marcada
- [ ] POST /notifications/read-all → 200 todas marcadas

---

## Testes de Segurança

### Autenticação
- [ ] Rate limiting em /auth/login (max 5/min por IP)
- [ ] Token expirado retorna 401
- [ ] Token de outro usuário não acessa recursos alheios
- [ ] Refresh token de uso único (não reutilizável)

### Autorização
- [ ] Passageiro não pode criar rides
- [ ] Motorista não pode aceitar próprias requests
- [ ] Usuário não pode editar rides de outro
- [ ] Usuário não pode ver notificações de outro

### Validação
- [ ] SQL Injection em campos de texto → sanitizado
- [ ] XSS em campos de texto → sanitizado
- [ ] CPF com formato inválido → rejeitado
- [ ] Coordenadas fora do range → rejeitadas
- [ ] Preço negativo → rejeitado
- [ ] Vagas > capacidade do veículo → rejeitado

### Dados
- [ ] Senhas não retornam em responses da API
- [ ] CPF parcialmente mascarado em responses públicas
- [ ] Dados sensíveis não em logs

---

## Testes E2E (Playwright)

### Fluxo: Motorista oferece carona
1. Registrar como motorista
2. Cadastrar veículo
3. Enviar CNH (mock aprovação)
4. Criar carona
5. Verificar carona aparece na busca

### Fluxo: Passageiro solicita carona
1. Registrar como passageiro
2. Buscar caronas
3. Ver detalhes
4. Solicitar carona
5. Verificar notificação no motorista

### Fluxo: Match e viagem completa
1. Motorista cria carona
2. Passageiro solicita
3. Motorista aceita
4. Motorista inicia viagem
5. Passageiro faz check-in
6. Motorista conclui viagem
7. Passageiro avalia motorista
8. Motorista avalia passageiro
9. Verificar pagamento processado

### Fluxo: Carona recorrente
1. Motorista cria carona recorrente (seg/qua/sex)
2. Verificar 3 instâncias criadas
3. Cada instância é independente

### Fluxo: Cancelamento
1. Motorista cria carona
2. Passageiro solicita e é aceito
3. Motorista cancela
4. Verificar notificação ao passageiro
5. Verificar reembolso

---

## Comandos

```bash
# Backend - unitários
cd backend && npm run test

# Backend - integração
cd backend && npm run test:e2e

# Backend - cobertura
cd backend && npm run test:cov

# Frontend - unitários
cd frontend && npm run test

# E2E
npx playwright test
```
