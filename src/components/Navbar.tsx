import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { siteContent } from '../data/site'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  // Fecha o menu mobile em qualquer troca de rota (inclusive voltar/avançar do navegador)
  const [lastPathname, setLastPathname] = useState(location.pathname)
  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'text-text-primary after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-blue-400'
        : 'text-text-secondary hover:text-text-primary'
    }`

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 h-16 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-border bg-bg-deep/85 backdrop-blur-xl'
          : 'border-transparent bg-bg-deep/60 backdrop-blur-sm'
      }`}
    >
      <nav
        className="mx-auto flex h-full max-w-7xl items-center justify-between px-6"
        aria-label="Navegação principal"
      >
        <NavLink
          to="/"
          className="flex items-center text-xl font-bold text-text-primary"
          aria-label="Gabriel Pradyumna - Home"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-blue-400">GP</span>
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/solucoes" className={navLinkClass}>
            Soluções
          </NavLink>
          <NavLink to="/projetos" className={navLinkClass}>
            Projetos
          </NavLink>
          <NavLink to="/#processo" className={navLinkClass}>
            Processo
          </NavLink>
          <NavLink to="/#sobre" className={navLinkClass}>
            Sobre
          </NavLink>
        </div>

        <a
          href={siteContent.hero.ctaPrimary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 md:inline-flex"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h.01" />
            <path d="M12 10h.01" />
            <path d="M16 10h.01" />
          </svg>
          WhatsApp
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-primary transition-colors hover:border-border-hover hover:bg-bg-card md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`absolute top-16 right-0 left-0 border-b border-border bg-bg-deep px-6 transition-all duration-300 md:hidden ${
          isMenuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 py-4">
          <NavLink to="/" end className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/solucoes"
            className={navLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            Soluções
          </NavLink>
          <NavLink
            to="/projetos"
            className={navLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            Projetos
          </NavLink>
          <NavLink
            to="/#processo"
            className={navLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            Processo
          </NavLink>
          <NavLink
            to="/#sobre"
            className={navLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            Sobre
          </NavLink>
          <a
            href={siteContent.hero.ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-3 font-semibold text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
