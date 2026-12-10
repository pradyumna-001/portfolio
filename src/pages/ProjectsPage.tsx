import { useReveal } from '../hooks/useReveal'
import { ProjectCard } from '../components/ProjectCard'

export function ProjectsPage() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLElement>()

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-16 bg-bg-deep">
      <div className="max-w-6xl mx-auto space-y-12">
        <header
          ref={headerRef}
          data-delay="0"
          className={`reveal text-center space-y-4 ${isHeaderVisible ? 'visible' : ''}`}
        >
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
            ].map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                delay={index * 80}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}