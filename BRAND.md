# Brand Context

> This file is auto-loaded by all blog sub-skills. Last updated: 2026-12-10.

## Audience

- **Primary**: Donos de pequenos negócios não-técnicos (escritórios de advocacia, corretoras de seguros/credito, comércio local) que precisam de automação e IA para resolver problemas operacionais reais
- **Secondary**: Gestores de fundos e asset managers (para casos FinAgent/bancaemdia)
- **Expertise**: Beginner a Intermediate em tecnologia; experts em seus domínios de negócio
- **Active problems**:
  - Atendimento manual no WhatsApp que não escala (copia-e-cola, perda de contexto)
  - Falta de memória do cliente: corretor conhece 50, esquece 950 da carteira
  - Processos operacionais repetitivos (comissionamento, sinistros, renovações) consumindo 3-5h/dia
  - Captação de crédito/leads sem qualificação (digitar planilha, buscar ofertas manualmente)
  - Necessidade de credibilidade técnica sem "fábrica de bots genéricos"
- **Common misconceptions**:
  - "IA é só chatbot que alucina" → Memória em grafo + RLS + human-in-the-loop resolve
  - "Automação substitui pessoas" → Automação libera pessoas para estratégico
  - "Precisa de grande time/tech para ter IA" → Consultoria entrega sistema próprio, mantido por você
  - "Janela de contexto grande resolve tudo" → Estrutura (grafo temporal) > volume de tokens

## Positioning

- **Official entity name**: Gabriel Pradyumna Alencar Costa — Consultoria em IA e Automação
- **Homepage**: https://github.com/pradyumna-001 (portfolio em desenvolvimento)
- **Logo**: GP monogram (azul/ciano gradient)
- **sameAs profiles**:
  - https://github.com/pradyumna-001
  - https://linkedin.com/in/gabriel-pradyumna-alencar-costa-8887a6201/
  - mailto:gabriel.prady1@gmail.com
- **Wikidata Q-ID**: none
- **Mission**: Entregar automações e agentes de IA que aprendem com cada interação, resolvem problemas reais de pequenos negócios e dão ao cliente código que ele entende, possui e mantém.
- **Distinctive POV**: Janela de contexto não é memória. Memória real é grafo temporal (Knowledge + Experience separados), com evolução offline ("sonho") e human-in-the-loop. O fosso defensável não é o modelo — é a estrutura proprietária de memória que entende o domínio do cliente.
- **What we are NOT**:
  - Fábrica de prompts / wrappers de API
  - Agência que entrega "chatbot bonito" sem memória
  - Venda de "IA mágica" sem explicar arquitetura
  - Consultoria que esconde código do cliente
- **Competitors**:
  - Agências digitais genéricas: Entregam site + chatbot SaaS; nós entregamos sistema próprio com memória de grafo e código aberto ao cliente
  - SaaS de automação (Zapier, Make, n8n): Ferramentas; nós construímos a arquitetura que roda nelas e evolui
  - Consultorias enterprise (Accenture, Deloitte): Caras, lentas, código fechado; nós somos ágeis, especializados em graph memory/LangGraph, código seu

## Editorial Rules

### Always do
- Falar de **problema e resultado**, nunca de tecnologia (o cliente não compra LangGraph, compra "3h→30s no atendimento")
- Citar **métricas reais** dos cases (500 usuários dia 1, 3h→30s, 162 testes, 24 ADRs)
- Separar **Knowledge (regras imutáveis)** de **Experience (preferências que evoluem)** — explicar sem jargão
- Mostrar **código/arquitetura real** (ADRs, testes, CI) como prova de engenharia séria
- Usar **anti-hype honesto**: "chatbots amnésicos", "wrapper frágil", "janela de contexto não resolve causalidade"
- Escrever em **português do Brasil (pt-BR)**, direto, simples, contração natural
- Terminar com **CTA claro para WhatsApp** — o site é prova de credibilidade, não canal de venda

### Never do
- Usar jargão técnico no copy voltado ao cliente (LangGraph, RLS, pgvector, AGE, MAGMA, RAG, HNSW, HITL)
- Inventar clientes, depoimentos, números ou resultados — só cases reais, dados fictícios marcados como demonstração
- Fazer promessa de "IA resolve tudo" — ser honesto sobre limitações (ex: brokerAI em planejamento, MAGMA futuro)
- Escrever "We at [company]" ou corporativês — primeira pessoa direta ("eu construí", "eu entrego")
- Publicar código que você não entende ou não consegue defender
- Fazer listicle filler ou clickbait — cada palavra deve servir ao problema/resultado

### Taboo phrases
- "Solução completa de IA"
- "Revolucionário / Game-changer / Disruptivo"
- "IA que pensa como humano"
- "Automação inteligente" (vago — especificar: memória, antecipação, evolução)
- "Plataforma robusta e escalável" (genérico — mostrar: 500 users dia 1, RLS multi-tenant)
- "Transformação digital" (buzzword — falar: "automatizamos comissionamento de 3h para 30s")

### Required disclosures
- Cases marcados como "Planejamento avançado" ou "Em uso interno" não estão em produção no cliente
- Dados de clientes reais nunca entram no repositório — demos usam dados fictícios
- Código aberto no GitHub (MIT/Proprietário conforme repo) — transparência total

## Topic Scope

- **In scope**:
  - Automação WhatsApp para pequenos negócios (casos reais: corretora, consignado, brokerAI)
  - Agentes com memória de grafo que evoluem (FinAgent, MAGMA, wager, GraphMind)
  - Engenharia séria: ADRs, testes, CI/CD, observabilidade, multi-tenancy RLS
  - Metodologia: Design thinking, MVP 3 semanas, validação cliente real, fail-visible
  - Posicionamento anti-hype: por que janela de contexto ≠ memória, por que grafo temporal importa

- **Partial scope**:
  - Infraestrutura (AWS, Docker, PostgreSQL, Redis) — só quando ilustra arquitetura do case
  - ML clássico (RL, XGBoost, fraud detection) — só como background do autor (comparacao_qlearn_sarsa, Hyperlocal)

- **Out of scope**:
  - Tutoriais de como usar LangChain/LangGraph (documentação oficial faz melhor)
  - Reviews de modelos LLM (GPT-4 vs Claude vs Gemini — commoditizado)
  - Cripto, trading, apostas (bancaemdia é case de engenharia FinOps, não produto)
  - Conteúdo puramente acadêmico sem aplicação prática

- **Recurring formats**:
  - "Case Real: [Problema] → [Solução] → [Métrica]" (estrutura fixa nos 9 cases)
  - "Como penso: [Pilar]" (4 pilares: Age, Lembra, Antecipa, Aprende)
  - "Arquitetura por trás: [Decisão técnica]" (opcional, colapsível nos cases)