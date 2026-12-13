import { useEffect, useMemo, useRef, useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

interface Mensagem {
  de: 'loja' | 'cliente'
  texto: string
}

interface Modelo {
  nome: string
  preco: number
  detalhe: string
}

type Etapa = 'inicio' | 'modelo' | 'entrada' | 'prazo' | 'pos-simulacao' | 'visita' | 'fim'
type Modo = 'hoje' | 'solucao'

const MODELOS: Modelo[] = [
  { nome: 'Modelo A (ilustrativo)', preco: 12990, detalhe: 'opção de entrada, para o uso diário' },
  { nome: 'Modelo B (ilustrativo)', preco: 16990, detalhe: 'equilíbrio entre preço e recursos' },
  { nome: 'Modelo C (ilustrativo)', preco: 21990, detalhe: 'linha completa, com mais recursos' },
]

const TAXA_EXEMPLO = 0.0199

const formatoMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})

const MENSAGEM_INICIAL: Mensagem = {
  de: 'loja',
  texto:
    'Olá! Vi que você veio do nosso anúncio. Quer consultar preços, simular as condições de pagamento ou agendar uma visita?',
}

const CONVERSA_ESTATICA: Mensagem[] = [
  { de: 'loja', texto: 'Olá! Obrigado pelo contato. Digite 1 para vendas, 2 para atendimento e 3 para suporte.' },
  { de: 'cliente', texto: 'Oi! Vi o anúncio. Qual o preço e quais são as condições de pagamento?' },
  { de: 'loja', texto: 'Obrigado pela mensagem. Um de nossos atendentes responderá em breve.' },
]

const PROBLEMA = [
  'O cliente clica no anúncio no momento de maior interesse, atraído pelo produto e pelas condições anunciadas.',
  'No WhatsApp, encontra um menu automático que não responde preço nem condições de pagamento.',
  'Fora do horário comercial, a conversa simplesmente para — e o interesse esfria.',
]

const CUSTO = [
  'A verba do anúncio gera cliques, mas não gera conversas qualificadas.',
  'O cliente compara outras empresas e compra onde foi atendido primeiro.',
  'A equipe gasta o dia repetindo respostas básicas em vez de negociar.',
]

const SOLUCAO = [
  'Resposta em segundos com o catálogo e as condições reais da empresa.',
  'Simulação das condições de pagamento dentro da conversa, sem formulários longos.',
  'Visita agendada e resumo pronto para a equipe continuar a venda.',
]

