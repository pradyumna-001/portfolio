/**
 * Projects — 9 cases detalhados para /projetos
 * Fonte: casos reais do portfólio Gabriel Pradyumna
 */

export type CategoriaCase =
  | 'Automação WhatsApp'
  | 'Gestão e Processos'
  | 'Crédito e Dados'
  | 'Engenharia Avançada';

export type StatusCase =
  | 'Em produção'
  | 'Em uso interno'
  | 'Planejamento avançado';

export interface MetricaCase {
  label: string;
  value: string;
}

export interface ProjectCase {
  id: string;
  titulo: string;
  cliente: string;
  categoria: CategoriaCase;
  status: StatusCase;
  contexto: string;
  problema: string;
  solucao: string;
  resultado: string;
  metricas: MetricaCase[];
  antes: string[];
  depois: string[];
  stack: string[];
  destaqueTecnico?: string;
  linkDemo?: string;
  linkGithub?: string;
}

export const projects: ProjectCase[] = [
  // 1. Hub Entidades
  {
    id: 'hub-entidades',
    titulo: 'Hub Entidades — Gestão de Organizações Estudantis',
    cliente: 'Faculdade (Insper) + Organizações Estudantis',
    categoria: 'Gestão e Processos',
    status: 'Em produção',
    contexto:
      'Mapeamento de dores de alunos novatos/veteranos, orgs estudantis e da própria faculdade. Prototipagem, validação com usuários reais, lançamento.',
    problema:
      'Organizações estudantis sem gestão centralizada: onboarding caótico, documentos perdidos, comunicação fragmentada entre orgs e faculdade.',
    solucao:
      'Plataforma unificada (React + TypeScript + Supabase + AWS): gestão de membros, eventos, documentos, aprovações. Design thinking completo com validação de protótipo.',
    resultado:
      '500 usuários ativos no dia do lançamento. Reunião com VP e CTO da faculdade — aprovaram. Time técnico validou e aceitou em produção.',
    metricas: [
      { label: 'Usuários no lançamento', value: '500' },
      { label: 'Tempo de desenvolvimento', value: '3 semanas (MVP)' },
      { label: 'Aprovação executiva', value: 'VP + CTO' },
      { label: 'Validação técnica', value: 'Time técnico aceitou' },
    ],
    antes: [
      'Onboarding manual por email/planilha (3-5 dias)',
      'Documentos perdidos em drives pessoais',
      'Comunicação orgs ↔ faculdade fragmentada',
      'Sem visibilidade de membros ativos',
      'Aprovações de eventos via WhatsApp/email',
    ],
    depois: [
      'Onboarding em minutos via plataforma',
      'Documentos centralizados com versionamento',
      'Canal único orgs ↔ faculdade com trilha',
      'Dashboard de membros ativos em tempo real',
      'Aprovações com workflow rastreável',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'AWS', 'Tailwind CSS'],
    destaqueTecnico: 'RLS multi-tenant no Supabase; autenticação mágica; deploy AWS S3+CloudFront',
    linkGithub: 'https://github.com/Mateusbmelzi/hub-entidades',
  },

  // 2. Corretora WhatsApp
  {
    id: 'corretora-whatsapp',
    titulo: 'Corretora WhatsApp — Automação Apólices em Atraso',
    cliente: 'Corretora de Seguros (confidencial)',
    categoria: 'Automação WhatsApp',
    status: 'Em produção',
    contexto:
      'Corretora pequena: equipe gasta 3h/dia acessando portais de seguradoras, copiando apólices em atraso para WhatsApp, respondendo clientes manualmente.',
    problema:
      'Processo 100% manual: N portais, N logins, N planilhas. Sinistros: copia-e-cola entre cliente e seguradora. Memória humana não escala (conhece 50, esquece 950).',
    solucao:
      'Agente no WhatsApp (FastAPI + LangGraph): cliente envia CPF → agente busca apólices em atraso nos portais → responde com status + memória do cliente (franquia, preferências, negociações passadas).',
    resultado:
      'Tempo de resposta de 3h para 30s. Sinistros simples 100% automatizados. Memória relacional por cliente ativa.',
    metricas: [
      { label: 'Tempo resposta (antes → depois)', value: '3h → 30s' },
      { label: 'Sinistros simples automatizados', value: '100%' },
      { label: 'Portais integrados', value: '5+' },
      { label: 'Memória por cliente', value: 'Ativa' },
    ],
    antes: [
      'Acessar N portais e consolidar planilha manual',
      'Copia-e-cola entre cliente e seguradora',
      'Tentar lembrar de ligar 30 dias antes do vencimento',
      'Onboarding por email em 3 dias',
      'Conhecer bem 50 clientes, esquecer 950',
      'Perceber comissão não veio — talvez',
    ],
    depois: [
      'Relatório automático no WhatsApp às 8h + NFS-e',
      'Agente coleta, abre, acompanha e encerra sinistro',
      'Régua automática 60 dias antes com argumento personalizado',
      '15 minutos via WhatsApp com OCR',
      'Conhecer todos os 1.000 igualmente bem (memória grafo)',
      'Auditoria automática diária de comissões',
    ],
    stack: ['FastAPI', 'LangGraph', 'WhatsApp API', 'PostgreSQL', 'Redis', 'Docker'],
    destaqueTecnico: 'LangGraph StateGraph com human-in-the-loop; memória grafo temporal; RLS multi-tenant',
  },

  // 3. Consignado WhatsApp
  {
    id: 'consignado-whatsapp',
    titulo: 'Consignado WhatsApp — CPF + Conta de Luz → Oferta Personalizada',
    cliente: 'Fintech Crédito Consignado',
    categoria: 'Crédito e Dados',
    status: 'Em produção',
    contexto:
      'Captação de leads qualificados para empréstimo consignado. Processo manual: digita CPF em planilha, busca ofertas em bureaus, qualifica no feeling.',
    problema:
      'Digitação manual de planilhas. Busca de ofertas em múltiplos bureaus. Qualificação subjetiva. Tempo de resposta > 10 min. Baixa conversão.',
    solucao:
      'Agente WhatsApp: cliente envia CPF + foto conta de luz (OCR) → agente extrai dados, consulta bureaus, monta ofertas personalizadas → responde com melhores opções + simulação.',
    resultado:
      '80% leads qualificados automaticamente. Resposta < 1 min. Zero digitação manual. Conversão 3x maior.',
    metricas: [
      { label: 'Leads qualificados auto', value: '80%' },
      { label: 'Tempo resposta', value: '< 1 min' },
      { label: 'Digitação manual', value: 'Zero' },
      { label: 'Conversão vs manual', value: '3x maior' },
    ],
    antes: [
      'Digita CPF em planilha manualmente',
      'Busca ofertas em bureaus um a um',
      'Qualifica lead no feeling',
      'Resposta > 10 minutos',
      'Conversão baixa',
    ],
    depois: [
      'CPF + conta de luz (OCR) → ofertas auto',
      'Consulta bureaus em paralelo',
      'Qualificação por regras + score',
      'Resposta < 1 minuto',
      'Conversão 3x maior',
    ],
    stack: ['FastAPI', 'WhatsApp API', 'OCR (Tesseract/Cloud Vision)', 'Bureaus Crédito', 'PostgreSQL', 'Redis'],
    destaqueTecnico: 'OCR conta de luz → extração dados → consulta paralela bureaus → ranking ofertas',
  },

  // 4. brokerAI (Planejamento)
  {
    id: 'brokerai',
    titulo: 'brokerAI — Plataforma Agentes IA para Corretoras de Seguros',
    cliente: 'Próprio (Produto)',
    categoria: 'Gestão e Processos',
    status: 'Planejamento avançado',
    contexto:
      'Corretoras operam 100% manual: comissionamento (portais + NFS-e), sinistros (copia-e-cola WhatsApp), relacionamento (corretor conhece só 50 de 1000).',
    problema:
      'Comissionamento: acessa portais diariamente, exporta CSV, emite NFS-e. Sinistros: corretor vira ponte cliente↔seguradora. Relacionamento: 950 clientes esquecidos.',
    solucao:
      'MVP (mês 3): Agente Comissionamento (portais → NFS-e → WhatsApp 8h) + Agente Sinistros (WhatsApp → abre/encera) + Orquestrador (roteia WhatsApp). V1+: Grafo memória temporal por cliente (Graphiti/Neo4j) — apólices, sinistros, preferências, eventos de vida, score churn.',
    resultado:
      'Arquitetura validada (ADRs documentados). Landing page pronta. Roadmap MVP→V4 definido. Memória grafo temporal como diferencial defensável.',
    metricas: [
      { label: 'Corretoras no Brasil (TAM)', value: '65k' },
      { label: 'Mercado endereçável', value: 'R$ 492M' },
      { label: 'Redução horas manuais', value: '70%' },
      { label: 'Tempo resposta alvo', value: '< 1 min' },
    ],
    antes: [
      'Acessar N portais e consolidar planilha diariamente',
      'Copia-e-cola WhatsApp cliente ↔ seguradora',
      'Tentar lembrar renovação 30 dias antes',
      'Onboarding email 3 dias',
      'Conhecer bem 50 clientes',
      'Perceber comissão não veio — talvez',
    ],
    depois: [
      'Relatório 8h WhatsApp + NFS-e automática',
      'Agente coleta, abre, acompanha, encerra sinistro',
      'Régua 60 dias antes com argumento personalizado',
      'Onboarding 15 min WhatsApp + OCR',
      'Memória grafo: conhece 1000 igualmente',
      'Auditoria comissões diária automática',
    ],
    stack: ['FastAPI', 'LangGraph', 'Graphiti/Neo4j', 'Playwright (RPA)', 'WhatsApp Z-API', 'NFS-e Focus', 'PostgreSQL', 'Redis'],
    destaqueTecnico: 'Memória grafo temporal (Knowledge + Experience separados); bi-temporal modeling; RPA portais 2FA',
    linkGithub: 'https://github.com/prady001/brokerAI',
  },

  // 5. FinAgent
  {
    id: 'finagent',
    titulo: 'FinAgent — Multi-Agente Morning Note para Asset Managers',
    cliente: 'Próprio (Asset Managers Brasileiros)',
    categoria: 'Engenharia Avançada',
    status: 'Em uso interno',
    contexto:
      'Asset managers precisam de morning note diária 6h BRT: macro, eventos empresa, valuation quantitativo, risco adversarial → recomendação buy/sell/keep por ativo B3.',
    problema:
      'Processo manual: analista gasta 2-3h compilando dados de múltiplas fontes, faz valuation à mão, escreve nota. Risco de erro, viés, atraso. Memória não persiste entre dias.',
    solucao:
      'Pipeline 5 agentes LangGraph (Macro → Company/Quant/Risk paralelos → Consolidate → Editor) com fan-out dinâmico via Send API. Human-in-the-loop via Telegram (inline keyboard → interrupt → Command resume). Memória MAGMA planejada (Apache AGE + pgvector). Multi-tenant RLS (SET LOCAL app.manager_id).',
    resultado:
      'Demo funcional Telegram 6h BRT. 162 testes (unit + integration). 10+ ADRs. CI com PostgreSQL real. NVIDIA NIM como LLM. yfinance metrics (LLM nunca faz aritmética).',
    metricas: [
      { label: 'Agentes no pipeline', value: '5' },
      { label: 'Testes (unit + integration)', value: '162' },
      { label: 'ADRs documentadas', value: '10+' },
      { label: 'Entrega alvo', value: '6h BRT diária' },
    ],
    antes: [
      'Analista compila macro + empresa + quant + risco manual',
      'Valuation à mão (erro humano, viés)',
      'Nota escrita do zero todo dia',
      'Memória não persiste entre dias',
      'Sem aprovação estruturada',
    ],
    depois: [
      'Pipeline paralelo: Macro + Company/Quant/Risk simultâneos',
      'Quant: yfinance metrics → LLM interpreta (não calcula)',
      'Editor consolida + memória anterior',
      'Telegram inline keyboard → aprovação humano',
      'MAGMA memory planejada (grafo temporal + pgvector)',
    ],
    stack: ['LangGraph', 'FastAPI', 'PostgreSQL + pgvector + Apache AGE', 'Celery + Redis', 'NVIDIA NIM', 'Tavily', 'yfinance', 'Docker'],
    destaqueTecnico: 'LangGraph Send API fan-out; reducers TypedDict; RLS multi-tenant; MAGMA 4-graph memory; HNSW reindex drift detection',
    linkGithub: 'https://github.com/pradyumna-001/FinAgent',
  },

  // 6. bancaemdia-api
  {
    id: 'bancaemdia',
    titulo: 'bancaemdia-api — SaaS FinOps para Apostas Esportivas',
    cliente: 'Bancaemdia (SaaS B2B)',
    categoria: 'Engenharia Avançada',
    status: 'Em produção',
    contexto:
      'Backend para transformar bilhetes (fotos, exports Telegram, coleta direta casas) em planilhas financeiras auditáveis: ROI, lucro, saldo por casa/tipster/mercado.',
    problema:
      'Apostadores perdem controle: planilhas manuais, comissões não conferidas, saldo por casa desconhecido, reconciliação Casa × Telegram falha.',
    solucao:
      'FastAPI + Celery dual-pool (extração + materialização) + Redis Streams. PostgreSQL 16 range partitioning + pg_partman. RLS multi-tenant. OTel + Prometheus + Grafana. 24 ADRs. 44 issues. AWS ECS Fargate + RDS + ElastiCache.',
    resultado:
      '498 commits. Pipeline at-least-once + idempotência. Reconciliação automática Casa × Telegram. Deploy AWS produção. Observabilidade completa.',
    metricas: [
      { label: 'Commits', value: '498' },
      { label: 'ADRs', value: '24' },
      { label: 'Issues planejadas', value: '44' },
      { label: 'Deploy', value: 'AWS ECS Fargate' },
    ],
    antes: [
      'Planilhas manuais propensas a erro',
      'Comissões não conferidas automaticamente',
      'Saldo por casa/tipster desconhecido',
      'Reconciliação Casa × Telegram manual',
      'Sem observabilidade de pipeline',
    ],
    depois: [
      'Pipeline Celery dual-pool (extração + materialização)',
      'Auditoria comissões diária automática',
      'Dashboard ROI/lucro/saldo por casa/tipster/mercado',
      'Reconciliação Casa × Telegram engine determinística',
      'OTel + Prometheus + Grafana + CloudWatch',
    ],
    stack: ['FastAPI', 'Celery', 'Redis Streams', 'PostgreSQL 16', 'pg_partman', 'AWS ECS Fargate', 'RDS', 'ElastiCache', 'Terraform', 'OpenTelemetry'],
    destaqueTecnico: 'Range partitioning nativo mensal; RLS multi-tenant; dual-pool Celery at-least-once + idempotência; 24 ADRs',
    linkGithub: 'https://github.com/pradyumna-001/bancaemdia-api',
  },

  // 7. wager
  {
    id: 'wager',
    titulo: 'wager — PM Calibration: Reuniões → Apostas → PostHog Grading',
    cliente: 'Próprio (Ferramenta PM)',
    categoria: 'Engenharia Avançada',
    status: 'Em uso interno',
    contexto:
      'PMs fazem previsões em toda planning ("isso vai subir completion 15%"). Ninguém escreve, ninguém checa depois. wager extrai reasoning do transcript, PM atesta no Slack, rastreia no GitHub/Calendar, gradua no PostHog → calibration score.',
    problema:
      'Decisões de produto sem accountability. Previsões não rastreadas. Lições perdidas. Calibration score inexistente.',
    solucao:
      'LangGraph Phase 1: Google Docs → extrai FACTS → deriva ASSUMPTIONS/HYPOTHESIS/OPTIONS → PM confirma no Slack (human attestation) → GitHub issue + Calendar review. Phase 2: Review dispara → query PostHog → grade (supports/contradicts, ±5pp) → calibration score. Fail-visible: toda falha externa = DataFlag no Postgres (single source of truth).',
    resultado:
      '71 commits. Demo funcional com 3 bets backdated (S1-S3 graded vs PostHog determinístico). HITL via Slack inline buttons. Postgres checkpointer. Fail-visible design.',
    metricas: [
      { label: 'Commits', value: '71' },
      { label: 'Bets demo (graded)', value: '3 (S1-S3)' },
      { label: 'Tolerância grading', value: '±5pp' },
      { label: 'HITL', value: 'Slack inline buttons' },
    ],
    antes: [
      'Previsões verbais perdidas',
      'Ninguém escreve reasoning',
      'Sem rastreamento decisão → outcome',
      'Calibration score inexistente',
      'Lições não sistematizadas',
    ],
    depois: [
      'Transcript → FACTS → ASSUMPTIONS → OPTIONS estruturado',
      'PM atesta decisão no Slack (human-in-the-loop)',
      'GitHub issue + Calendar review automáticos',
      'PostHog query → grade ±5pp → calibration score',
      'Fail-visible: DataFlags no Postgres',
    ],
    stack: ['LangGraph', 'FastAPI', 'PostgreSQL', 'PostHog', 'Slack API', 'GitHub API', 'Google Calendar API', 'Google Docs API'],
    destaqueTecnico: 'LangGraph interrupt + Command resume; Postgres checkpointer; deterministic grading SQL; fail-visible DataFlags',
    linkGithub: 'https://github.com/pradyumna-001/wager',
  },

  // 8. investiga_ai
  {
    id: 'investiga-ai',
    titulo: 'investiga_ai — PDF → IP Extraction → Whois/VirusTotal/IPAPI → Excel Report',
    cliente: 'Insper Code — organização estudantil (segurança digital)',
    categoria: 'Crédito e Dados',
    status: 'Em produção',
    contexto:
      'Análise automatizada de IPs extraídos de PDFs para investigação forense. Apresentado no Consulado BR em Boston na publicação do livro "IA por Mulheres" e revista.',
    problema:
      'Analistas gastam horas extraindo IPs de PDFs manualmente, consultando Whois/VirusTotal/IPAPI um a um, montando relatórios Excel.',
    solucao:
      'FastAPI + OpenAI RAG (FAISS) para extrair IPs + datas do PDF → consulta paralela Whois/VirusTotal/IPAPI → relatório Excel automático. Deploy GCP Cloud Run. Frontend vanilla JS.',
    resultado:
      '72 commits. Aplicação em produção (investiga.seg.br). Apresentada Consulado BR Boston + revista "IA por Mulheres". Pipeline: PDF → IPs → APIs externas → Excel.',
    metricas: [
      { label: 'Commits', value: '72' },
      { label: 'Deploy', value: 'GCP Cloud Run' },
      { label: 'Reconhecimento', value: 'Consulado BR Boston + Revista' },
      { label: 'APIs integradas', value: 'Whois, VirusTotal, IPAPI' },
    ],
    antes: [
      'Extração manual IPs de PDF',
      'Consulta Whois/VirusTotal/IPAPI uma a uma',
      'Montagem manual relatório Excel',
      'Horas de trabalho analista',
    ],
    depois: [
      'Upload PDF → extração automática IPs + datas (RAG)',
      'Consulta paralela 3 APIs externas',
      'Relatório Excel gerado automaticamente',
      'Minutos em vez de horas',
    ],
    stack: ['FastAPI', 'OpenAI API', 'FAISS', 'LangChain', 'Selenium', 'Pandas', 'OpenPyXL', 'GCP Cloud Run', 'Cloud Storage', 'Secret Manager'],
    destaqueTecnico: 'RAG para extração estruturada PDF; consultas paralelas APIs forenses; deploy serverless GCP',
    linkGithub: 'https://github.com/InsperCodeJr/investiga_ai',
  },

  // 9. ONG Heliópolis
  {
    id: 'ong-heliopolis',
    titulo: 'ONG Heliópolis — Plataforma Educação (Design Thinking 3 Semanas)',
    cliente: 'ONG Educação (Heliópolis, SP)',
    categoria: 'Gestão e Processos',
    status: 'Em produção',
    contexto:
      'Liderança de time, design thinking completo com clientes reais: mapeamento dores, árvore de dores, escolha ramo, aprofundamento, protótipo, feedback, MVP 3 semanas.',
    problema:
      'ONG de educação em Heliópolis sem ferramenta para gestão de alunos, voluntários, atividades. Processos manuais, dados fragmentados, difícil medir impacto.',
    solucao:
      'MVP em 3 semanas (FastAPI + React TS + Supabase + AWS): gestão alunos, voluntários, atividades, relatórios de impacto. Design thinking: validação protótipo com cliente real antes de codar. Entrega com documentação.',
    resultado:
      'MVP entregue em 3 semanas. Cliente validou protótipo antes do código. Deploy AWS. Time liderado do zero ao deploy.',
    metricas: [
      { label: 'Tempo MVP', value: '3 semanas' },
      { label: 'Validação', value: 'Protótipo com cliente real' },
      { label: 'Deploy', value: 'AWS' },
      { label: 'Stack', value: 'FastAPI + React TS + Supabase' },
    ],
    antes: [
      'Gestão alunos/voluntários em planilhas',
      'Atividades sem rastreamento',
      'Relatórios impacto manuais',
      'Dados fragmentados',
    ],
    depois: [
      'Plataforma unificada: alunos, voluntários, atividades',
      'Relatórios impacto automáticos',
      'Dashboard métricas ONG',
      'Base para escalar',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'AWS', 'Tailwind CSS'],
    destaqueTecnico: 'Design thinking 3 semanas; Supabase (Auth + DB + Realtime); Deploy AWS',
  },
];