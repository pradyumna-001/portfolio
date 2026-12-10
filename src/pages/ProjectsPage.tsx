import { useEffect, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCaseCard } from '../components/ProjectCaseCard'
import { projects } from '../data/projects'

export function ProjectsPage() {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? '')
  const [openStackId, setOpenStackId] = useState<string | null>(null)

  useEffect(() => {
    const elements = projects
      .map((project) => document.getElementById(`case-${project.id}`))
      .filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveId(visible[0].target.id.replace('case-', ''))
        }
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    elements.forEach((element) => observer.observe(element))

    if (window.location.hash) {
      const frameId = window.requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({
          block: 'start',
          behavior: 'smooth',
        })
      })

      return () => {
        window.cancelAnimationFrame(frameId)
        observer.disconnect()
      }
    }

    return () => observer.disconnect()
  }, [])

  function handleTocClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    const hash = `#case-${id}`
    window.history.pushState(null, '', `/projetos${hash}`)
    setActiveId(id)
    document.getElementById(`case-${id}`)?.scrollIntoView({
      block: 'start',
      behavior: 'smooth',
    })
  }

  function renderLinks(className: string) {
    return (
      <nav className={className} aria-label="Índice de casos">
        <h3>Casos deste portfólio</h3>
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <a
                href={`#case-${project.id}`}
                className={activeId === project.id ? 'active' : undefined}
                aria-current={activeId === project.id ? 'true' : undefined}
                onClick={(event) => handleTocClick(event, project.id)}
              >
                {project.titulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-6 py-16 bg-bg-deep">
      <div className="max-w-7xl mx-auto">
        <header className="projects-header mb-12">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Casos Reais</span>
          </nav>
          <h1 className="section-title">Casos Reais</h1>
          <p className="section-subtitle">
            9 casos reais de automação WhatsApp, gestão de processos, crédito e engenharia avançada.
          </p>
        </header>

        <details className="toc-mobile lg:hidden">
          <summary>Índice de casos</summary>
          {renderLinks('toc-mobile-links')}
        </details>

        <div className="projects-layout">
          <main className="projects-main">
            <div className="bento-grid">
              {projects.map((project, index) => (
                <ProjectCaseCard
                  key={project.id}
                  project={project}
                  isLarge={index < 2}
                  isStackOpen={openStackId === project.id}
                  onStackToggle={setOpenStackId}
                />
              ))}
            </div>
          </main>

          <aside className="toc-sidebar hidden lg:block" aria-label="Índice de casos">
            {renderLinks('toc-sidebar-nav')}
          </aside>
        </div>
      </div>
    </div>
  )
}