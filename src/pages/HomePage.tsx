import { useEffect, useRef } from 'react'
import { About } from '../components/About'
import { Button } from '../components/Button'
import { Contact } from '../components/Contact'
import { HomeCases } from '../components/HomeCases'
import { Methodology } from '../components/Methodology'
import { MotoCaseDemo } from '../components/MotoCaseDemo'
import { PorQueEu } from '../components/PorQueEu'
import { ProcessDiagnostic } from '../components/ProcessDiagnostic'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'

interface Particle {
  x: number
  y: number
  radius: number
  speedX: number
  speedY: number
  opacity: number
}

export function HomePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [badgeRef, isBadgeVisible] = useReveal<HTMLDivElement>()
  const [titleRef, isTitleVisible] = useReveal<HTMLHeadingElement>()
  const [descriptionRef, isDescriptionVisible] = useReveal<HTMLParagraphElement>()
  const [actionsRef, areActionsVisible] = useReveal<HTMLDivElement>()
  const [statsRef, areStatsVisible] = useReveal<HTMLDivElement>()
  const { hero } = siteContent

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frameId = 0
    let particles: Particle[] = []
    let isVisible = false

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * ratio
      canvas.height = rect.height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      const count = rect.width < 640 ? 24 : 36
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        radius: Math.random() * 1.4 + 0.6,
        speedX: (Math.random() - 0.5) * 0.12,
        speedY: (Math.random() - 0.5) * 0.12,
        opacity: Math.random() * 0.35 + 0.15,
      }))
    }

    const draw = () => {
      if (!isVisible) return
      const rect = canvas.getBoundingClientRect()
      context.clearRect(0, 0, rect.width, rect.height)

      for (const particle of particles) {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < -4) particle.x = rect.width + 4
        if (particle.x > rect.width + 4) particle.x = -4
        if (particle.y < -4) particle.y = rect.height + 4
        if (particle.y > rect.height + 4) particle.y = -4

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius * 4, 0, Math.PI * 2)
        context.fillStyle = `rgba(96, 165, 250, ${particle.opacity * 0.12})`
        context.fill()

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(96, 165, 250, ${particle.opacity})`
        context.fill()
      }

      frameId = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (isVisible) return
      isVisible = true
      resize()
      draw()
    }

    const stop = () => {
      isVisible = false
      window.cancelAnimationFrame(frameId)
      frameId = 0
      const rect = canvas.getBoundingClientRect()
      context.clearRect(0, 0, rect.width, rect.height)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) start()
        else stop()
      },
      { threshold: 0.1 },
    )

    observer.observe(canvas)
    window.addEventListener('resize', resize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <>
      <section className="hero-section min-h-[calc(100vh-4rem)]">
        <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />

        <div className="hero-content">
          <div
            ref={badgeRef}
            data-delay="0"
            className={`hero-badge reveal ${isBadgeVisible ? 'visible' : ''}`}
          >
            <span className="badge-dot" aria-hidden="true" />
            Automação e IA · Saquarema e Região dos Lagos
          </div>

          <h1
            ref={titleRef}
            data-delay="0"
            className={`hero-title ${isTitleVisible ? 'visible' : ''}`}
          >
            {hero.headlineLines.map((line, index) => (
              <span className="reveal-line" key={line}>
                <span className={index === hero.headlineLines.length - 1 ? 'gradient-text' : ''}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={descriptionRef}
            data-delay="100"
            className={`hero-subtitle reveal ${isDescriptionVisible ? 'visible' : ''}`}
          >
            {hero.subheadline}
          </p>

          {hero.dores && hero.dores.length > 0 && (
            <ul
              className="flex flex-wrap justify-center gap-2 list-none p-0 m-0 mb-9"
              aria-label="Problemas frequentes nas empresas da região"
            >
              {hero.dores.map((dor) => (
                <li
                  key={dor}
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold text-text-secondary"
                  style={{
                    borderColor: 'rgba(248,113,113,.28)',
                    background: 'rgba(248,113,113,.07)',
                  }}
                >
                  <span aria-hidden="true" className="text-red-400 font-black">×</span>
                  {dor}
                </li>
              ))}
            </ul>
          )}

          <div
            ref={actionsRef}
            data-delay="200"
            className={`hero-actions reveal-scale ${areActionsVisible ? 'visible' : ''}`}
          >
            <Button asChild magnetic>
              <a href={hero.ctaPrimary.href} target="_blank" rel="noopener noreferrer">
                {hero.ctaPrimary.label}
              </a>
            </Button>
            <Button asChild variant="outline" magnetic>
              <a href={hero.ctaSecondary.href}>{hero.ctaSecondary.label}</a>
            </Button>
          </div>

          {hero.stats && hero.stats.length > 0 && (
            <div
              ref={statsRef}
              data-delay="300"
              className={`hero-stats reveal ${areStatsVisible ? 'visible' : ''}`}
            >
              {hero.stats.map((stat, index) => (
                <div className="hero-stat-group" key={stat.label}>
                  {index > 0 && <span className="hero-stat-divider" aria-hidden="true" />}
                  <div className="hero-stat">
                    <span className="hero-stat-number">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <About />
      <HomeCases />
      <MotoCaseDemo />
      <Methodology />
      <ProcessDiagnostic />
      <PorQueEu />
      <Contact />
    </>
  )
}