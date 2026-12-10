import type { ProjectCase } from '../data/projects'

export interface ProjectCardProps {
  project: ProjectCase
  isLarge?: boolean
}

export function ProjectCard({ project, isLarge = false }: ProjectCardProps) {
  return (
    <article
      id={`case-${project.id}`}
      className={`bento-card case-card ${isLarge ? 'bento-large' : ''}`}
    >
      <div className="case-card-header">
        <div className="case-card-tags">
          <span className="bento-card-tag">{project.categoria}</span>
          <span className="case-status">{project.status}</span>
        </div>
        <p className="case-client">{project.cliente}</p>
      </div>

      <h2 className="bento-card-title">{project.titulo}</h2>
      <p className="case-context">{project.contexto}</p>

      <dl className="bento-card-content">
        <div>
          <dt>Problema</dt>
          <dd>{project.problema}</dd>
        </div>
        <div>
          <dt>Solução</dt>
          <dd>{project.solucao}</dd>
        </div>
      </dl>

      <div className="dash-kpis" aria-label="Métricas do projeto">
        {project.metricas.map((metrica) => (
          <div className="dash-kpi" key={`${project.id}-${metrica.label}`}>
            <strong>{metrica.value}</strong>
            <span>{metrica.label}</span>
          </div>
        ))}
      </div>

      <div className="comparison" aria-label="Comparação antes e depois">
        <div className="comparison-column comparison-before">
          <h3>Antes</h3>
          <ul>
            {project.antes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="comparison-column comparison-after">
          <h3>Depois</h3>
          <ul>
            {project.depois.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="bento-card-result">
        <span>Resultado</span>
        {project.resultado}
      </p>

      {project.destaqueTecnico && (
        <p className="case-highlight">
          <span>Detalhe técnico</span>
          {project.destaqueTecnico}
        </p>
      )}

      <div className="case-stack" aria-label="Tecnologias utilizadas">
        {project.stack.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      {(project.linkDemo || project.linkGithub) && (
        <div className="case-links">
          {project.linkDemo && (
            <a href={project.linkDemo} target="_blank" rel="noreferrer">
              Ver demonstração
              <span aria-hidden="true">→</span>
            </a>
          )}
          {project.linkGithub && (
            <a href={project.linkGithub} target="_blank" rel="noreferrer">
              Ver código
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}
