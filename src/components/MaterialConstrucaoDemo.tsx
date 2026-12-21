import { useEffect, useMemo, useRef, useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'

interface Cena {
  etapa: number
  legenda: string
  ficha: [string, string][]
}

const ETAPAS = ['IA interpreta', 'Catálogo e estoque', 'Orçamento', 'Entrega', 'Compras e BI']

const ITENS = [
  { nome: 'Cimento CP-II 50 kg', qtd: '20 sacos', preco: 'R$ 34,00', total: 'R$ 680,00', estoque: 'Em estoque' },
  { nome: 'Vergalhão 8 mm', qtd: '30 barras', preco: 'R$ 48,00', total: 'R$ 1.440,00', estoque: 'Em estoque' },
  { nome: 'Areia média', qtd: '2 m³', preco: 'R$ 180,00', total: 'R$ 360,00', estoque: 'Em estoque' },
  { nome: 'Bloco cerâmico 9 furos', qtd: '500 un.', preco: 'R$ 2,40', total: 'R$ 1.200,00', estoque: '420 un. — faltam 80' },
]

const CENAS: Cena[] = [
  {
    etapa: 0,
    legenda:
      'O cliente manda a lista da obra no WhatsApp — texto ou foto da lista escrita à mão. Em um processo manual, a conferência item a item levaria bem mais tempo.',
    ficha: [
      ['Cliente', 'Obra do Sr. Almeida'],
      ['Canal', 'WhatsApp'],
      ['Pedido', 'Lista com 4 itens'],
      ['Status', 'Recebido agora'],
    ],
  },
  {
    etapa: 0,
    legenda:
      'A IA interpreta a lista e estrutura os itens com quantidades e unidades, pronta para conferir no catálogo.',
    ficha: [
      ['Cliente', 'Obra do Sr. Almeida'],
      ['Itens interpretados', '4 itens'],
      ['Cimento', '20 sacos'],
      ['Blocos', '500 unidades'],
    ],
  },
  {
    etapa: 1,
    legenda:
      'O sistema confere marcas, especificações e disponibilidade. Três itens estão em estoque; dos blocos, faltam 80 unidades — ele já sinaliza antes de prometer.',
    ficha: [
      ['Disponibilidade', '3 de 4 itens completos'],
      ['Blocos', '420 em estoque · faltam 80'],
      ['Sugestão', 'Entrega parcial + reposição'],
      ['Status', 'Conferindo orçamento'],
    ],
  },
  {
    etapa: 2,
    legenda:
      'Orçamento calculado e proposta gerada em minutos: R$ 3.680,00, com a entrega dos blocos restantes programada. Cálculo conferido e resposta ágil ao cliente.',
    ficha: [
      ['Total do orçamento', 'R$ 3.680,00'],
      ['Itens', '4 itens · preços ilustrativos'],
      ['Proposta', 'Gerada e enviada'],
      ['Tempo de orçamento', '3 minutos'],
    ],
  },
  {
    etapa: 3,
    legenda:
      'O cliente aprova pelo WhatsApp e escolhe a entrega de amanhã de manhã. O pedido é separado e a entrega, organizada por rota.',
    ficha: [
      ['Status', 'Aprovado pelo cliente'],
      ['Entrega', 'Amanhã, 8h — Bacaxá'],
      ['Blocos restantes', 'Entrega programada'],
      ['Total', 'R$ 3.680,00'],
    ],
  },
  {
    etapa: 4,
    legenda:
      'O módulo de compras sugere repor os blocos e o cimento antes de faltar, comparando preços e condições dos fornecedores.',
    ficha: [
      ['Sugestão de compra', 'Blocos + cimento'],
      ['Fornecedores', '3 cotações comparadas'],
      ['Motivo', 'Estoque abaixo do mínimo'],
      ['Status', 'Aguardando aprovação'],
    ],
  },
  {
    etapa: 4,
    legenda:
      'No BI, o dono vê a margem do pedido, os produtos que mais vendem e o tempo de orçamento caindo de horas para minutos.',
    ficha: [
      ['Margem do pedido', 'Acompanhada no BI'],
      ['Tempo de orçamento', '3 min (antes: ~2h)'],
      ['Mais vendidos', 'Cimento e vergalhão'],
      ['Status', 'Pedido em entrega'],
    ],
  },
]

export function MaterialConstrucaoDemo() {
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const [cena, setCena] = useState(0)
  const [animando, setAnimando] = useState(false)
  const [timeoutId, setTimeoutId] = useState<number | null>(null)
  const [ampliado, setAmpliado] = useState(false)
  const palcoRef = useRef<HTMLDivElement>(null)

  const whatsappHref = useMemo(() => {
    const texto =
      'Oi Gabriel, vi a demonstração para lojas de material de construção no seu site e quero o diagnóstico gratuito sobre orçamentos pelo WhatsApp da minha loja.'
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
  const etapaAtual = cenaAtual?.etapa ?? 0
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
      }, 2800),
    )
  }

  const iniciar = (de = 0) => {
    parar()
    setCena(de)
    setAnimando(true)
    avancar(de)
  }

  const irParaEtapa = (etapa: number) => {
    const primeira = CENAS.findIndex((item) => item.etapa === etapa)
    if (primeira >= 0) iniciar(primeira)
  }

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
        aria-label="Etapas do orçamento inteligente"
      >
        <div className="relative">
          <div
            className="absolute left-0 right-0 top-[9px] h-[3px] rounded-full"
            style={{ background: 'rgba(148,163,184,.18)' }}
          />
          <div
            className="moto-flow-line absolute left-0 top-[9px] h-[3px] rounded-full"
            style={{ width: `${(etapaAtual / (ETAPAS.length - 1)) * 100}%` }}
          />
          <ol className="relative grid grid-cols-5 list-none p-0 m-0">
            {ETAPAS.map((etapa, index) => (
              <li key={etapa} className="grid justify-items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={() => irParaEtapa(index)}
                  aria-label={`Ir para a etapa ${index + 1}: ${etapa}`}
                  className={`h-[21px] w-[21px] rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${index === etapaAtual ? 'moto-step-active' : ''}`}
                  style={{
                    borderColor: index <= etapaAtual ? '#22d3ee' : 'rgba(148,163,184,.35)',
                    background:
                      index <= etapaAtual
                        ? 'linear-gradient(135deg,#3b82f6,#06b6d4)'
                        : '#0f172a',
                    boxShadow: index === etapaAtual ? '0 0 18px rgba(34,211,238,.55)' : 'none',
                  }}
                />
                <span
                  className="max-w-full truncate text-[9px] sm:text-[10px] md:text-xs font-bold leading-tight"
                  style={{ color: index <= etapaAtual ? '#a5f3fc' : 'var(--text-muted)' }}
                >
                  {index + 1}. {etapa}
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
              {etapaAtual + 1}
            </span>
            <div>
              <p className="font-bold text-text-primary leading-tight">
                Etapa {etapaAtual + 1} — {ETAPAS[etapaAtual]}
              </p>
              <p className="text-xs text-text-muted leading-tight">
                Da lista no WhatsApp à entrega organizada
              </p>
            </div>
            <span
              className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
              style={{ background: 'rgba(34,197,94,.12)', color: '#86efac' }}
            >
              {concluido ? 'Pedido fechado' : 'Ao vivo'}
            </span>
          </div>

          <div ref={palcoRef} className="h-[460px] sm:h-[430px] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5" aria-live="polite">
            {etapaAtual === 0 && (
              <div className="grid content-start gap-3">
                <div
                  className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                  style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                >
                  Boa tarde! Preciso de um orçamento: 20 sacos de cimento, 30 vergalhões de 8mm,
                  2 m³ de areia e 500 blocos. Mandei a foto da lista também.
                </div>
                {cena === 0 && (
                  <p className="rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(248,113,113,.10)', color: '#fecaca' }}>
                    Hoje, sem o sistema: a lista espera o vendedor conferir item por item no
                    balcão — e o cliente pede orçamento na concorrência enquanto isso.
                  </p>
                )}
                {cena >= 1 && (
                  <>
                    <div
                      className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                      style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                    >
                      Recebido! Já estou conferindo os 4 itens e monto seu orçamento em minutos.
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {ITENS.map((item) => (
                        <article
                          key={item.nome}
                          className="moto-summary-pop rounded-2xl border px-4 py-3"
                          style={{ borderColor: 'rgba(34,211,238,.3)', background: 'rgba(6,182,212,.08)' }}
                        >
                          <p className="text-sm font-extrabold text-text-primary">{item.nome}</p>
                          <p className="mt-1 text-xs text-text-secondary">Quantidade: {item.qtd}</p>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {etapaAtual === 1 && (
              <div className="grid gap-3">
                {ITENS.map((item) => {
                  const falta = item.estoque.includes('faltam')
                  return (
                    <article
                      key={item.nome}
                      className="moto-summary-pop flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-3.5"
                      style={{
                        borderColor: falta ? 'rgba(251,191,36,.5)' : 'rgba(34,197,94,.3)',
                        background: falta ? 'rgba(251,191,36,.07)' : 'rgba(34,197,94,.06)',
                      }}
                    >
                      <div className="min-w-[180px]">
                        <p className="text-sm font-extrabold text-text-primary">{item.nome}</p>
                        <p className="text-xs text-text-secondary">{item.qtd}</p>
                      </div>
                      <span
                        className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
                        style={{
                          background: falta ? 'rgba(251,191,36,.14)' : 'rgba(34,197,94,.12)',
                          color: falta ? '#fcd34d' : '#86efac',
                        }}
                      >
                        {item.estoque}
                      </span>
                    </article>
                  )
                })}
                <p className="rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(251,191,36,.08)', color: '#fde68a' }}>
                  O sistema não promete o que não tem: sugere entregar 420 blocos agora e programar
                  os 80 restantes — antes de fechar o orçamento.
                </p>
              </div>
            )}

            {etapaAtual === 2 && (
              <div className="grid gap-3">
                <article
                  className="moto-summary-pop rounded-2xl border px-5 py-4"
                  style={{ borderColor: 'rgba(34,211,238,.35)', background: 'rgba(3,7,18,.55)' }}
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-cyan-300">
                    Proposta de orçamento
                  </p>
                  <dl className="mt-4 grid gap-2.5 text-sm">
                    {ITENS.map((item) => (
                      <div key={item.nome} className="flex items-baseline justify-between gap-3">
                        <dt className="text-text-secondary">
                          {item.nome} <span className="text-text-muted">· {item.qtd} × {item.preco}</span>
                        </dt>
                        <dd className="font-bold text-text-primary">{item.total}</dd>
                      </div>
                    ))}
                    <div className="mt-2 flex items-baseline justify-between gap-3 border-t pt-3" style={{ borderColor: 'rgba(148,163,184,.18)' }}>
                      <dt className="font-extrabold text-text-primary">Total</dt>
                      <dd className="text-xl font-black" style={{ color: '#a5f3fc' }}>R$ 3.680,00</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs text-text-muted">
                    Preços ilustrativos. Entrega: 420 blocos amanhã; 80 restantes programados.
                  </p>
                </article>
                <div
                  className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                  style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                >
                  Seu orçamento ficou em R$ 3.680,00, com entrega amanhã de manhã. Quer que eu
                  confirme o pedido?
                </div>
              </div>
            )}

            {etapaAtual === 3 && (
              <div className="grid content-start gap-3">
                <div
                  className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                  style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                >
                  Confirmado! Pode entregar amanhã às 8h.
                </div>
                <article
                  className="moto-summary-pop rounded-2xl border px-5 py-4"
                  style={{ borderColor: 'rgba(34,197,94,.35)', background: 'rgba(34,197,94,.07)' }}
                >
                  <p className="font-extrabold text-text-primary">Pedido confirmado e separado</p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                    {[
                      ['Entrega', 'Amanhã, 8h — Bacaxá'],
                      ['Rota', 'Caminhão 2 · 3ª parada'],
                      ['Blocos restantes', 'Entrega programada'],
                      ['Total', 'R$ 3.680,00'],
                    ].map(([rotulo, valor]) => (
                      <div key={rotulo}>
                        <dt className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">{rotulo}</dt>
                        <dd className="font-semibold text-text-primary">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
                <p className="text-sm text-text-secondary">
                  O cliente acompanha a entrega sem ligar para a loja, e a equipe de separação já
                  sabe o que carregar.
                </p>
              </div>
            )}

            {etapaAtual === 4 && (
              <div className="grid gap-4">
                {cena === 5 && (
                  <article
                    className="moto-summary-pop rounded-2xl border px-5 py-4"
                    style={{ borderColor: 'rgba(251,191,36,.45)', background: 'rgba(251,191,36,.07)' }}
                  >
                    <p className="font-extrabold text-text-primary">Sugestão de compra gerada</p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      Blocos e cimento abaixo do estoque mínimo após este pedido. O sistema comparou
                      3 fornecedores e sugere a compra antes de faltar na prateleira.
                    </p>
                  </article>
                )}
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {[
                    ['Orçamentos hoje', '17'],
                    ['Tempo médio', '3 min'],
                    ['Pedidos fechados', '9'],
                    ['Margem média', 'Acompanhada'],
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
                <div className="rounded-2xl border p-4" style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.6)' }}>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-text-muted">
                    Produtos mais orçados na semana
                  </p>
                  <div className="mt-3 grid gap-2">
                    {[
                      ['Cimento', 92],
                      ['Vergalhão', 74],
                      ['Blocos', 58],
                      ['Areia', 41],
                    ].map(([nome, valor]) => (
                      <div key={nome as string} className="grid grid-cols-[84px_1fr] items-center gap-2 text-xs">
                        <span className="text-text-secondary">{nome as string}</span>
                        <span className="h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
                          <span className="moto-temp-fill block h-full rounded-full" style={{ width: `${valor as number}%` }} />
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] text-text-muted">
                    BI com margem, vendas e giro por produto — números ilustrativos.
                  </p>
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
            {etapaAtual === 4 ? 'A loja, mensurável' : 'Um orçamento sem espera'}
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
              Da lista no WhatsApp à entrega: orçamento em minutos, sem erro de conta, sem prometer
              o que não tem em estoque — e a reposição já sugerida antes de faltar.
            </p>
          )}
          </div>
        </aside>
      </div>

      <p className="mt-5 text-xs leading-5 text-text-muted">
        Produtos, preços e números desta demonstração são ilustrativos. Na implantação real, o
        sistema usa o catálogo, os preços e o estoque da sua loja, integrado à sua operação.
      </p>
      </div>
    </div>
  )
}
