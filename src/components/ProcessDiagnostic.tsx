import { useMemo, useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

const gargalos = [
  'Demora para responder no WhatsApp',
  'Agendamento e confirmações manuais',
  'Cobrança e lembretes na mão',
  'Informações espalhadas em planilhas',
  'Tarefas repetitivas da equipe',
  'Perda de clientes fora do horário comercial',
]

export function ProcessDiagnostic() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const { etapas, diagnostico } = siteContent.processo
  const [etapaAtiva, setEtapaAtiva] = useState(0)
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [selecionados, setSelecionados] = useState<string[]>([])
  const etapa = etapas[etapaAtiva] ?? etapas[0]!

  const whatsappHref = useMemo(() => {
    const linhas = [
      'Oi Gabriel, quero o diagnóstico gratuito para minha empresa.',
      nome.trim() ? `Meu nome é ${nome.trim()}.` : '',
      empresa.trim() ? `Empresa: ${empresa.trim()}.` : '',
      selecionados.length
        ? `Hoje meus principais gargalos são: ${selecionados.join('; ')}.`
        : '',
    ].filter(Boolean)
    return `https://wa.me/${siteContent.contato.whatsappNumber}?text=${encodeURIComponent(linhas.join(' '))}`
  }, [empresa, nome, selecionados])

  const alternarGargalo = (gargalo: string) => {
    setSelecionados((atuais) =>
      atuais.includes(gargalo)
        ? atuais.filter((item) => item !== gargalo)
        : [...atuais, gargalo],
    )
  }

  return (
    <section id="processo" className="py-20 border-y border-border" style={{ background: '#0a0f1e' }}>
      <div className="max-w-7xl mx-auto px-6">
        <header
          ref={headerRef}
          className={`text-center mb-14 reveal ${isHeaderVisible ? 'visible' : ''}`}
        >
          <span className="section-tag">Como funciona</span>
          <h2 className="section-title">
            Software sob medida, <span className="gradient-text">sem comprar no escuro</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Eu não vendo um robô pronto nem um pacote fechado. Construo sistemas
            personalizados para o jeito que a sua empresa já trabalha — e você só
            avança quando enxergar valor na etapa anterior.
          </p>
        </header>

        <div
          ref={panelRef}
          className={`reveal ${isPanelVisible ? 'visible' : ''}`}
        >
          <ol className="grid gap-3 md:grid-cols-5 list-none p-0 m-0" aria-label="Etapas do processo">
            {etapas.map((item, index) => {
              const ativa = index === etapaAtiva
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setEtapaAtiva(index)}
                    aria-pressed={ativa}
                    className="w-full h-full text-left rounded-2xl border p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{
                      borderColor: ativa ? 'rgba(34,211,238,.55)' : 'rgba(148,163,184,.14)',
                      background: ativa
                        ? 'linear-gradient(145deg, rgba(59,130,246,.20), rgba(6,182,212,.10))'
                        : 'rgba(15,23,42,.55)',
                      boxShadow: ativa ? '0 18px 50px rgba(2,6,23,.35)' : 'none',
                      transform: ativa ? 'translateY(-4px)' : 'none',
                    }}
                  >
                    <span className="font-mono text-3xl font-black" style={{ color: ativa ? '#22d3ee' : 'rgba(59,130,246,.35)' }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="block mt-4 font-bold text-text-primary leading-snug">
                      {item.titulo}
                    </span>
                    <span className="block mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.resumo}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <article
            key={etapa.id}
            className="mt-4 rounded-2xl border p-6 md:p-10 grid gap-8 lg:grid-cols-[1.35fr_.65fr]"
            style={{
              borderColor: 'rgba(96,165,250,.22)',
              background:
                'radial-gradient(circle at 15% 0%, rgba(59,130,246,.16), transparent 42%), rgba(17,24,39,.92)',
            }}
            aria-live="polite"
          >
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
                Etapa {String(etapaAtiva + 1).padStart(2, '0')} de {String(etapas.length).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary">
                {etapa.titulo}
              </h3>
              <p className="mt-4 text-base md:text-lg leading-8 text-text-secondary">
                {etapa.descricao}
              </p>
              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  disabled={etapaAtiva === 0}
                  onClick={() => setEtapaAtiva((atual) => Math.max(0, atual - 1))}
                  className="rounded-lg border border-border-hover px-4 py-2.5 text-sm font-semibold text-text-primary disabled:opacity-35"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  disabled={etapaAtiva === etapas.length - 1}
                  onClick={() => setEtapaAtiva((atual) => Math.min(etapas.length - 1, atual + 1))}
                  className="rounded-lg border border-border-hover px-4 py-2.5 text-sm font-semibold text-text-primary disabled:opacity-35"
                >
                  Próxima etapa →
                </button>
              </div>
            </div>

            <dl className="grid content-start gap-4">
              <div className="rounded-xl border border-border bg-bg-deep/50 p-5">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[.12em] text-text-muted">
                  Você recebe
                </dt>
                <dd className="mt-2 text-text-primary font-semibold leading-relaxed">
                  {etapa.entrega}
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-bg-deep/50 p-5">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[.12em] text-text-muted">
                  Tempo
                </dt>
                <dd className="mt-2 text-text-primary font-semibold leading-relaxed">
                  {etapa.tempo}
                </dd>
              </div>
              <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/5 p-5">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[.12em] text-cyan-300">
                  Risco para você
                </dt>
                <dd className="mt-2 text-text-secondary leading-relaxed">
                  Baixo: você valida cada etapa antes de investir na próxima.
                </dd>
              </div>
            </dl>
          </article>
        </div>

        <div
          id="diagnostico"
          className="mt-16 grid gap-10 lg:grid-cols-2 rounded-3xl border p-6 md:p-10 scroll-mt-24"
          style={{
            borderColor: 'rgba(34,211,238,.28)',
            background:
              'radial-gradient(circle at 90% 0%, rgba(6,182,212,.18), transparent 40%), linear-gradient(145deg, rgba(15,23,42,.96), rgba(3,7,18,.96))',
            boxShadow: '0 30px 80px rgba(0,0,0,.35)',
          }}
        >
          <div>
            <span className="section-tag">Diagnóstico gratuito</span>
            <h3 className="text-3xl md:text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-text-primary">
              Descubra onde o atendimento da sua empresa pode{' '}
              <span className="gradient-text">ganhar tempo</span>
            </h3>
            <p className="mt-5 leading-8 text-text-secondary">
              Em muitas empresas, o gargalo não é falta de cliente: é a demora
              no atendimento, as tarefas repetitivas e as informações espalhadas. No
              diagnóstico, identifico onde automação e IA realmente fariam
              diferença — e onde não fariam.
            </p>
            <ul className="mt-7 grid gap-3 list-none p-0">
              {diagnostico.beneficios.map((beneficio) => (
                <li key={beneficio} className="flex gap-3 text-text-secondary leading-relaxed">
                  <span aria-hidden="true" className="mt-0.5 text-cyan-300 font-black">✓</span>
                  <span>{beneficio}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm leading-6 text-text-muted">{diagnostico.publico}</p>
          </div>

          <form
            className="rounded-2xl border border-border bg-bg-deep/60 p-6"
            onSubmit={(event) => event.preventDefault()}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-cyan-300">
              Comece em menos de 1 minuto
            </p>
            <h4 className="mt-2 text-2xl font-extrabold text-text-primary">
              Quais gargalos você reconhece hoje?
            </h4>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-text-secondary">
                Seu nome
                <input
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  placeholder="Como posso te chamar?"
                  className="rounded-lg border border-border bg-bg-surface px-4 py-3 text-text-primary outline-none focus:border-cyan-400"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-text-secondary">
                Empresa
                <input
                  value={empresa}
                  onChange={(event) => setEmpresa(event.target.value)}
                  placeholder="Nome do negócio"
                  className="rounded-lg border border-border bg-bg-surface px-4 py-3 text-text-primary outline-none focus:border-cyan-400"
                />
              </label>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-text-secondary">
                Selecione os principais problemas
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {gargalos.map((gargalo) => {
                  const ativo = selecionados.includes(gargalo)
                  return (
                    <button
                      key={gargalo}
                      type="button"
                      aria-pressed={ativo}
                      onClick={() => alternarGargalo(gargalo)}
                      className="rounded-full border px-3.5 py-2 text-left text-[13px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      style={{
                        borderColor: ativo ? 'rgba(34,211,238,.65)' : 'rgba(148,163,184,.22)',
                        background: ativo ? 'rgba(6,182,212,.16)' : 'rgba(148,163,184,.05)',
                        color: ativo ? '#a5f3fc' : 'var(--text-secondary)',
                      }}
                    >
                      {ativo ? '✓ ' : ''}{gargalo}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-7">
              <Button asChild magnetic fullWidth>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  Quero meu diagnóstico gratuito →
                </a>
              </Button>
            </div>
            <p className="mt-4 text-center text-[13px] leading-5 text-text-muted">
              Presencial em Saquarema ou por videochamada. Vagas limitadas por mês
              para manter a qualidade de cada análise.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
