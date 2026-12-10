/**
 * Site Content — Copy centralizado para Hero, Metodologia, Contato
 * Fonte: BRAND.md + VOICE.md
 */

export interface SiteContent {
  hero: HeroContent;
  metodologia: MetodologiaContent;
  contato: ContatoContent;
}

export interface HeroContent {
  headlineLines: string[];
  subheadline: string;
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
      'Automação e IA para',
      'pequenos negócios',
      'que aprendem sozinhas',
    ],
    subheadline:
      'Automações no WhatsApp, agentes com memória que evoluem a cada interação, sistemas que você entende e mantém. Consultoria para corretoras, advogados e comércio local.',
    ctaPrimary: {
      label: 'Falar no WhatsApp',
      href: 'https://wa.me/5522981817697?text=Olá,%20vim%20pelo%20site.%20Quero%20conversar%20sobre%20automação.',
    },
    ctaSecondary: {
      label: 'Ver projetos',
      href: '/projetos',
    },
    stats: [
      { label: 'Projetos entregues', value: '9' },
      { label: 'Anos de IA/Automação', value: '3+' },
      { label: 'Código próprio', value: '100%' },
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

  contato: {
    whatsappNumber: '5522981817697',
    whatsappMessage:
      'Olá, me chamo {nome} ({email}). Empresa: {empresa}. Mensagem: {mensagem}',
    email: 'gabriel.prady1@gmail.com',
  },
};