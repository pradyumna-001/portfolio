import { useReveal } from '../hooks/useReveal'
import { siteContent, type Pilar } from '../data/site'

interface PilarCardProps {
  pilar: Pilar
  index: number
}

function PilarIcon({ name }: { name: string }) {
  if (name === 'brain') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.2A3.5 3.5 0 0 0 7.5 14.8V16a3 3 0 0 0 5.5 1.7V6.5a2 2 0 0 0-3.5-1.3" />
        <path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v.2a3.5 3.5 0 0 1-1.5 6.6V16a3 3 0 0 1-5.5 1.7V6.5a2 2 0 0 1 3.5-1.3" />
        <path d="M9 10h6M9 14h6" />
      </svg>
    )
  }

  if (name === 'alert-triangle') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10.3 3.7 2.5 17.2A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.8L13.7 3.7a1.9 1.9 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
    )
  }

  if (name === 'arrow-up-right') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z" />
    </svg>
  )
}

function PilarCard({ pilar, index }: PilarCardProps) {
  const [cardRef, isCardVisible] = useReveal<HTMLElement>()
  const delay = index * 100

  return (
    <article
      ref={cardRef}
      data-delay={delay}
      className={`methodology-pillar reveal-left ${isCardVisible ? 'visible' : ''}`}
    >
      <span className="methodology-number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="methodology-content">
        <h3 className="gradient-text">{pilar.titulo}</h3>
        <p>{pilar.descricao}</p>
      </div>

      <div className="methodology-visual" aria-hidden="true">
        <div className="orbit-ring">
          <span className="orbit-dot" />
          <span className="orbit-icon">
            <PilarIcon name={pilar.icone} />
          </span>
        </div>
      </div>
    </article>
  )
}

export function Methodology() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()
  const { pilares } = siteContent.metodologia

  return (
    <section className="methodology-section py-20 bg-bg-base border-y border-border" aria-labelledby="methodology-title">
      <div className="max-w-7xl mx-auto px-6">
        <header
          ref={headerRef}
          className={`text-center mb-16 reveal ${isHeaderVisible ? 'visible' : ''}`}
        >
          <span className="section-tag">Como penso</span>
          <h2 id="methodology-title" className="section-title">
            Automações que <span className="gradient-text">aprendem</span> com cada interação
          </h2>
        </header>

        <div className="methodology-grid">
          {pilares.map((pilar, index) => (
            <PilarCard key={pilar.id} pilar={pilar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
