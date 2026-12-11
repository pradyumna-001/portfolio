import { useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

export function About() {
  const [photoRef, isPhotoVisible] = useReveal<HTMLDivElement>()
  const [textRef, isTextVisible] = useReveal<HTMLDivElement>()
  const { sobre } = siteContent
  const [fotoDisponivel, setFotoDisponivel] = useState(true)
  // Para publicar a foto, basta enviar o arquivo como public/gabriel.jpg
  // nesta branch. Enquanto ele não existir, o placeholder abaixo é exibido.
  const fotoSrc = `${import.meta.env.BASE_URL}gabriel.jpg`

  return (
    <section id="sobre" className="py-20 border-y border-border scroll-mt-20" style={{ background: '#0a0f1e' }}>
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-[.85fr_1.15fr] items-center">
        <div
          ref={photoRef}
          className={`relative reveal-left ${isPhotoVisible ? 'visible' : ''}`}
        >
          <div
            className="relative overflow-hidden rounded-3xl border"
            style={{
              borderColor: 'rgba(96,165,250,.28)',
              boxShadow: '0 30px 80px rgba(0,0,0,.45), 0 0 80px rgba(59,130,246,.12)',
            }}
          >
            {fotoDisponivel ? (
              <img
                src={fotoSrc}
                alt="Gabriel Pradyumna, engenheiro de software de Saquarema"
                className="block w-full object-cover"
                style={{ aspectRatio: '4 / 5', objectPosition: '50% 28%' }}
                loading="lazy"
                onError={() => setFotoDisponivel(false)}
              />
            ) : (
              <div
                className="flex w-full flex-col items-center justify-center gap-4 px-8 text-center"
                style={{
                  aspectRatio: '4 / 5',
                  background:
                    'radial-gradient(circle at 50% 32%, rgba(59,130,246,.35), transparent 55%), linear-gradient(160deg, #111827, #030712)',
                }}
                role="img"
                aria-label="Espaço reservado para a foto de Gabriel Pradyumna"
              >
                <span
                  aria-hidden="true"
                  className="flex h-28 w-28 items-center justify-center rounded-full font-mono text-4xl font-black text-white"
                  style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)' }}
                >
                  GP
                </span>
                <span className="text-sm font-semibold text-slate-300">
                  Foto de apresentação
                </span>
                <span className="font-mono text-xs text-slate-500">
                  public/gabriel.jpg
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-40"
              style={{
                background:
                  'linear-gradient(to top, rgba(3,7,18,.92), rgba(3,7,18,0))',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xl font-extrabold text-white">{sobre.nome}</p>
              <p className="mt-1 text-sm text-slate-300">{sobre.cargo}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3.5 py-2 text-[13px] font-semibold text-cyan-100">
                <span aria-hidden="true">▶</span>
                Vídeo de apresentação · 90s, gravado em Saquarema
              </p>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="absolute -right-3 -top-3 rounded-full px-4 py-2 font-mono text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)' }}
          >
            Atendimento presencial
          </span>
        </div>

        <div ref={textRef} className={`reveal ${isTextVisible ? 'visible' : ''}`}>
          <span className="section-tag">Quem vai construir seu sistema</span>
          <h2 className="section-title">
            Experiência técnica, <span className="gradient-text">atendimento local.</span>
          </h2>

          <div className="mt-6 grid gap-4">
            {sobre.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="text-base md:text-lg leading-8 text-text-secondary">
                {paragrafo}
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            {sobre.credenciais.map((item) => (
              <div
                key={item.rotulo}
                className="rounded-2xl border border-border bg-bg-surface/70 p-4 text-center"
              >
                <dd className="font-mono text-2xl font-black text-text-primary">{item.valor}</dd>
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[.08em] text-text-muted">
                  {item.rotulo}
                </dt>
              </div>
            ))}
          </dl>

          <p className="mt-7 text-sm text-text-muted">
            Experiência em ambientes ligados a{' '}
            <span className="font-semibold text-text-secondary">
              {sobre.experiencia.join(' · ')}
            </span>
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3 list-none p-0">
            {sobre.principios.map((principio) => (
              <li
                key={principio.titulo}
                className="rounded-2xl border p-4"
                style={{
                  borderColor: 'rgba(148,163,184,.14)',
                  background: 'rgba(15,23,42,.55)',
                }}
              >
                <h3 className="font-bold text-text-primary">{principio.titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {principio.descricao}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild magnetic>
              <a href="#diagnostico">Pedir diagnóstico gratuito</a>
            </Button>
            <Button asChild variant="outline" magnetic>
              <a href="#processo">Ver como funciona</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
