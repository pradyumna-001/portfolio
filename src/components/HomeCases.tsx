import { Link } from 'react-router-dom'
import { homeCases, type HomeCase } from '../data/homeCases'
import { useReveal } from '../hooks/useReveal'

interface HomeCaseCardProps {
  caseItem: HomeCase
  delay: number
}

function HomeCaseCard({ caseItem, delay }: HomeCaseCardProps) {
  const [cardRef, isCardVisible] = useReveal<HTMLElement>()

  return (
    <article
      ref={cardRef}
      data-delay={delay}
      className={`bento-card reveal-scale ${isCardVisible ? 'visible' : ''}`}
    >
      <span className="bento-card-tag">{caseItem.tag}</span>

      <h3 className="bento-card-title">{caseItem.titulo}</h3>

      <dl className="bento-card-content">
        <div>
          <dt>Problema</dt>
          <dd className="truncate" title={caseItem.problema}>
            {caseItem.problema}
          </dd>
        </div>
        <div>
          <dt>Solução</dt>
          <dd className="truncate" title={caseItem.solucao}>
            {caseItem.solucao}
          </dd>
        </div>
      </dl>

      <p className="bento-card-result">
        <span>Resultado</span>
        {caseItem.resultado}
      </p>

      <Link
        to={`/projetos#case-${caseItem.projetoId}`}
        className="bento-card-link"
        aria-label={`Ver detalhes de ${caseItem.titulo}`}
      >
        Ver detalhes
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}

export function HomeCases() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()

  return (
    <section className="home-cases py-20 border-y border-border" aria-labelledby="home-cases-title">
      <div className="max-w-7xl mx-auto px-6">
        <header
          ref={headerRef}
          className={`text-center mb-16 reveal ${isHeaderVisible ? 'visible' : ''}`}
        >
          <span className="section-tag">Casos Reais</span>
          <h2 id="home-cases-title" className="section-title">Problemas que resolvo</h2>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeCases.map((caseItem, index) => (
            <HomeCaseCard
              key={caseItem.id}
              caseItem={caseItem}
              delay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
