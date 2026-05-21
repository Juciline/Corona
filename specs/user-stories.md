# CaronaShare - User Stories

## Visão Geral

Sistema web de caronas que conecta motoristas e passageiros para viagens compartilhadas,
incluindo caronas pontuais e recorrentes, cálculo de custos, segurança e reputação.

---

## Epic 1: Autenticação e Perfil

### US-1.1: Cadastro de Usuário
**Como** visitante, **quero** me cadastrar no sistema **para** oferecer ou buscar caronas.

**Critérios de Aceite:**
- Formulário com: nome, e-mail, telefone, CPF, senha
- Validação de e-mail único
- Hash de senha com bcrypt
- E-mail de confirmação enviado

### US-1.2: Login
**Como** usuário cadastrado, **quero** fazer login **para** acessar o sistema.

**Critérios de Aceite:**
- Login por e-mail + senha
- Token JWT retornado
- Sessão persistente com refresh token
- Login social (Google) opcional

### US-1.3: Perfil do Usuário
**Como** usuário, **quero** visualizar e editar meu perfil **para** manter meus dados atualizados.

**Critérios de Aceite:**
- Foto de perfil
- Dados pessoais editáveis
- Documentos (CNH para motoristas)
- Estatísticas (viagens, avaliações)

### US-1.4: Verificação de Documentos
**Como** motorista, **quero** enviar minha CNH para verificação **para** poder oferecer caronas.

**Critérios de Aceite:**
- Upload de foto da CNH
- Status: pendente, aprovada, rejeitada
- Notificação do resultado

---

## Epic 2: Veículos

### US-2.1: Cadastro de Veículo
**Como** motorista, **quero** cadastrar meu veículo **para** associá-lo às minhas caronas.

**Critérios de Aceite:**
- Dados: marca, modelo, ano, cor, placa, capacidade
- Foto do veículo
- Documento (CRLV) opcional

### US-2.2: Gerenciar Veículos
**Como** motorista, **quero** listar, editar e remover meus veículos.

**Critérios de Aceite:**
- Lista de veículos do motorista
- Edição de dados
- Remoção (soft delete se vinculado a viagens)

---

## Epic 3: Oferecer Carona (Motorista)

### US-3.1: Criar Carona Pontual
**Como** motorista, **quero** criar uma carona **para** compartilhar minha viagem.

**Critérios de Aceite:**
- Origem e destino (seleção no mapa)
- Data e hora de partida
- Veículo selecionado
- Número de vagas
- Preço por passageiro (sugestão automática baseada em distância)
- Paradas intermediárias opcionais
- Observações

### US-3.2: Criar Carona Recorrente
**Como** motorista, **quero** criar caronas recorrentes **para** não precisar recriar toda semana.

**Critérios de Aceite:**
- Mesmos campos da carona pontual
- Dias da semana selecionáveis
- Data de início e fim da recorrência
- Gera múltiplas instâncias automaticamente

### US-3.3: Gerenciar Caronas
**Como** motorista, **quero** listar, editar e cancelar minhas caronas.

**Critérios de Aceite:**
- Lista com filtros (ativas, concluídas, canceladas)
- Edição de caronas sem passageiros confirmados
- Cancelamento com notificação aos passageiros
- Motivo do cancelamento obrigatório

---

## Epic 4: Buscar Carona (Passageiro)

### US-4.1: Buscar Caronas
**Como** passageiro, **quero** buscar caronas disponíveis **para** encontrar uma viagem.

**Critérios de Aceite:**
- Busca por origem e destino
- Filtro por data
- Resultados ordenados por: data, preço, proximidade
- Exibição no mapa e em lista
- Distância de desvio exibida

### US-4.2: Ver Detalhes da Carona
**Como** passageiro, **quero** ver detalhes de uma carona **para** decidir se solicito.

**Critérios de Aceite:**
- Rota no mapa
- Perfil do motorista e avaliação
- Veículo
- Preço e vagas disponíveis
- Paradas intermediárias

### US-4.3: Solicitar Carona
**Como** passageiro, **quero** solicitar uma carona **para** reservar uma vaga.

**Critérios de Aceite:**
- Selecionar ponto de embarque/desembarque
- Mensagem opcional ao motorista
- Status: pendente → aceita/rejeitada
- Notificação ao motorista

---

## Epic 5: Match de Trecho

### US-5.1: Match por Proximidade
**Como** sistema, **devo** calcular a distância entre pontos de embarque/desembarque
e a rota do motorista **para** viabilizar o match.

**Critérios de Aceite:**
- Cálculo de distância Haversine
- Desvio máximo configurável (ex: 5km)
- Score de compatibilidade

