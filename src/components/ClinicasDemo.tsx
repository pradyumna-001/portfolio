import { useEffect, useMemo, useRef, useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'

interface Cena {
  etapa: number
  legenda: string
  ficha: [string, string][]
}

const ETAPAS = ['Atendimento', 'Agenda', 'Confirmação', 'Reagendamento', 'Retenção e BI']

const AGENDA_QUINTA = [
  { hora: '08:00', paciente: 'Consulta de rotina', estado: 'Confirmada' },
  { hora: '09:30', paciente: 'Primeira consulta', estado: 'Confirmada' },
  { hora: '11:00', paciente: 'Retorno programado', estado: 'Aguardando confirmação' },
  { hora: '14:00', paciente: 'Ana Paula — nova', estado: 'Recém-agendada' },
  { hora: '15:30', paciente: 'Consulta de rotina', estado: 'Confirmada' },
]

const CENAS: Cena[] = [
  {
    etapa: 0,
    legenda:
      'A Ana Paula chama no WhatsApp depois do horário comercial. Em um processo manual, o agendamento aguardaria o próximo dia útil; com o atendimento automático, ela agenda na hora.',
    ficha: [
      ['Paciente', 'Ana Paula'],
      ['Canal', 'WhatsApp'],
      ['Pedido', 'Agendar uma consulta'],
      ['Status', 'Mensagem recebida'],
    ],
  },
  {
    etapa: 0,
    legenda:
      'O agente responde na hora com horários reais da agenda e coleta só o necessário para agendar: nome, telefone e se é convênio ou particular. Nada de dado clínico.',
    ficha: [
      ['Paciente', 'Ana Paula'],
      ['Horários oferecidos', 'Qui 14h · Sex 9h30'],
      ['Escolha', 'Quinta, 14h'],
      ['Dados coletados', 'Nome, telefone, convênio'],
    ],
  },
  {
    etapa: 1,
    legenda:
      'A consulta entra na agenda da profissional, sem conflito e sem a recepção precisar digitar nada. A Ana Paula recebe a confirmação do agendamento na hora.',
    ficha: [
      ['Consulta', 'Quinta, 14h'],
      ['Profissional', 'Dra. Camila'],
      ['Agenda do dia', '5 consultas'],
      ['Status', 'Agendada'],
    ],
  },
  {
    etapa: 2,
    legenda:
      'Na véspera, o sistema manda o lembrete automático. A Ana Paula confirma com um toque — e a clínica sabe, com antecedência, que o horário está garantido.',
    ficha: [
      ['Lembrete', 'Enviado na véspera'],
      ['Confirmação', 'Feita pela paciente'],
      ['Consulta', 'Quinta, 14h'],
      ['Status', 'Confirmada'],
    ],
  },
  {
    etapa: 3,
    legenda:
      'Outro paciente cancela o horário das 11h. Em vez de a vaga morrer, o sistema oferece o horário à lista de espera — e o primeiro da lista aceita.',
    ficha: [
      ['Cancelamento', 'Quinta, 11h'],
      ['Lista de espera', '3 pacientes'],
      ['Vaga preenchida', 'Em 12 minutos'],
      ['Agenda', 'Sem buraco'],
    ],
  },
  {
    etapa: 4,
    legenda:
      'Depois da consulta, o retorno programado pela clínica já fica agendado e o lembrete sai na data certa. O acompanhamento fica registrado, sem controle manual da recepção.',
    ficha: [
      ['Retorno', 'Programado em 30 dias'],
      ['Lembrete', 'Automático'],
      ['Paciente', 'Ana Paula'],
      ['Status', 'Acompanhada'],
    ],
  },
  {
    etapa: 4,
    legenda:
      'No painel, a gestão acompanha a ocupação da agenda, as faltas evitadas e a receita por profissional — com dados, sem depender de estimativas.',
    ficha: [
      ['Ocupação da agenda', '92%'],
      ['Faltas na semana', '2 (antes: 7)'],
      ['Vagas reaproveitadas', '5'],
      ['Status', 'Agenda cheia'],
    ],
  },
]

export function ClinicasDemo() {
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const [cena, setCena] = useState(0)
  const [animando, setAnimando] = useState(false)
  const [timeoutId, setTimeoutId] = useState<number | null>(null)
  const [ampliado, setAmpliado] = useState(false)
  const palcoRef = useRef<HTMLDivElement>(null)

  const whatsappHref = useMemo(() => {
    const texto =
      'Oi Gabriel, vi a demonstração para clínicas e consultórios no seu site e quero o diagnóstico gratuito sobre o atendimento e a agenda da minha clínica.'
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
      }, 2900),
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
          aria-label="Etapas do atendimento inteligente"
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
                  Do primeiro contato ao retorno programado
                </p>
              </div>
              <span
                className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
                style={{ background: 'rgba(34,197,94,.12)', color: '#86efac' }}
              >
                {concluido ? 'Agenda cheia' : 'Ao vivo'}
              </span>
            </div>

            <div ref={palcoRef} className="h-[460px] sm:h-[430px] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5" aria-live="polite">
              {etapaAtual === 0 && (
                <div className="grid content-start gap-3">
                  <div
                    className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                    style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                  >
                    Boa noite! Vocês têm horário essa semana? Preciso marcar uma consulta.
                  </div>
                  {cena === 0 && (
                    <p className="rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(248,113,113,.10)', color: '#fecaca' }}>
                      Hoje, sem o sistema: a clínica já fechou, a mensagem fica para amanhã — e a
                      paciente pode agendar em outro lugar.
                    </p>
                  )}
                  {cena >= 1 && (
                    <>
                      <div
                        className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                        style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                      >
                        Boa noite, Ana Paula! Temos quinta às 14h ou sexta às 9h30 com a Dra.
                        Camila. Qual fica melhor para você?
                      </div>
                      <div
                        className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                        style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                      >
                        Quinta às 14h. É pelo convênio.
                      </div>
                      <div
                        className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                        style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                      >
                        Perfeito, reservado! Para confirmar, só preciso do seu nome completo e
                        telefone. Qualquer dúvida, nossa equipe responde por aqui.
                      </div>
                    </>
                  )}
                </div>
              )}

              {etapaAtual === 1 && (
                <div className="grid gap-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-cyan-300">
                    Agenda de quinta — Dra. Camila
                  </p>
                  {AGENDA_QUINTA.map((item) => {
                    const nova = item.estado === 'Recém-agendada'
                    return (
                      <article
                        key={item.hora}
                        className="moto-summary-pop flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-3.5"
                        style={{
                          borderColor: nova ? 'rgba(34,211,238,.55)' : 'rgba(148,163,184,.16)',
                          background: nova ? 'rgba(6,182,212,.10)' : 'rgba(15,23,42,.55)',
                        }}
                      >
                        <span className="font-mono text-sm font-black" style={{ color: '#a5f3fc' }}>
                          {item.hora}
                        </span>
                        <span className="text-sm font-semibold text-text-primary">{item.paciente}</span>
                        <span
                          className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold"
                          style={{
                            background: nova ? 'rgba(34,211,238,.14)' : 'rgba(148,163,184,.12)',
                            color: nova ? '#a5f3fc' : '#cbd5e1',
                          }}
                        >
                          {item.estado}
                        </span>
                      </article>
                    )
                  })}
                  <p className="rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(34,197,94,.08)', color: '#bbf7d0' }}>
                    A recepção abre a agenda e já vê a consulta registrada — sem retrabalho e sem
                    risco de dois pacientes no mesmo horário.
                  </p>
                </div>
              )}

              {etapaAtual === 2 && (
                <div className="grid content-start gap-3">
                  <div
                    className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                    style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                  >
                    Olá, Ana Paula! Lembrando da sua consulta amanhã, quinta, às 14h com a Dra.
                    Camila. Você confirma a presença?
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="moto-summary-pop rounded-full px-4 py-2 text-[13px] font-black text-white"
                      style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)' }}
                    >
                      Confirmar presença
                    </span>
                    <span
                      className="rounded-full border px-4 py-2 text-[13px] font-bold"
                      style={{ borderColor: 'rgba(148,163,184,.35)', color: '#e2e8f0' }}
                    >
                      Preciso remarcar
                    </span>
                  </div>
                  <div
                    className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                    style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                  >
                    Confirmado, obrigada!
                  </div>
                  <article
                    className="moto-summary-pop rounded-2xl border px-5 py-4"
                    style={{ borderColor: 'rgba(34,197,94,.35)', background: 'rgba(34,197,94,.07)' }}
                  >
                    <p className="font-extrabold text-text-primary">Presença confirmada</p>
                    <p className="mt-1 text-sm text-text-secondary">
                      Quinta, 14h — Dra. Camila. Se ela precisasse remarcar, o horário seria
                      oferecido à lista de espera na hora.
                    </p>
                  </article>
                </div>
              )}

              {etapaAtual === 3 && (
                <div className="grid content-start gap-3">
                  <article
                    className="moto-summary-pop rounded-2xl border px-5 py-4"
                    style={{ borderColor: 'rgba(251,191,36,.45)', background: 'rgba(251,191,36,.07)' }}
                  >
                    <p className="font-extrabold text-text-primary">Cancelamento detectado — quinta, 11h</p>
                    <p className="mt-1 text-sm text-text-secondary">
                      O sistema oferece a vaga aos pacientes da lista de espera, na ordem de
                      chegada.
                    </p>
                  </article>
                  <div
                    className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                    style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                  >
                    Olá, Roberto! Abriu um horário amanhã às 11h com a Dra. Camila. Você está na
                    nossa lista de espera — quer ficar com essa vaga?
                  </div>
                  <div
                    className="moto-message-in max-w-[88%] justify-self-end rounded-2xl px-4 py-3 text-sm leading-6"
                    style={{ background: 'linear-gradient(145deg, rgba(59,130,246,.35), rgba(6,182,212,.25))', color: '#e0f2fe' }}
                  >
                    Quero sim, pode marcar!
                  </div>
                  <article
                    className="moto-summary-pop rounded-2xl border px-5 py-4"
                    style={{ borderColor: 'rgba(34,197,94,.35)', background: 'rgba(34,197,94,.07)' }}
                  >
                    <p className="font-extrabold text-text-primary">Vaga preenchida em 12 minutos</p>
                    <p className="mt-1 text-sm text-text-secondary">
                      O horário que morreria virou consulta — sem a recepção ligar para ninguém.
                    </p>
                  </article>
                </div>
              )}

              {etapaAtual === 4 && (
                <div className="grid gap-4">
                  {cena === 5 && (
                    <div className="grid content-start gap-3">
                      <div
                        className="moto-message-in max-w-[88%] justify-self-start rounded-2xl px-4 py-3 text-sm leading-6"
                        style={{ background: 'rgba(148,163,184,.12)', color: 'var(--text-primary)' }}
                      >
                        Ana Paula, seu retorno ficou programado para daqui a 30 dias. Te lembro
                        aqui no WhatsApp quando estiver perto. Cuide-se!
                      </div>
                      <article
                        className="moto-summary-pop rounded-2xl border px-5 py-4"
                        style={{ borderColor: 'rgba(34,211,238,.35)', background: 'rgba(6,182,212,.08)' }}
                      >
                        <p className="font-extrabold text-text-primary">Retorno agendado</p>
                        <p className="mt-1 text-sm text-text-secondary">
                          A clínica define o prazo do retorno; o sistema cuida do agendamento e do
                          lembrete. Nenhum dado clínico trafega no WhatsApp.
                        </p>
                      </article>
                    </div>
                  )}
                  {cena >= 6 && (
                    <>
                      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                        {[
                          ['Ocupação da agenda', '92%'],
                          ['Faltas na semana', '2'],
                          ['Vagas reaproveitadas', '5'],
                          ['Retornos agendados', '18'],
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
                          Ocupação por profissional
                        </p>
                        <div className="mt-3 grid gap-2">
                          {[
                            ['Dra. Camila', 92],
                            ['Dr. Rafael', 84],
                            ['Dra. Juliana', 77],
                          ].map(([nome, valor]) => (
                            <div key={nome as string} className="grid grid-cols-[96px_1fr] items-center gap-2 text-xs">
                              <span className="text-text-secondary">{nome as string}</span>
                              <span className="h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(148,163,184,.16)' }}>
                                <span className="moto-temp-fill block h-full rounded-full" style={{ width: `${valor as number}%` }} />
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="mt-3 text-[11px] text-text-muted">
                          Painel com faltas, ocupação e receita por profissional — números ilustrativos.
                        </p>
                      </div>
                    </>
                  )}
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
              {etapaAtual === 4 ? 'A clínica, mensurável' : 'Uma agenda sem buracos'}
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
                  Do primeiro contato ao retorno: a paciente foi atendida fora do horário, a
                  presença foi confirmada, a vaga cancelada foi reaproveitada e ninguém precisou
                  caçar paciente por telefone.
                </p>
              )}
            </div>
          </aside>
        </div>

        <p className="mt-5 text-xs leading-5 text-text-muted">
          Nomes e números desta demonstração são ilustrativos. Na implantação real, o sistema usa
          a agenda e as regras da sua clínica, trabalha só com dados administrativos (nome,
          telefone, agendamento) em conformidade com a LGPD — nenhum dado clínico trafega no
          WhatsApp — e a equipe humana assume a conversa sempre que necessário.
        </p>
      </div>
    </div>
  )
}
