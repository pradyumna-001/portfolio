/**
 * Home Cases — 3 cases breves para a Home page
 * Cada card linka para /projetos#case-{projetoId}
 */

export interface HomeCase {
  id: string;
  titulo: string;
  tag: string;
  problema: string;
  solucao: string;
  resultado: string;
  projetoId: string;
}

export const homeCases: HomeCase[] = [
  {
    id: 'hub-entidades',
    titulo: 'Hub Entidades — 500 usuários no dia 1',
    tag: 'Gestão e Processos',
    problema: 'Organizações estudantis sem gestão centralizada, onboarding caótico',
    solucao: 'Plataforma unificada: membros, eventos, documentos, aprovação VP/CTO',
    resultado: '500 usuários ativos no lançamento, aprovado por VP/CTO e time técnico',
    projetoId: 'hub-entidades',
  },
  {
    id: 'corretora-whatsapp',
    titulo: 'Corretora WhatsApp — 3h → 30s',
    tag: 'Automação WhatsApp',
    problema: 'Corretor gasta 3h/dia em portais, copia-e-cola sinistros no WhatsApp',
    solucao: 'Agente no WhatsApp: CPF → busca apólices atrasadas + memória do cliente',
    resultado: 'Resposta de 3h para 30s, sinistros simples 100% automatizados',
    projetoId: 'corretora-whatsapp',
  },
  {
    id: 'consignado-whatsapp',
    titulo: 'Consignado WhatsApp — CPF + Conta de Luz → Oferta',
    tag: 'Crédito e Dados',
    problema: 'Captação manual de leads: digita planilha, busca ofertas, qualifica no feeling',
    solucao: 'Agente WhatsApp: CPF + conta de luz (OCR) → ofertas personalizadas via bureaus',
    resultado: '80% leads qualificados, <1min resposta, zero digitação manual',
    projetoId: 'consignado-whatsapp',
  },
];