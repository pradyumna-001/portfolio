import { useEffect, useMemo, useRef, useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'

interface Cena {
  modulo: number
  legenda: string
  ficha: [string, string][]
}

const MODULOS = [
  'Captura centralizada',
  'Agente de IA',
  'CRM e pipeline',
  'Follow-up automático',
  'Dashboard comercial',
]

const CANAIS = ['WhatsApp', 'Site', 'Portais', 'Instagram', 'Cadastro manual']

const CONVERSA: { de: 'agente' | 'cliente'; texto: string; cena: number }[] = [
  { de: 'agente', texto: 'Olá! Seja bem-vindo à imobiliária. Você está procurando um imóvel para comprar ou alugar?', cena: 2 },
  { de: 'cliente', texto: 'Quero comprar uma casa em Itaúna.', cena: 3 },
  { de: 'agente', texto: 'Perfeito! Qual faixa de preço você está considerando?', cena: 4 },
  { de: 'cliente', texto: 'Até R$ 700 mil.', cena: 4 },
  { de: 'agente', texto: 'Entendi! Você precisa de quantos quartos?', cena: 5 },
  { de: 'cliente', texto: 'Pelo menos três.', cena: 5 },
  { de: 'agente', texto: 'E em quanto tempo você pretende fechar a compra?', cena: 5 },
  { de: 'cliente', texto: 'Nos próximos dois meses.', cena: 5 },
  {
    de: 'agente',
    texto: 'Ótimo. Consultei a carteira atualizada e encontrei 2 casas em Itaúna dentro do seu perfil. O corretor Rafael já recebeu suas preferências e confirma os detalhes com você.',
    cena: 6,
  },
]

const FICHA_BASE: [string, string][] = [
  ['Nome', 'Marina S.'],
  ['Origem', 'WhatsApp'],
  ['Imóvel de interesse', 'Casa em Itaúna'],
  ['Entrada', 'Hoje, 09:12'],
]

const CENAS: Cena[] = [
  {
    modulo: 0,
    legenda: 'Marina chama no WhatsApp da imobiliária. O contato cai direto na base central — nada fica solto no celular de um corretor.',
    ficha: [...FICHA_BASE, ['Corretor responsável', 'Rafael'], ['Histórico', 'Primeiro contato registrado']],
  },
  {
    modulo: 0,
    legenda: 'Site, portais, Instagram e cadastro manual alimentam a mesma base. Hoje já são 24 leads centralizados, cada um com origem e responsável.',
    ficha: [...FICHA_BASE, ['Corretor responsável', 'Rafael'], ['Base hoje', '24 leads de 5 canais']],
  },
  {
    modulo: 1,
    legenda: 'O agente de IA inicia o atendimento na hora, mesmo com o corretor em outra visita.',
    ficha: [...FICHA_BASE, ['Compra ou aluguel', '—'], ['Orçamento', '—']],
  },
  {
    modulo: 1,
    legenda: 'Compra, região e tipo de imóvel identificados na primeira resposta.',
    ficha: [...FICHA_BASE, ['Compra ou aluguel', 'Compra'], ['Região', 'Itaúna'], ['Tipo', 'Casa']],
  },
  {
    modulo: 1,
    legenda: 'Orçamento registrado: até R$ 700 mil. Com a faixa registrada, o corretor apresenta apenas opções dentro do perfil.',
    ficha: [...FICHA_BASE, ['Compra ou aluguel', 'Compra'], ['Região', 'Itaúna'], ['Orçamento', 'Até R$ 700 mil']],
  },
  {
    modulo: 1,
    legenda: 'Quartos e prazo coletados. O agente classifica o lead e registra tudo no CRM.',
    ficha: [
      ...FICHA_BASE,
      ['Orçamento', 'Até R$ 700 mil'],
      ['Quartos', '3 ou mais'],
      ['Prazo', 'Até 2 meses'],
      ['Classificação', 'Lead quente'],
    ],
  },
  {
    modulo: 1,
    legenda: 'O agente consulta somente a carteira atualizada da imobiliária — não inventa imóveis, preços nem disponibilidade.',
    ficha: [
      ...FICHA_BASE,
      ['Orçamento', 'Até R$ 700 mil'],
      ['Quartos', '3 ou mais'],
      ['Classificação', 'Lead quente'],
      ['Encaminhado para', 'Rafael, com as preferências'],
    ],
  },
  {
    modulo: 2,
    legenda: 'Marina entra no pipeline visual e avança de “novo lead” para “qualificado” com o perfil identificado.',
    ficha: [...FICHA_BASE, ['Estágio no CRM', 'Qualificado'], ['Corretor responsável', 'Rafael']],
  },
  {
    modulo: 2,
    legenda: 'Visita agendada para sábado às 10h. O corretor vê o lead, o histórico da conversa e registra a visita no pipeline.',
    ficha: [...FICHA_BASE, ['Estágio no CRM', 'Visita agendada'], ['Visita', 'Sábado, 10h — 2 casas']],
  },
  {
    modulo: 3,
    legenda: 'O corretor apresentou as casas, mas Marina não respondeu há 3 dias. A conversa está pausada — e o sistema sinaliza para acompanhamento.',
    ficha: [...FICHA_BASE, ['Estágio no CRM', 'Visita realizada'], ['Alerta', 'Sem acompanhamento há 3 dias']],
  },
  {
    modulo: 3,
    legenda: 'O sistema sugere o contato ao corretor e envia uma mensagem autorizada, respeitando consentimento e regras de comunicação.',
    ficha: [...FICHA_BASE, ['Follow-up', 'Mensagem autorizada enviada'], ['Corretor responsável', 'Rafael']],
  },
  {
    modulo: 3,
    legenda: 'Marina respondeu: quer fazer uma proposta. A resposta é registrada, o histórico atualizado e a oportunidade volta a andar.',
    ficha: [...FICHA_BASE, ['Estágio no CRM', 'Negociação'], ['Histórico', 'Respondeu ao follow-up']],
  },
  {
    modulo: 4,
    legenda: 'No dashboard, o gerente acompanha leads, origem, tempo de resposta, conversões e desempenho por corretor.',
    ficha: [
      ['Leads recebidos', '24'],
      ['Tempo médio de 1ª resposta', '38 segundos'],
      ['Conversão em visitas', '8 de 24 (33%)'],
      ['Em negociação', '3 oportunidades'],
    ],
  },
  {
    modulo: 4,
    legenda: 'Resultado: nenhuma oportunidade sem acompanhamento. A operação comercial vira algo mensurável.',
    ficha: [
      ['Leads recebidos', '24'],
      ['Oportunidades sem acompanhamento', '0'],
      ['Conversão em visitas', '8 de 24 (33%)'],
      ['Em negociação', '3 oportunidades'],
    ],
  },
]

const COLUNAS_PIPELINE = [
  { titulo: 'Novo lead', total: 24, descricao: 'Contatos recebidos' },
  { titulo: 'Qualificado', total: 15, descricao: 'Perfil identificado' },
  { titulo: 'Visita agendada', total: 8, descricao: 'Interessados em visita' },
  { titulo: 'Negociação', total: 3, descricao: 'Oportunidades avançadas' },
]

const ORIGENS = [
  { rotulo: 'WhatsApp', valor: 9 },
  { rotulo: 'Portais', valor: 6 },
  { rotulo: 'Instagram', valor: 5 },
  { rotulo: 'Site', valor: 3 },
  { rotulo: 'Manual', valor: 1 },
]

export function CentralImobiliariaDemo() {
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const [cena, setCena] = useState(0)
  const [animando, setAnimando] = useState(false)
  const [timeoutId, setTimeoutId] = useState<number | null>(null)
  const [ampliado, setAmpliado] = useState(false)
  const palcoRef = useRef<HTMLDivElement>(null)

  const whatsappHref = useMemo(() => {
    const texto =
      'Oi Gabriel, vi a demonstração da Central Inteligente para imobiliárias no seu site e quero o diagnóstico gratuito sobre a gestão de leads da minha imobiliária.'
    return `https://wa.me/${siteContent.contato.whatsappNumber}?text=${encodeURIComponent(texto)}`
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [timeoutId])

  useEffect(() => {
    palcoRef.current?.scrollTo({ top: 0 })
  }, [cena])

  useEffect(() => {
    if (!ampliado) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAmpliado(false)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', aoTeclar)
    }
  }, [ampliado])

  const cenaAtual = CENAS[cena] ?? CENAS[0]
  const moduloAtual = cenaAtual?.modulo ?? 0
  const concluido = cena >= CENAS.length - 1

  const parar = () => {
    if (timeoutId) window.clearTimeout(timeoutId)
    setAnimando(false)
  }

  const avancar = (atual: number) => {
    if (atual >= CENAS.length - 1) {
      setAnimando(false)
      return
    }
    setTimeoutId(
      window.setTimeout(() => {
        setCena(atual + 1)
        avancar(atual + 1)
      }, 2600),
    )
  }

  const iniciar = (de = 0) => {
    parar()
    setCena(de)
    setAnimando(true)
    avancar(de)
  }

  const irParaModulo = (modulo: number) => {
    const primeira = CENAS.findIndex((item) => item.modulo === modulo)
    if (primeira >= 0) iniciar(primeira)
  }

  const colunaMarina = cena >= 11 ? 3 : cena >= 8 ? 2 : cena >= 7 ? 1 : 0

  return (
    <div
      ref={panelRef}
      className={`reveal ${isPanelVisible ? 'visible' : ''} ${ampliado ? 'fixed inset-0 z-[90] overflow-y-auto p-3 sm:p-6' : ''}`}
      style={ampliado ? { background: '#030712' } : undefined}
    >
      <div className={ampliado ? 'mx-auto max-w-6xl' : undefined}>
      {ampliado && (
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
            Demonstração em tela cheia
          </p>
          <button
            type="button"
            onClick={() => setAmpliado(false)}
            className="rounded-full border px-4 py-2 text-[13px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{ borderColor: 'rgba(148,163,184,.35)', color: '#e2e8f0', background: 'rgba(15,23,42,.8)' }}
          >
            Fechar
          </button>
        </div>
      )}
      <div
        className="mb-6 rounded-3xl border px-5 py-5 md:px-7"
        style={{ borderColor: 'rgba(96,165,250,.20)', background: 'rgba(15,23,42,.72)' }}
        aria-label="Os cinco módulos da Central"
      >
        <div className="relative">
          <div
            className="absolute left-0 right-0 top-[9px] h-[3px] rounded-full"
            style={{ background: 'rgba(148,163,184,.18)' }}
          />
          <div
            className="moto-flow-line absolute left-0 top-[9px] h-[3px] rounded-full"
            style={{ width: `${(moduloAtual / (MODULOS.length - 1)) * 100}%` }}
          />
          <ol className="relative grid grid-cols-5 list-none p-0 m-0">
            {MODULOS.map((modulo, index) => (
              <li key={modulo} className="grid justify-items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={() => irParaModulo(index)}
                  aria-label={`Ir para o módulo ${index + 1}: ${modulo}`}
                  className={`h-[21px] w-[21px] rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${index === moduloAtual ? 'moto-step-active' : ''}`}
                  style={{
                    borderColor: index <= moduloAtual ? '#22d3ee' : 'rgba(148,163,184,.35)',
                    background:
                      index <= moduloAtual
                        ? 'linear-gradient(135deg,#3b82f6,#06b6d4)'
                        : '#0f172a',
                    boxShadow: index === moduloAtual ? '0 0 18px rgba(34,211,238,.55)' : 'none',
                  }}
                />
                <span
                  className="max-w-full truncate text-[9px] sm:text-[10px] md:text-xs font-bold leading-tight"
                  style={{ color: index <= moduloAtual ? '#a5f3fc' : 'var(--text-muted)' }}
                >
                  {index + 1}. {modulo}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] items-start">
        <div
          className={`rounded-3xl border overflow-hidden ${animando ? 'moto-demo-live' : ''}`}
          style={{
            borderColor: 'rgba(96,165,250,.22)',
            background: 'rgba(17,24,39,.94)',
            boxShadow: '0 30px 80px rgba(0,0,0,.35)',
          }}
        >
          <div
            className="flex items-center gap-3 px-5 py-4 border-b"
            style={{ borderColor: 'rgba(148,163,184,.14)', background: 'rgba(6,182,212,.07)' }}
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-black text-cyan-200"
              style={{ background: 'rgba(6,182,212,.18)' }}
            >
              {moduloAtual + 1}
            </span>
            <div>
              <p className="font-bold text-text-primary leading-tight">
                Módulo {moduloAtual + 1} — {MODULOS[moduloAtual]}
              </p>
              <p className="text-xs text-text-muted leading-tight">
                A jornada da Marina, do primeiro contato à negociação
              </p>
            </div>
            <span
              className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
              style={{ background: 'rgba(34,197,94,.12)', color: '#86efac' }}
            >
              {concluido ? 'Jornada completa' : 'Ao vivo'}
            </span>
          </div>

          <div ref={palcoRef} className="h-[460px] sm:h-[430px] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5" aria-live="polite">
            {moduloAtual === 0 && (
              <div className="grid gap-3">
                <div className="flex flex-wrap gap-2">
                  {CANAIS.map((canal, index) => (
                    <span
                      key={canal}
                      className={`rounded-full border px-3 py-1.5 text-xs font-bold ${cena === 0 && index === 0 ? 'moto-step-active' : ''}`}
                      style={{
                        borderColor:
                          cena === 0 && index === 0
                            ? 'rgba(34,211,238,.65)'
                            : cena >= 1
                              ? 'rgba(34,197,94,.35)'
                              : 'rgba(148,163,184,.2)',
                        background:
                          cena === 0 && index === 0
                            ? 'rgba(6,182,212,.14)'
                            : cena >= 1
                              ? 'rgba(34,197,94,.07)'
                              : 'rgba(15,23,42,.55)',
                        color: '#e0f2fe',
                      }}
                    >
                      {canal}
                    </span>
                  ))}
                </div>
                <article
                  className="moto-summary-pop rounded-2xl border px-4 py-4"
                  style={{ borderColor: 'rgba(34,211,238,.3)', background: 'rgba(3,7,18,.5)' }}
                >
                  <p className="font-extrabold text-text-primary">
                    Marina S. <span className="text-sm font-semibold text-text-muted">(22) 9••••-0142</span>
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                    {[
                      ['Origem', 'WhatsApp'],
                      ['Imóvel', 'Casa em Itaúna'],
                      ['Entrada', 'Hoje, 09:12'],
                      ['Corretor', 'Rafael'],
                    ].map(([rotulo, valor]) => (
                      <div key={rotulo}>
                        <dt className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">{rotulo}</dt>
                        <dd className="font-semibold text-text-primary">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
                {cena >= 1 && (
                  <p className="moto-message-in rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(34,197,94,.10)', color: '#bbf7d0' }}>
                    24 leads hoje, todos na mesma base — com origem, responsável e histórico.
                  </p>
                )}
              </div>
            )}

            {moduloAtual === 1 && (
              <div className="grid content-start gap-3">
                {CONVERSA.filter((mensagem) => mensagem.cena <= cena).map((mensagem, index) => (
                  <div
                    key={`${index}-${mensagem.texto.slice(0, 20)}`}
                    className={`moto-message-in max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                      mensagem.de === 'cliente' ? 'justify-self-end' : 'justify-self-start'
                    }`}
                    style={
                      mensagem.de === 'cliente'
                        ? { background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }
                        : { background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }
                    }
                  >
                    {mensagem.texto}
                  </div>
                ))}
                {cena >= 6 && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      ['Casa em Itaúna — 3 quartos', 'R$ 650 mil · carteira atualizada'],
                      ['Casa em Itaúna — 4 quartos', 'R$ 690 mil · carteira atualizada'],
                    ].map(([titulo, detalhe]) => (
                      <article
                        key={titulo}
                        className="moto-summary-pop rounded-2xl border px-4 py-3"
                        style={{ borderColor: 'rgba(34,211,238,.3)', background: 'rgba(6,182,212,.08)' }}
                      >
                        <p className="text-sm font-extrabold text-text-primary">{titulo}</p>
                        <p className="mt-1 text-xs text-text-secondary">{detalhe}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {moduloAtual === 2 && (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {COLUNAS_PIPELINE.map((coluna, index) => (
                  <div
                    key={coluna.titulo}
                    className="rounded-2xl border p-3"
                    style={{
                      borderColor: index === colunaMarina ? 'rgba(34,211,238,.5)' : 'rgba(148,163,184,.16)',
                      background: index === colunaMarina ? 'rgba(6,182,212,.08)' : 'rgba(15,23,42,.55)',
                    }}
                  >
                    <p className="text-xs font-black text-text-primary">{coluna.titulo}</p>
                    <p className="mt-1 text-2xl font-black" style={{ color: '#a5f3fc' }}>{coluna.total}</p>
                    <p className="text-[11px] text-text-muted">{coluna.descricao}</p>
                    {index === colunaMarina && (
                      <article
                        className="moto-summary-pop mt-3 rounded-xl border px-3 py-2.5"
                        style={{ borderColor: 'rgba(34,211,238,.4)', background: 'rgba(3,7,18,.6)' }}
                      >
                        <p className="text-xs font-extrabold text-text-primary">Marina S.</p>
                        <p className="text-[11px] text-text-secondary">Casa em Itaúna · até R$ 700 mil</p>
                        <p className="text-[11px] text-text-muted">Corretor: Rafael</p>
                      </article>
                    )}
                  </div>
                ))}
                <p className="text-xs text-text-muted sm:col-span-2 xl:col-span-4">
                  Valores ilustrativos de um painel, não dados de uma imobiliária real. O corretor
                  consulta conversas anteriores, atualiza o estágio e registra visitas e propostas.
                </p>
              </div>
            )}

            {moduloAtual === 3 && (
              <ol className="grid gap-3 list-none p-0 m-0">
                {[
                  ['Marina demonstrou interesse em uma casa', cena >= 9],
                  ['Rafael apresentou os imóveis na visita', cena >= 9],
                  ['Marina não respondeu por 3 dias', cena >= 9],
                  ['O sistema sinalizou a conversa pausada', cena >= 9],
                  ['Contato sugerido e mensagem autorizada enviada', cena >= 10],
                  ['Marina respondeu; histórico atualizado', cena >= 11],
                ].map(([texto, feito], index) => (
                  <li
                    key={texto as string}
                    className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${feito ? 'moto-message-in' : ''}`}
                    style={{
                      borderColor:
                        index === 3 && cena === 9
                          ? 'rgba(251,191,36,.55)'
                          : feito
                            ? 'rgba(34,197,94,.3)'
                            : 'rgba(148,163,184,.16)',
                      background:
                        index === 3 && cena === 9
                          ? 'rgba(251,191,36,.08)'
                          : feito
                            ? 'rgba(34,197,94,.06)'
                            : 'rgba(15,23,42,.5)',
                      color: feito ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-black"
                      style={{
                        background: feito ? 'linear-gradient(135deg,#3b82f6,#06b6d4)' : 'rgba(148,163,184,.15)',
                        color: '#fff',
                      }}
                    >
                      {index + 1}
                    </span>
                    <span>{texto as string}</span>
                  </li>
                ))}
                {cena >= 11 && (
                  <p className="moto-message-in rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(34,197,94,.10)', color: '#bbf7d0' }}>
                    “Rafael, gostei da segunda casa. Podemos conversar sobre uma proposta?”
                  </p>
                )}
              </ol>
            )}

            {moduloAtual === 4 && (
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {[
                    ['Leads recebidos', '24'],
                    ['1ª resposta média', '38s'],
                    ['Conversão em visitas', '33%'],
                    ['Sem acompanhamento', cena >= 13 ? '0' : '2'],
                  ].map(([rotulo, valor]) => (
                    <div
                      key={rotulo}
                      className="moto-summary-pop rounded-2xl border px-4 py-4"
                      style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.6)' }}
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">{rotulo}</p>
                      <p className="mt-1 text-2xl font-black" style={{ color: '#a5f3fc' }}>{valor}</p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border p-4" style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.6)' }}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">Origem dos contatos</p>
                    <div className="mt-3 grid gap-2">
                      {ORIGENS.map((origem) => (
                        <div key={origem.rotulo} className="grid grid-cols-[72px_1fr_20px] items-center gap-2 text-xs">
                          <span className="text-text-secondary">{origem.rotulo}</span>
                          <span className="h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
                            <span className="moto-temp-fill block h-full rounded-full" style={{ width: `${(origem.valor / 9) * 100}%` }} />
                          </span>
                          <span className="font-bold text-text-primary">{origem.valor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border p-4" style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.6)' }}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">Desempenho por corretor</p>
                    <div className="mt-3 grid gap-2">
                      {[
                        ['Rafael', 13, '5 visitas · 2 negociações'],
                        ['Juliana', 11, '3 visitas · 1 negociação'],
                      ].map(([nome, valor, detalhe]) => (
                        <div key={nome as string} className="text-xs">
                          <div className="flex justify-between gap-2">
                            <span className="font-bold text-text-primary">{nome as string}</span>
                            <span className="text-text-muted">{detalhe as string}</span>
                          </div>
                          <span className="mt-1 block h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
                            <span className="moto-temp-fill block h-full rounded-full" style={{ width: `${((valor as number) / 13) * 100}%` }} />
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[11px] text-text-muted">Conversão em vendas acompanhada por corretor e por origem.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="sticky bottom-0 flex flex-wrap gap-2 px-5 pb-5 pt-3"
            style={{ background: 'rgba(17,24,39,.92)', backdropFilter: 'blur(6px)' }}
          >
            <button
              type="button"
              onClick={animando ? parar : () => iniciar(concluido ? 0 : cena)}
              className="rounded-full px-4 py-2.5 text-[13px] font-black text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', boxShadow: '0 10px 28px rgba(6,182,212,.25)' }}
            >
              {animando ? 'Pausar animação' : concluido ? 'Ver a jornada de novo' : cena === 0 ? 'Ver a jornada completa' : 'Continuar animação'}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border px-4 py-2.5 text-[13px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{ borderColor: 'rgba(34,211,238,.45)', background: 'rgba(6,182,212,.10)', color: '#a5f3fc' }}
            >
              Pedir diagnóstico gratuito
            </a>
            <button
              type="button"
              onClick={() => setAmpliado((valor) => !valor)}
              className="rounded-full border px-4 py-2.5 text-[13px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{ borderColor: 'rgba(148,163,184,.35)', color: '#e2e8f0', background: 'rgba(15,23,42,.6)' }}
            >
              {ampliado ? 'Sair da tela cheia' : 'Ampliar'}
            </button>
          </div>
        </div>

        <aside
          className="rounded-3xl border p-6 md:p-8"
          style={{
            borderColor: 'rgba(34,211,238,.25)',
            background:
              'radial-gradient(circle at 85% 0%, rgba(6,182,212,.16), transparent 42%), rgba(15,23,42,.92)',
          }}
          aria-label="O que o sistema registra em cada etapa"
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
            O que o sistema registra
          </p>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-text-primary">
            {moduloAtual === 4 ? 'A operação, mensurável' : 'Uma oportunidade organizada'}
          </h3>
          <p className="mt-3 min-h-[72px] text-sm leading-6 text-text-secondary">{cenaAtual?.legenda}</p>

          <div className="mt-5" aria-label={`Progresso da jornada: cena ${cena + 1} de ${CENAS.length}`}>
            <div className="h-3 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
              <div
                className="moto-temp-fill h-full rounded-full"
                style={{ width: `${((cena + 1) / CENAS.length) * 100}%` }}
              />
            </div>
          </div>

          <dl className="mt-5 grid gap-3">
            {cenaAtual?.ficha.map(([rotulo, valor]) => (
              <div
                key={`${rotulo}-${valor}`}
                className="moto-summary-pop flex min-h-[52px] items-center justify-between gap-4 rounded-xl border border-border bg-bg-deep/50 px-4 py-3"
              >
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[.1em] text-text-muted">{rotulo}</dt>
                <dd className="text-right text-sm font-semibold text-text-primary">{valor}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 min-h-[92px]">
          {concluido && (
            <p className="moto-message-in rounded-2xl px-4 py-4 text-sm leading-6" style={{ background: 'rgba(34,197,94,.10)', color: '#bbf7d0' }}>
              Da captura ao dashboard, nenhum contato se perdeu no caminho: a Marina foi atendida
              na hora, qualificada, acompanhada e virou negociação — com o corretor fazendo só o
              trabalho de corretor.
            </p>
          )}
          </div>
        </aside>
      </div>

      <p className="mt-5 text-xs leading-5 text-text-muted">
        Nomes, imóveis e números desta demonstração são ilustrativos. Na implantação real, a
        Central usa os canais, a carteira atualizada e as regras da sua imobiliária — o agente
        nunca inventa imóveis, preços ou disponibilidade, e as mensagens de follow-up respeitam
        consentimento e a LGPD.
      </p>
      </div>
    </div>
  )
}
