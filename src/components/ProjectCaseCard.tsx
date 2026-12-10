import { lazy, Suspense, useId, useState, type ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import type { ProjectCase } from '../data/projects'

const MiniGraphCanvas = lazy(() =>
  import('./MiniGraphCanvas').then((module) => ({ default: module.MiniGraphCanvas })),
)

export interface ProjectCaseCardProps {
  project: ProjectCase
  isLarge?: boolean
  isStackOpen?: boolean
  onStackToggle?: (id: string | null) => void
}

interface StackIconProps {
  category: 'Backend' | 'Frontend' | 'IA/ML' | 'Infra' | 'Banco de Dados'
}

function StackIcon({ category }: StackIconProps) {
  const icons: Record<StackIconProps['category'], ReactNode> = {
    Backend: (
      <>
        <rect x="4" y="5" width="16" height="6" rx="2" />
        <rect x="4" y="13" width="16" height="6" rx="2" />
        <circle cx="8" cy="8" r="1" />
        <circle cx="8" cy="16" r="1" />
      </>
    ),
    Frontend: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 8h18M7 14l3 3-3 3M12 20h5" />
      </>
    ),
    'IA/ML': (
      <>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
    Infra: (
      <>
        <path d="M6 17h12M8 13h8M10 9h4" />
        <rect x="4" y="5" width="16" height="16" rx="3" />
      </>
    ),
    'Banco de Dados': (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {icons[category]}
      </g>
    </svg>
  )
}

function getStackCategory(technology: string): StackIconProps['category'] {
  const normalized = technology.toLowerCase()
  if (/react|javascript|typescript|tailwind|frontend|vanilla/.test(normalized)) return 'Frontend'
  if (/postgres|supabase|redis|neo4j|pgvector|faiss|database|banco/.test(normalized)) return 'Banco de Dados'
  if (/docker|aws|gcp|ecs|terraform|cloud|infra|rabbit/.test(normalized)) return 'Infra'
  if (/langgraph|langchain|openai|nvidia|tavily|ocr|ia|ml|graphiti|nlp|rag/.test(normalized)) return 'IA/ML'
  return 'Backend'
}

export function ProjectCaseCard({
  project,
  isLarge = false,
  isStackOpen,
  onStackToggle,
}: ProjectCaseCardProps) {
  const [localOpen, setLocalOpen] = useState(false)
  const [cardRef, isVisible] = useReveal<HTMLElement>()
  const stackId = useId()
  const open = isStackOpen ?? localOpen

  function toggleStack() {
    if (onStackToggle) {
      onStackToggle(open ? null : project.id)
      return
    }
    setLocalOpen((current) => !current)
  }

  const statusClass = project.status === 'Em produção'
    ? 'status-production'
    : project.status === 'Em uso interno'
      ? 'status-internal'
      : 'status-planning'

  return (
    <article
      ref={cardRef}
      id={`case-${project.id}`}
      className={`bento-card case-card case-detail-card reveal-mount ${isLarge ? 'bento-large' : ''} ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="case-media" role="img" aria-label={`Visual ilustrativo do projeto ${project.titulo}`}>
        <div className="case-media-grid" aria-hidden="true" />
        <div className="case-media-orbit orbit-one" aria-hidden="true" />
        <div className="case-media-orbit orbit-two" aria-hidden="true" />
        <span className="case-media-mark" aria-hidden="true">
          {project.categoria === 'Automação WhatsApp' ? 'WA' : project.categoria === 'Engenharia Avançada' ? 'AI' : 'DX'}
        </span>
      </div>

      <header className="case-card-header">
        <div className="case-card-tags">
          <span className="section-tag case-category">{project.categoria}</span>
          <span className={`case-status ${statusClass}`}>{project.status}</span>
        </div>
        <p className="case-client">{project.cliente}</p>
      </header>

      <h2 className="bento-card-title case-detail-title">{project.titulo}</h2>

      <section className="case-context-section" aria-label="Contexto do projeto">
        <h3>Contexto</h3>
        <p className="case-context">{project.contexto}</p>
      </section>

      <dl className="bento-card-content case-detail-content">
        <div>
          <dt>Problema</dt>
          <dd>{project.problema}</dd>
        </div>
        <div>
          <dt>Solução</dt>
          <dd>{project.solucao}</dd>
        </div>
      </dl>

      <section className="comparison" aria-label="Comparação antes e depois">
        <div className="comparison-column comparison-before">
          <h3>Antes</h3>
          <ul>
            {project.antes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="comparison-arrow" aria-hidden="true">→</div>
        <div className="comparison-column comparison-after">
          <h3>Depois</h3>
          <ul>
            {project.depois.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="case-metrics" aria-labelledby={`metrics-${project.id}`}>
        <h3 id={`metrics-${project.id}`}>Métricas</h3>
        <div className="dash-kpis">
          {project.metricas.map((metrica, index) => (
            <div className="dash-kpi" key={`${project.id}-${metrica.label}`}>
              <strong className="gradient-text">{metrica.value}</strong>
              <span>{metrica.label}</span>
              <div className="dash-kpi-track" aria-hidden="true">
                <div
                  className="dash-kpi-progress"
                  style={{ width: `${Math.min(100, 38 + ((index + 1) * 14))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="case-solution" aria-label="Resultado e solução">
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
      </section>

      {(project.id === 'corretora-whatsapp' || project.id === 'brokerai') && (
        <Suspense fallback={<div className="mini-graph-loading" aria-label="Carregando memória em grafo" />}>
          <MiniGraphCanvas projectId={project.id} categoria={project.categoria} />
        </Suspense>
      )}

      <div className="case-stack-accordion">
        <h3 className="case-stack-heading">
          <button
            type="button"
            className="case-stack-trigger"
            aria-expanded={open}
            aria-controls={stackId}
            onClick={toggleStack}
          >
            <span>Ver stack técnico</span>
            <svg className="case-stack-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </h3>
        <div
          id={stackId}
          className={`case-stack-content ${open ? 'is-open' : ''}`}
          role="region"
          aria-label="Stack técnico"
          aria-hidden={!open}
        >
          <div className="case-stack">
            {project.stack.map((technology) => {
              const category = getStackCategory(technology)
              return (
                <span className="case-stack-chip" key={technology} title={category}>
                  <StackIcon category={category} />
                  <span>{technology}</span>
                </span>
              )
            })}
          </div>
        </div>
      </div>

      {(project.linkDemo || project.linkGithub) && (
        <div className="case-links">
          {project.linkDemo && (
            <a href={project.linkDemo} target="_blank" rel="noreferrer">
              Ver demonstração
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.linkGithub && (
            <a href={project.linkGithub} target="_blank" rel="noreferrer">
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}
