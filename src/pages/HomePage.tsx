import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { useReveal } from '../hooks/useReveal'

export function HomePage() {
  const [titleRef, isTitleVisible] = useReveal<HTMLHeadingElement>()
  const [descriptionRef, isDescriptionVisible] = useReveal<HTMLParagraphElement>()
  const [actionsRef, areActionsVisible] = useReveal<HTMLDivElement>()

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 bg-bg-deep">
      <div className="max-w-4xl w-full text-center space-y-8">
        <h1
          ref={titleRef}
          data-delay="0"
          className={`reveal text-4xl md:text-6xl lg:text-7xl font-bold font-sans tracking-tight text-text-primary ${isTitleVisible ? 'visible' : ''}`}
        >
          Automação e IA para <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">pequenos negócios</span>
        </h1>
        <p
          ref={descriptionRef}
          data-delay="100"
          className={`reveal text-lg md:text-xl text-text-secondary max-w-2xl mx-auto ${isDescriptionVisible ? 'visible' : ''}`}
        >
          Automações no WhatsApp, agentes que aprendem com cada interação, sistemas que evoluem sozinhos.
          Consultoria para corretoras, advogados e comércio local.
        </p>
        <div
          ref={actionsRef}
          data-delay="200"
          className={`reveal-scale flex flex-col sm:flex-row items-center justify-center gap-4 ${areActionsVisible ? 'visible' : ''}`}
        >
          <Button asChild magnetic>
            <a
              href="https://wa.me/5511999999999?text=Olá,%20vim%20pelo%20site.%20Quero%20conversar%20sobre%20automação."
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/></svg>
              Falar no WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" magnetic>
            <Link to="/projetos">Ver projetos</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}