### US-5.2: Embarque em Trecho Parcial
**Como** passageiro, **quero** embarcar em um trecho parcial da rota **para** usar caronas
mesmo que minha origem/destino não coincida exatamente.

**Critérios de Aceite:**
- Passageiro pode embarcar em ponto intermediário
- Passageiro pode desembarcar antes do destino final
- Preço proporcional ao trecho

---

## Epic 6: Viagem em Andamento

### US-6.1: Check-in do Motorista
**Como** motorista, **quero** fazer check-in **para** indicar que a viagem começou.

**Critérios de Aceite:**
- Botão de check-in disponível 15min antes da partida
- Notificação aos passageiros confirmados
- Status da carona alterado para "em andamento"

### US-6.2: Check-in do Passageiro
**Como** passageiro, **quero** confirmar meu embarque **para** registrar que estou no veículo.

**Critérios de Aceite:**
- QR code ou botão de confirmação
- Registro de horário e local

### US-6.3: Tracking em Tempo Real
**Como** passageiro, **quero** ver a localização do motorista em tempo real.

**Critérios de Aceite:**
- Mapa com posição atual do motorista
- WebSocket para atualização contínua
- ETA estimado

### US-6.4: Check-out e Conclusão
**Como** sistema, **devo** registrar a conclusão da viagem **para** liberar pagamentos e avaliações.

**Critérios de Aceite:**
- Motorista marca viagem como concluída
- Passageiro confirma chegada
- Disputa disponível se houver divergência

---

## Epic 7: Pagamentos

### US-7.1: Definir Preço
**Como** motorista, **quero** que o sistema sugira um preço **para** cobrar justamente.

**Critérios de Aceite:**
- Cálculo baseado em distância (R$/km)
- Ajuste manual pelo motorista (±20%)
- Preço exibido ao passageiro antes da solicitação

### US-7.2: Pagamento do Passageiro
**Como** passageiro, **quero** pagar a carona pelo app **para** não precisar usar dinheiro.

**Critérios de Aceite:**
- Integração com Stripe Connect (sandbox)
- Pagamento retido até conclusão da viagem
- Comprovante gerado

### US-7.3: Recebimento do Motorista
**Como** motorista, **quero** receber o pagamento após a viagem **para** ter segurança financeira.

**Critérios de Aceite:**
- Liberação após conclusão confirmada
- Taxa da plataforma (10%) deduzida
- Transferência para conta conectada

---

## Epic 8: Avaliações e Reputação

### US-8.1: Avaliação Bidirecional
**Como** participante da viagem, **quero** avaliar o outro **para** contribuir com a reputação.

**Critérios de Aceite:**
- Nota de 1 a 5 estrelas
- Comentário opcional
- Avaliação mútua (só visível após ambas serem feitas ou após 48h)
- Prazo de 7 dias para avaliar

### US-8.2: Score de Reputação
**Como** sistema, **devo** calcular um score de reputação **para** auxiliar decisões.

**Critérios de Aceite:**
- Média ponderada das avaliações
- Peso maior para avaliações recentes
- Exibição no perfil e nos cards de carona

---

## Epic 9: Notificações

### US-9.1: Notificações Push
**Como** usuário, **quero** receber notificações **para** me manter atualizado.

**Critérios de Aceite:**
- Novas solicitações de carona
- Aceite/rejeição de solicitação
- Lembrete de viagem (1h antes)
- Cancelamento
- Nova avaliação recebida

### US-9.2: E-mail Transacional
**Como** sistema, **devo** enviar e-mails para eventos críticos.

**Critérios de Aceite:**
- Confirmação de cadastro
- Recuperação de senha
- Resumo de viagem concluída

---

## Epic 10: Segurança

### US-10.1: Denúncia
**Como** usuário, **quero** denunciar comportamento inadequado **para** manter a plataforma segura.

**Critérios de Aceite:**
- Formulário de denúncia acessível
- Categorias: comportamento, veículo, segurança, outro
- Análise pela equipe (futuro)

### US-10.2: SOS / Botão de Emergência
**Como** usuário em viagem, **quero** um botão de SOS **para** emergências.

**Critérios de Aceite:**
- Botão visível durante viagem
- Compartilha localização com contatos de emergência
- Registra evento no sistema

### US-10.3: Limite de Cancelamentos
**Como** sistema, **devo** limitar cancelamentos **para** prevenir abusos.

**Critérios de Aceite:**
- Máximo 3 cancelamentos por semana
- Penalidade no score de reputação
- Bloqueio temporário se exceder
