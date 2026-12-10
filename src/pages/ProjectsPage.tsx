import { useEffect } from 'react'

export function ProjectsPage() {
  useEffect(() => {
    if (!window.location.hash) return

    const frameId = window.requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [])

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-16 bg-bg-deep">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-mono font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            Casos Reais
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-sans tracking-tight text-text-primary">
            Projetos entregues
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            9 casos reais de automação WhatsApp, agentes IA com memória, gestão de processos e engenharia avançada.
          </p>
        </header>

        <section aria-label="Lista de projetos">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { id: 'hub-entidades', title: 'Hub Entidades', category: 'Gestão e Processos', status: 'Em produção' },
              { id: 'corretora-whatsapp', title: 'Corretora WhatsApp', category: 'Automação WhatsApp', status: 'Em produção' },
              { id: 'consignado-whatsapp', title: 'Consignado WhatsApp', category: 'Crédito e Dados', status: 'Em produção' },
              { id: 'brokerai', title: 'brokerAI', category: 'Gestão e Processos', status: 'Planejamento avançado' },
              { id: 'finagent', title: 'FinAgent', category: 'Engenharia Avançada', status: 'Em uso interno' },
              { id: 'bancaemdia', title: 'bancaemdia-api', category: 'Engenharia Avançada', status: 'Em produção' },
              { id: 'wager', title: 'wager', category: 'Engenharia Avançada', status: 'Em uso interno' },
              { id: 'investiga-ai', title: 'investiga_ai', category: 'Crédito e Dados', status: 'Em produção' },
              { id: 'ong-heliopolis', title: 'ONG Heliópolis', category: 'Gestão e Processos', status: 'Em produção' },
            ].map((p) => (
              <article
                key={p.id}
                id={`case-${p.id}`}
                className="bg-bg-card border border-border rounded-xl p-6 hover:border-border-hover hover:bg-bg-card-hover transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="px-2 py-1 text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded">
                    {p.category}
                  </span>
                  <span className="px-2 py-1 text-xs font-mono font-medium text-green-400 bg-green-500/10 border border-green-500/20 rounded">
                    {p.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{p.title}</h3>
                <p className="text-text-secondary text-sm mb-4">Detalhes do case em desenvolvimento...</p>
                <a
                  href={`/projetos#case-${p.id}`}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Ver detalhes →
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}