export function MotoCaseDemo() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const [modo, setModo] = useState<Modo>('solucao')
  const [mensagens, setMensagens] = useState<Mensagem[]>([MENSAGEM_INICIAL])
  const [etapa, setEtapa] = useState<Etapa>('inicio')
  const [modelo, setModelo] = useState<Modelo | null>(null)
  const [entradaPct, setEntradaPct] = useState<number | null>(null)
  const [prazo, setPrazo] = useState<number | null>(null)
  const [intencao, setIntencao] = useState('Consultar preço e condições')
  const [proximoPasso, setProximoPasso] = useState('Qualificar o interesse')
  const [digitando, setDigitando] = useState(false)
  const [timeoutId, setTimeoutId] = useState<number | null>(null)
  const [animando, setAnimando] = useState(false)
  const [animacaoIds, setAnimacaoIds] = useState<number[]>([])
  const [ampliado, setAmpliado] = useState(false)
  const conversaRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    return () => {
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [timeoutId])

  useEffect(() => {
    const el = conversaRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [mensagens, digitando, modo])

  const simulacao = useMemo(() => {
    if (!modelo || entradaPct === null || prazo === null) return null
    const entrada = modelo.preco * entradaPct
    const financiado = modelo.preco - entrada
    const parcela =
      (financiado * TAXA_EXEMPLO) / (1 - Math.pow(1 + TAXA_EXEMPLO, -prazo))
    return { entrada, financiado, parcela }
  }, [modelo, entradaPct, prazo])

  const whatsappHref = useMemo(() => {
    const texto =
      'Oi Gabriel, vi a demonstração no seu site e quero o diagnóstico gratuito sobre o atendimento do Instagram para o WhatsApp da minha empresa.'
    return `https://wa.me/${siteContent.contato.whatsappNumber}?text=${encodeURIComponent(texto)}`
  }, [])

  const responder = (textoCliente: string, textosLoja: string[], proximaEtapa: Etapa) => {
    setMensagens((atuais) => [...atuais, { de: 'cliente', texto: textoCliente }])
    setDigitando(true)
    setTimeoutId(window.setTimeout(() => {
      setMensagens((atuais) => [
        ...atuais,
        ...textosLoja.map((texto) => ({ de: 'loja' as const, texto })),
      ])
      setEtapa(proximaEtapa)
      setDigitando(false)
    }, 550))
  }

  const pararAnimacao = () => {
    animacaoIds.forEach((id) => window.clearTimeout(id))
    setAnimacaoIds([])
    setAnimando(false)
    setDigitando(false)
  }

  const reiniciar = () => {
    if (timeoutId) window.clearTimeout(timeoutId)
    pararAnimacao()
    setMensagens([MENSAGEM_INICIAL])
    setEtapa('inicio')
    setModelo(null)
    setEntradaPct(null)
    setPrazo(null)
    setIntencao('Consultar preço e condições')
    setProximoPasso('Qualificar o interesse')
    setDigitando(false)
  }

  const escolherModelo = (escolhido: Modelo) => {
    setModelo(escolhido)
    setEntradaPct(null)
    setPrazo(null)
    setProximoPasso('Simular as condições de pagamento')
    responder(
      escolhido.nome,
      [
        `${escolhido.nome}: ${formatoMoeda.format(escolhido.preco)} à vista, ${escolhido.detalhe}.`,
        'Quanto você pensa em dar de entrada? Posso simular sem entrada também.',
      ],
      'entrada',
    )
  }

  const escolherEntrada = (pct: number, rotulo: string) => {
    setEntradaPct(pct)
    setProximoPasso('Definir o prazo')
    responder(
      rotulo,
      ['Perfeito. Em quantas parcelas você quer simular?'],
      'prazo',
    )
  }

  const escolherPrazo = (meses: number, modeloBase?: Modelo, entradaBase?: number) => {
    const modeloAtual = modeloBase ?? modelo
    const entradaAtual = entradaBase ?? entradaPct
    if (!modeloAtual || entradaAtual === null) return
    const entrada = modeloAtual.preco * entradaAtual
    const financiado = modeloAtual.preco - entrada
    const parcela =
      (financiado * TAXA_EXEMPLO) / (1 - Math.pow(1 + TAXA_EXEMPLO, -meses))
    setPrazo(meses)
    setIntencao('Avaliar compra parcelada')
    setProximoPasso('Agendar visita ou falar com a equipe')
    responder(
      `${meses}x`,
      [
        `Simulação ilustrativa do ${modeloAtual.nome}: entrada de ${formatoMoeda.format(entrada)} e ${meses} parcelas de aproximadamente ${formatoMoeda.format(parcela)}.`,
        'As condições reais dependem da empresa e da análise de crédito. Quer agendar uma visita para conhecer o produto e confirmar tudo com a equipe de vendas?',
      ],
      'pos-simulacao',
    )
  }

  const iniciarAnimacao = () => {
    setModo('solucao')
    reiniciar()
    setAnimando(true)
    const modeloAnimacao: Modelo = MODELOS[1] ?? {
      nome: 'Modelo B (ilustrativo)',
      preco: 16990,
      detalhe: 'equilíbrio entre preço e recursos',
    }
    const ids = [
      window.setTimeout(() => {
        setIntencao('Simular condições de pagamento')
        responder(
          'Quero simular as condições de pagamento',
          ['Claro. Qual produto você viu no anúncio?'],
          'modelo',
        )
      }, 900),
      window.setTimeout(() => escolherModelo(modeloAnimacao), 2700),
      window.setTimeout(() => escolherEntrada(0.2, '20% de entrada'), 4500),
      window.setTimeout(() => escolherPrazo(36, modeloAnimacao, 0.2), 6300),
      window.setTimeout(() => {
        setIntencao('Visitar a loja')
        setProximoPasso('Confirmar o horário da visita')
        responder(
          'Quero agendar uma visita',
          ['Ótimo. Prefere amanhã de manhã ou à tarde?'],
          'visita',
        )
      }, 8200),
      window.setTimeout(() => {
        setProximoPasso('Equipe confirma a visita')
        responder(
          'Amanhã de manhã',
          [
            'Visita pré-agendada para amanhã de manhã. A equipe de vendas já recebeu seu resumo e confirma o horário exato por aqui.',
          ],
          'fim',
        )
      }, 10100),
      window.setTimeout(() => setAnimando(false), 11800),
    ]
    setAnimacaoIds(ids)
  }

  const passosFluxo = ['Anúncio', 'WhatsApp', 'Simulação', 'Visita', 'Equipe']
  const indiceFluxo =
    etapa === 'fim' ? 4 : etapa === 'visita' || etapa === 'pos-simulacao' ? 3 : etapa === 'inicio' ? 0 : etapa === 'modelo' ? 1 : 2
  const temperaturaLead =
    modo === 'hoje' ? 10 : etapa === 'fim' ? 100 : etapa === 'visita' ? 90 : simulacao ? 80 : entradaPct !== null ? 60 : modelo ? 40 : 20

  const respostasRapidas: { rotulo: string; acao: () => void }[] = (() => {
    switch (etapa) {
      case 'inicio':
        return [
          {
            rotulo: 'Simular condições de pagamento',
            acao: () => {
              setIntencao('Simular condições de pagamento')
              responder(
                'Quero simular as condições de pagamento',
                ['Claro. Qual produto você viu no anúncio?'],
                'modelo',
              )
            },
          },
          {
            rotulo: 'Ver produtos e preços',
            acao: () =>
              responder(
                'Quero ver os produtos e preços',
                [
                  `Temos três linhas em destaque: ${MODELOS.map(
                    (item) => `${item.nome} por ${formatoMoeda.format(item.preco)}`,
                  ).join('; ')}.`,
                  'Qual deles você quer simular?',
                ],
                'modelo',
              ),
          },
          {
            rotulo: 'Agendar uma visita',
            acao: () => {
              setIntencao('Agendar visita à loja')
              setProximoPasso('Escolher o produto da visita')
              responder(
                'Quero agendar uma visita',
                ['Ótimo. Qual produto você quer conhecer pessoalmente?'],
                'modelo',
              )
            },
          },
        ]
      case 'modelo':
        return MODELOS.map((item) => ({
          rotulo: `${item.nome} · ${formatoMoeda.format(item.preco)}`,
          acao: () => escolherModelo(item),
        }))
      case 'entrada':
        return [
          { rotulo: 'Sem entrada', acao: () => escolherEntrada(0, 'Sem entrada') },
          { rotulo: '10% de entrada', acao: () => escolherEntrada(0.1, '10% de entrada') },
          { rotulo: '20% de entrada', acao: () => escolherEntrada(0.2, '20% de entrada') },
          { rotulo: '30% de entrada', acao: () => escolherEntrada(0.3, '30% de entrada') },
        ]
      case 'prazo':
        return [12, 24, 36, 48].map((meses) => ({
          rotulo: `${meses}x`,
          acao: () => escolherPrazo(meses),
        }))
      case 'pos-simulacao':
        return [
          {
            rotulo: 'Agendar visita',
            acao: () => {
              setIntencao('Visitar a loja e confirmar condições')
              setProximoPasso('Confirmar dia e horário')
              responder(
                'Quero agendar uma visita',
                ['Combinado. Qual horário funciona melhor para você?'],
                'visita',
              )
            },
          },
          {
            rotulo: 'Falar com a equipe de vendas',
            acao: () => {
              setIntencao('Negociar com a equipe de vendas')
              setProximoPasso('Equipe assume com o resumo da conversa')
              responder(
                'Quero falar com a equipe de vendas',
                [
                  'Perfeito. Já passei para a equipe de vendas o produto, a entrada e a simulação que você fez, para você não precisar repetir nada.',
                ],
                'fim',
              )
            },
          },
          {
            rotulo: 'Simular outro produto',
            acao: () =>
              responder('Quero simular outro produto', ['Sem problema. Qual produto?'], 'modelo'),
          },
        ]
      case 'visita':
        return ['Hoje à tarde', 'Amanhã de manhã', 'No sábado'].map((horario) => ({
          rotulo: horario,
          acao: () => {
            setProximoPasso(`Visita solicitada: ${horario.toLowerCase()}`)
            responder(
              horario,
              [
                `Visita registrada para ${horario.toLowerCase()}. A loja confirma por aqui e te mando um lembrete antes.`,
                'Se quiser, a equipe já deixa o produto separado para você ver com calma.',
              ],
              'fim',
            )
          },
        }))
      case 'fim':
        return [{ rotulo: 'Recomeçar a demonstração', acao: reiniciar }]
    }
  })()

  const resumoVendedor: { rotulo: string; valor: string }[] = [
    { rotulo: 'Origem', valor: 'Anúncio do Instagram' },
    { rotulo: 'Produto', valor: modelo ? modelo.nome : 'Aguardando escolha' },
    {
      rotulo: 'Entrada',
      valor:
        simulacao && entradaPct !== null
          ? `${formatoMoeda.format(simulacao.entrada)} (${Math.round(entradaPct * 100)}%)`
          : entradaPct !== null
            ? `${Math.round(entradaPct * 100)}%`
            : 'Aguardando simulação',
    },
    {
      rotulo: 'Parcela estimada',
      valor: simulacao && prazo ? `${prazo}x de ${formatoMoeda.format(simulacao.parcela)}` : 'Aguardando simulação',
    },
    { rotulo: 'Intenção', valor: intencao },
    { rotulo: 'Próximo passo', valor: proximoPasso },
  ]

  const mensagensExibidas = modo === 'hoje' ? CONVERSA_ESTATICA : mensagens

  return (
    <section id="exemplo-atendimento" className="py-20 border-b border-border" style={{ background: '#070d1d' }}>
      <div className="max-w-7xl mx-auto px-6">
        <header
          ref={headerRef}
          className={`text-center mb-12 reveal ${isHeaderVisible ? 'visible' : ''}`}
        >
          <span className="section-tag">Exemplo prático</span>
          <h2 className="section-title">
            O anúncio atrai o cliente.{' '}
            <span className="gradient-text">O atendimento precisa responder na hora.</span>
          </h2>
          <p className="section-subtitle mx-auto">
            É uma situação comum em empresas que anunciam nas redes sociais: o
            cliente clica no anúncio, chega ao WhatsApp com uma pergunta sobre
            preço e condições de pagamento — e encontra um atendimento
            automático que não responde. Abaixo, uma demonstração de como esse
            caminho pode funcionar com um sistema sob medida.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3 mb-12">
          {[
            { titulo: 'O problema', itens: PROBLEMA, cor: '#f87171' },
            { titulo: 'O que isso custa', itens: CUSTO, cor: '#fbbf24' },
            { titulo: 'A solução sob medida', itens: SOLUCAO, cor: '#22d3ee' },
          ].map((bloco) => (
            <article
              key={bloco.titulo}
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-text-primary text-lg">{bloco.titulo}</h3>
              <ul className="mt-4 grid gap-3 list-none p-0 m-0">
                {bloco.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-text-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: bloco.cor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div
          ref={panelRef}
          className={`reveal ${isPanelVisible ? 'visible' : ''}`}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 mb-5"
            role="group"
            aria-label="Alternar entre atendimento atual e solução"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
              Demonstração interativa — toque nas respostas
            </p>
            <div className="flex rounded-full border border-border p-1" style={{ background: 'rgba(15,23,42,.7)' }}>
              {(
                [
                  { id: 'hoje', rotulo: 'Hoje: menu estático' },
                  { id: 'solucao', rotulo: 'Com automação sob medida' },
                ] as { id: Modo; rotulo: string }[]
              ).map((opcao) => (
                <button
                  key={opcao.id}
                  type="button"
                  aria-pressed={modo === opcao.id}
                  onClick={() => {
                    if (opcao.id === 'hoje') pararAnimacao()
                    setModo(opcao.id)
                  }}
                  className="rounded-full px-4 py-2 text-[13px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  style={{
                    background: modo === opcao.id ? 'rgba(6,182,212,.18)' : 'transparent',
                    color: modo === opcao.id ? '#a5f3fc' : 'var(--text-secondary)',
                  }}
                >
                  {opcao.rotulo}
                </button>
              ))}
            </div>
          </div>

          <div
            className={ampliado ? 'fixed inset-0 z-[90] overflow-y-auto p-3 sm:p-6' : undefined}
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
            aria-label="Fluxo animado do anúncio à equipe de vendas"
          >
            <div className="relative">
              <div className="absolute left-0 right-0 top-[9px] h-[3px] rounded-full" style={{ background: 'rgba(148,163,184,.18)' }} />
              <div className="moto-flow-line absolute left-0 top-[9px] h-[3px] rounded-full" style={{ width: `${(indiceFluxo / (passosFluxo.length - 1)) * 100}%` }} />
              <ol className="relative grid grid-cols-5 list-none p-0 m-0">
                {passosFluxo.map((passo, index) => (
                  <li key={passo} className="grid justify-items-center gap-2 text-center">
                    <span
                      aria-hidden="true"
                      className={`h-[21px] w-[21px] rounded-full border-2 ${index === indiceFluxo ? 'moto-step-active' : ''}`}
                      style={{
                        borderColor: index <= indiceFluxo ? '#22d3ee' : 'rgba(148,163,184,.35)',
                        background: index <= indiceFluxo ? 'linear-gradient(135deg,#3b82f6,#06b6d4)' : '#0f172a',
                        boxShadow: index === indiceFluxo ? '0 0 18px rgba(34,211,238,.55)' : 'none',
                      }}
                    />
                    <span className="max-w-full truncate text-[9px] sm:text-[11px] md:text-xs font-bold" style={{ color: index <= indiceFluxo ? '#a5f3fc' : 'var(--text-muted)' }}>
                      {passo}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr] items-start">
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
                  M
                </span>
                <div>
                  <p className="font-bold text-text-primary leading-tight">Empresa (demonstração)</p>
                  <p className="text-xs text-text-muted leading-tight">
                    {modo === 'hoje' ? 'Atendimento automático limitado' : 'Responde na hora, a qualquer hora'}
                  </p>
                </div>
                <span
                  className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{
                    background: modo === 'hoje' ? 'rgba(248,113,113,.12)' : 'rgba(34,197,94,.12)',
                    color: modo === 'hoje' ? '#fca5a5' : '#86efac',
                  }}
                >
                  {modo === 'hoje' ? 'Contato aguardando' : 'Contato qualificado'}
                </span>
              </div>

              <div
                ref={conversaRef}
                className="h-[440px] sm:h-[420px] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5 grid content-start gap-3"
                aria-live="polite"
                aria-label="Conversa demonstrativa no WhatsApp"
              >
                {mensagensExibidas.map((mensagem, index) => (
                  <div
                    key={`${index}-${mensagem.texto.slice(0, 24)}`}
                    className={`moto-message-in max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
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
                {modo === 'hoje' && (
                  <p className="justify-self-start text-xs text-text-muted">
                    Sem resposta automática sobre preço e condições. O cliente aguarda — ou procura outra empresa.
                  </p>
                )}
                {modo === 'solucao' && digitando && (
                  <p className="justify-self-start flex items-center gap-1.5 text-xs text-text-muted" aria-label="Empresa está respondendo">
                    <span className="moto-typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span className="moto-typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span className="moto-typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span className="ml-1">respondendo…</span>
                  </p>
                )}
              </div>

              {modo === 'solucao' ? (
                <div className="px-5 pb-5 pt-1 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={animando ? pararAnimacao : iniciarAnimacao}
                    className="rounded-full px-4 py-2.5 text-[13px] font-black text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)', boxShadow: '0 10px 28px rgba(6,182,212,.25)' }}
                  >
                    {animando ? 'Parar animação' : etapa === 'fim' ? 'Ver animação de novo' : 'Ver animação'}
                  </button>
                  {respostasRapidas.map((resposta) => (
                    <button
                      key={resposta.rotulo}
                      type="button"
                      disabled={digitando || animando}
                      onClick={resposta.acao}
                      className="rounded-full border px-4 py-2.5 text-[13px] font-bold transition-all disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      style={{
                        borderColor: 'rgba(34,211,238,.45)',
                        background: 'rgba(6,182,212,.10)',
                        color: '#a5f3fc',
                      }}
                    >
                      {resposta.rotulo}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => setModo('solucao')}
                    className="rounded-full border px-4 py-2.5 text-[13px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{
                      borderColor: 'rgba(34,211,238,.45)',
                      background: 'rgba(6,182,212,.10)',
                      color: '#a5f3fc',
                    }}
                  >
                    Ver como seria com automação →
                  </button>
                </div>
              )}
            </div>

            <aside
              className="rounded-3xl border p-6 md:p-8"
              style={{
                borderColor: 'rgba(34,211,238,.25)',
                background:
                  'radial-gradient(circle at 85% 0%, rgba(6,182,212,.16), transparent 42%), rgba(15,23,42,.92)',
              }}
              aria-label="Resumo que a equipe de vendas recebe"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
                O que a equipe de vendas recebe
              </p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-text-primary">
                {modo === 'hoje'
                  ? 'Hoje: uma conversa parada'
                  : 'Um contato pronto para negociar'}
              </h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-text-secondary">
                {modo === 'hoje'
                  ? 'Sem automação, a equipe abre o WhatsApp e encontra só uma pergunta sem contexto. É preciso perguntar tudo de novo — se o cliente ainda estiver lá.'
                  : 'Enquanto o cliente conversa, o sistema monta o resumo ao lado. A equipe entra sabendo produto, entrada, parcela e intenção.'}
              </p>

              <div className="mt-6" aria-label={`Nível de interesse do contato: ${temperaturaLead} por cento`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[.12em] text-text-muted">
                    Nível de interesse
                  </p>
                  <p className="text-sm font-black" style={{ color: temperaturaLead >= 80 ? '#86efac' : '#a5f3fc' }}>
                    {temperaturaLead}%
                  </p>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
                  <div className="moto-temp-fill h-full rounded-full" style={{ width: `${temperaturaLead}%` }} />
                </div>
                <p className="mt-2 text-xs text-text-muted">
                  {modo === 'hoje'
                    ? 'Sem resposta na hora, o interesse cai antes de virar conversa.'
                    : 'Cada resposta automática mantém o interesse alto até a equipe assumir.'}
                </p>
              </div>

              <dl className="mt-6 grid gap-3">
                {resumoVendedor.map((campo) => (
                  <div
                    key={`${campo.rotulo}-${modo === 'hoje' && campo.rotulo !== 'Origem' ? 'vazio' : campo.valor}`}
                    className="moto-summary-pop flex min-h-[52px] items-center justify-between gap-4 rounded-xl border border-border bg-bg-deep/50 px-4 py-3"
                  >
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-[.1em] text-text-muted">
                      {campo.rotulo}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-text-primary">
                      {modo === 'hoje' && campo.rotulo !== 'Origem' ? '—' : campo.valor}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-5 text-text-muted">
                Demonstração ilustrativa: produtos, preços e taxa de 1,99% ao mês são
                exemplos. No sistema real, uso o catálogo, as condições e as regras
                da sua empresa. A aprovação de crédito depende da instituição
                financeira.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Button asChild magnetic>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    Quero isso na minha empresa
                  </a>
                </Button>
                <Button asChild variant="outline" magnetic>
                  <a href="#diagnostico">Pedir diagnóstico gratuito</a>
                </Button>
                <button
                  type="button"
                  onClick={() => setAmpliado((valor) => !valor)}
                  className="rounded-full border px-4 py-2.5 text-[13px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:col-span-2"
                  style={{ borderColor: 'rgba(148,163,184,.35)', color: '#e2e8f0', background: 'rgba(15,23,42,.6)' }}
                >
                  {ampliado ? 'Sair da tela cheia' : 'Ampliar demonstração'}
                </button>
              </div>
            </aside>
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
