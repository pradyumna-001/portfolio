import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

interface ProjectCardProps {
  project: {
    id: string
    title: string
    category: string
    status: string
  }
  delay: number
}

export function ProjectCard({ project, delay }: ProjectCardProps) {
  const [revealRef, isVisible] = useReveal<HTMLElement>()

  return (
    <article
      ref={revealRef}
      id={`case-${project.id}`}
      data-delay={delay}
      className={`reveal-scale bg-bg-card border border-border rounded-xl p-6 hover:border-border-hover hover:bg-bg-card-hover transition-all duration-300 ${isVisible ? 'visible' : ''}`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className="px-2 py-1 text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded">
          {project.category}
        </span>
        <span className="px-2 py-1 text-xs font-mono font-medium text-green-400 bg-green-500/10 border border-green-500/20 rounded">
          {project.status}
        </span>
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">{project.title}</h3>
      <p className="text-text-secondary text-sm mb-4">Detalhes do case em desenvolvimento...</p>
      <Link
        to={`/projetos#case-${project.id}`}
        className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
      >
        Ver detalhes →
      </Link>
    </article>
  )
}
