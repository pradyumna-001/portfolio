/**
 * Site Content — Copy centralizado para Hero, Metodologia, Contato
 * Fonte: BRAND.md + VOICE.md
 */

export interface SiteContent {
  hero: HeroContent;
  metodologia: MetodologiaContent;
  sobre: SobreContent;
  processo: ProcessoContent;
  contato: ContatoContent;
}

export interface SobreContent {
  nome: string;
  cargo: string;
  paragrafos: string[];
  credenciais: { valor: string; rotulo: string }[];
  experiencia: string[];
  principios: { titulo: string; descricao: string }[];
}

export interface ProcessoContent {
  etapas: EtapaProcesso[];
  diagnostico: {
    beneficios: string[];
    publico: string;
  };
}

export interface EtapaProcesso {
  id: string;
  titulo: string;
  resumo: string;
  descricao: string;
  entrega: string;
  tempo: string;
}

export interface HeroContent {
  headlineLines: string[];
  subheadline: string;
  dores?: string[];
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  stats?: HeroStat[];
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface MetodologiaContent {
  pilares: Pilar[];
}

export interface Pilar {
  id: string;
  titulo: string;
  descricao: string;
  icone: string;
}

export interface ContatoContent {
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
}

export const siteContent: SiteContent = {
  hero: {
    headlineLines: [
      'O cliente chama no',
      'WhatsApp e fica',
      'sem resposta?',
    ],
    subheadline:
      'Em Saquarema e na Região dos Lagos, atendimento demorado, tarefas manuais e informações espalhadas custam vendas e sobrecarregam a equipe. Em vez de contratar uma consultoria grande, com processos demorados e custosos, você conta com soluções sob medida, desenvolvidas para a realidade do seu negócio.',
    dores: [
      'WhatsApp sem resposta',
      'Agendamento manual',
      'Cobrança esquecida',
      'Equipe sobrecarregada',
    ],
    ctaPrimary: {
      label: 'Solicitar diagnóstico gratuito',
      href: 'https://wa.me/5522981817697?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20solicitar%20o%20diagn%C3%B3stico%20gratuito%20para%20a%20minha%20empresa.',
    },
    ctaSecondary: {
      label: 'Ver como funciona',
      href: '#processo',
    },
    stats: [
      { label: 'Projetos entregues', value: '9' },
      { label: 'Anos de IA/Automação', value: '3+' },
      { label: 'Atendimento presencial', value: 'Local' },
    ],
  },

  metodologia: {
    pilares: [
      {
        id: 'age',
        titulo: 'Age',
        descricao:
          'Executa tarefas completas de ponta a ponta. Acessa sistemas, emite documentos, envia mensagens — sem precisar ser instruído a cada passo.',
        icone: 'zap',
      },
      {
        id: 'lembra',
        titulo: 'Lembra',
        descricao:
          'Constrói memória relacional de cada cliente que cresce a cada interação. Histórico, preferências, contexto — nada se perde.',
        icone: 'brain',
      },
      {
        id: 'antecipa',
        titulo: 'Antecipa',
        descricao:
          'Detecta padrões e age antes que o problema apareça. Renovação vencendo, risco de churn, oportunidade — o sistema avisa antes.',
        icone: 'alert-triangle',
      },
      {
        id: 'aprende',
        titulo: 'Aprende',
        descricao:
          'Evolui com cada feedback, negociação, resultado. Sabe o que cada cliente valoriza e adapta a abordagem automaticamente.',
        icone: 'arrow-up-right',
      },
    ],
  },

  sobre: {
    nome: 'Gabriel Pradyumna',
    cargo: 'Engenheiro de software · IA e automação · Saquarema, RJ',
    paragrafos: [
      'Sou Gabriel Pradyumna, engenheiro de software especializado em inteligência artificial e automação, com atuação em Saquarema e na Região dos Lagos.',
      'Nos últimos anos, construí sistemas para corretoras, operações de crédito e o mercado financeiro — sempre com o mesmo objetivo: tirar tarefas repetitivas das costas da equipe e fazer o cliente ser atendido na hora, não horas depois.',
      'Atualmente, direciono essa experiência às empresas de Saquarema e da Região dos Lagos. O atendimento é direto, sem intermediários e sem soluções genéricas: o cliente acompanha o protótipo funcionando no problema real da empresa e recebe um sistema desenvolvido para a sua forma de trabalho.',
    ],
    credenciais: [
      { valor: '9', rotulo: 'Projetos entregues' },
      { valor: '3+', rotulo: 'Anos de IA e automação' },
      { valor: '100%', rotulo: 'Código próprio, seu' },
    ],
    experiencia: [
      'Mercado financeiro — fundos e investimentos',
      'Gestão de ativos',
      'Crédito e prevenção a fraudes',
      'Insper Code (organização estudantil)',
    ],
    principios: [
      {
        titulo: 'Direto comigo',
        descricao: 'Quem entende o problema, constrói e dá suporte é a mesma pessoa. Sem fila de chamado.',
      },
      {
        titulo: 'Código seu',
        descricao: 'Você não fica refém de mensalidade de plataforma. O sistema é da sua empresa.',
      },
      {
        titulo: 'Anti-hype honesto',
        descricao: 'Se automação não resolve o seu problema, eu falo no diagnóstico — antes de você gastar.',
      },
    ],
  },

  processo: {
    etapas: [
      {
        id: 'diagnostico',
        titulo: 'Diagnóstico gratuito',
        resumo: 'Entender antes de construir',
        descricao:
          'Antes de falar de tecnologia, eu entendo o seu negócio: como sua empresa atende, vende, agenda, cobra e organiza informações hoje — e onde o tempo da equipe está sendo desperdiçado.',
        entrega: 'Mapa dos principais gargalos e do que vale automatizar primeiro',
        tempo: 'Conversa de 30 minutos',
      },
      {
        id: 'prototipo',
        titulo: 'Protótipo',
        resumo: 'Ver funcionando no seu caso real',
        descricao:
          'Construo uma primeira versão focada no gargalo mais importante. Nada de sistema gigante de uma vez: você avalia a solução no seu problema concreto antes de investir no projeto completo.',
        entrega: 'Protótipo navegável para validar o caminho',
        tempo: 'Poucos dias, conforme a complexidade',
      },
      {
        id: 'teste',
        titulo: 'Teste no dia a dia',
        resumo: 'Sua equipe usa de verdade',
        descricao:
          'O protótipo vai para as mãos de quem realmente vai usar, no atendimento, na operação e nos horários de pico. É no uso real que aparecem os detalhes que nenhum planejamento prevê.',
        entrega: 'Validação prática sem interromper a rotina',
        tempo: 'Em geral, 1 a 2 semanas acompanhadas',
      },
      {
        id: 'ajustes',
        titulo: 'Ajustes com feedback',
        resumo: 'Refinar a partir do uso real',
        descricao:
          'Refinamos mensagens, fluxos, exceções, relatórios e integrações com as ferramentas que você já usa, a partir do que equipe e clientes viveram no teste.',
        entrega: 'Versão ajustada à sua operação, não a um modelo genérico',
        tempo: 'Definido com você, conforme os ajustes',
      },
      {
        id: 'producao',
        titulo: 'Produção e suporte local',
        resumo: 'Sistema no ar, acompanhamento próximo',
        descricao:
          'Com o sistema validado, ele entra em produção com treinamento da equipe. E como estou em Saquarema, suporte é conversa direta com quem construiu o sistema.',
        entrega: 'Sistema em produção, equipe treinada e suporte contínuo',
        tempo: 'Implantação acompanhada, no seu ritmo',
      },
    ],
    diagnostico: {
      beneficios: [
        'Conversa de 30 minutos sobre a operação da sua empresa',
        'Mapa dos três principais gargalos que encontramos',
        'Prioridade recomendada: o que automatizar primeiro e por quê',
        'Estimativa honesta de caminho, prazo e investimento',
        'Nenhuma obrigação de contratar',
      ],
      publico:
        'Empresas de Saquarema e região que atendem pelo WhatsApp, agendam serviços, fazem reservas, cobram clientes ou gastam horas em tarefas repetitivas.',
    },
  },

  contato: {
    whatsappNumber: '5522981817697',
    whatsappMessage:
      'Olá, me chamo {nome} ({email}). Empresa: {empresa}. Mensagem: {mensagem}',
    email: 'gabriel.prady1@gmail.com',
  },
};