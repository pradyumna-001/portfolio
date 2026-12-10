import { useEffect, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCaseCard } from '../components/ProjectCaseCard'
import { projects } from '../data/projects'

const SITE_URL = 'https://pradyumna-001.github.io/portfolio'
const PROJECTS_URL = `${SITE_URL}/projetos`
const PROJECTS_IMAGE_URL = `${SITE_URL}/og-projects.png`

interface SeoMeta {
  name?: string
  property?: string
  content: string
}

function setMetaTag(meta: SeoMeta) {
  const attribute = meta.name ? 'name' : 'property'
  const key = meta.name ?? meta.property
  if (!key) return

  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', meta.content)
}

export function ProjectsPage() {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? '')
  const [openStackId, setOpenStackId] = useState<string | null>(null)

  useEffect(() => {
    const previousTitle = document.title
    const previousDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content
    const metaTags: SeoMeta[] = [
      { name: 'description', content: '9 casos reais de automação WhatsApp, agentes IA com memória, gestão de processos e engenharia avançada.' },
      { property: 'og:title', content: 'Casos Reais — Gabriel Pradyumna' },
      { property: 'og:description', content: '9 casos reais de automação WhatsApp, agentes IA com memória, gestão de processos e engenharia avançada.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: PROJECTS_URL },
      { property: 'og:image', content: PROJECTS_IMAGE_URL },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Casos Reais — Gabriel Pradyumna' },
      { name: 'twitter:description', content: '9 casos reais de automação WhatsApp, agentes IA com memória, gestão de processos e engenharia avançada.' },
      { name: 'twitter:image', content: PROJECTS_IMAGE_URL },
    ]
    const previousMetaTags = metaTags.map((meta) => {
      const attribute = meta.name ? 'name' : 'property'
      const key = meta.name ?? meta.property
      const element = key
        ? document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
        : null
      return { meta, element, content: element?.getAttribute('content') }
    })
    const previousCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href

    document.title = 'Casos Reais — Gabriel Pradyumna'
    metaTags.forEach(setMetaTag)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = PROJECTS_URL

    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Portfólio de Projetos — Gabriel Pradyumna',
      description: '9 casos reais de consultoria IA/Automação',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.titulo.split(' — ')[0],
        description: project.resultado,
        url: `${PROJECTS_URL}#case-${project.id}`,
      })),
    }

    const jsonLd = document.createElement('script')
    jsonLd.type = 'application/ld+json'
    jsonLd.dataset.projectsItemList = 'true'
    jsonLd.textContent = JSON.stringify(itemList)
    document.head.appendChild(jsonLd)

    return () => {
      document.title = previousTitle
      const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (description && previousDescription) {
        description.content = previousDescription
      }
      previousMetaTags.forEach(({ meta, element, content }) => {
        if (element) {
          if (content !== null && content !== undefined) element.setAttribute('content', content)
        } else {
          const attribute = meta.name ? 'name' : 'property'
          const key = meta.name ?? meta.property
          if (key) document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove()
        }
      })
      if (canonical) {
        if (previousCanonical) canonical.href = previousCanonical
        else canonical.remove()
      }
      document.head.querySelector('script[data-projects-item-list="true"]')?.remove()
    }
  }, [])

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
        <h2>Casos deste portfólio</h2>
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
          <h1 id="projects-title" className="section-title">Casos Reais</h1>
          <p className="section-subtitle">
            9 casos reais de automação WhatsApp, gestão de processos, crédito e engenharia avançada.
          </p>
        </header>

        <details className="toc-mobile lg:hidden">
          <summary>Índice de casos</summary>
          {renderLinks('toc-mobile-links')}
        </details>

        <div className="projects-layout">
          <div className="projects-main" aria-labelledby="projects-title">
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
          </div>

          <aside className="toc-sidebar hidden lg:block" aria-label="Índice de casos">
            {renderLinks('toc-sidebar-nav')}
          </aside>
        </div>
      </div>
    </div>
  )
}