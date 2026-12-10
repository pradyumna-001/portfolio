import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { siteContent } from '../data/site'
import { useTheme } from '../hooks/useTheme'
import type { ResolvedTheme, Theme } from '../context/theme'

interface ThemeIconProps {
  theme: Theme
  resolvedTheme: ResolvedTheme
}

function ThemeIcon({ theme, resolvedTheme }: ThemeIconProps) {
  return (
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
      {theme === 'system' ? (
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </>
      ) : resolvedTheme === 'dark' ? (
        <path d="M12 3a9 9 0 1 0 9 9c0-.46-.03-.92-.1-1.36A7 7 0 0 1 12 3Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.42 1.42" />
          <path d="m17.65 17.65 1.42 1.42" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.35 17.65-1.42 1.42" />
          <path d="m19.07 4.93-1.42 1.42" />
        </>
      )}
    </svg>
  )
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, resolvedTheme, toggleTheme } = useTheme()
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
        menuToggleRef.current?.focus()
      }

      if (event.key === 'Tab' && isMenuOpen && mobileMenuRef.current) {
        const focusable = Array.from(
          mobileMenuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => !element.hasAttribute('disabled'))

        const first = focusable[0]
        const last = focusable.at(-1)
        if (!first || !last) return

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.requestAnimationFrame(() => {
      mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button')?.focus()
    })

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'text-text-primary after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-blue-400'
        : 'text-text-secondary hover:text-text-primary'
    }`

  const themeLabel =
    theme === 'system'
      ? 'Tema: sistema'
      : theme === 'dark'
        ? 'Tema: escuro'
        : 'Tema: claro'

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
          <NavLink to="/projetos" className={navLinkClass}>
            Projetos
          </NavLink>
        </div>

        <button
          ref={menuToggleRef}
          type="button"
          className="hidden h-10 w-10 items-center justify-center rounded-lg border border-border text-text-primary transition-colors hover:border-border-hover hover:bg-bg-card md:inline-flex"
          aria-label={`${themeLabel}. Alterar tema`}
          title={themeLabel}
          onClick={toggleTheme}
        >
          <ThemeIcon theme={theme} resolvedTheme={resolvedTheme} />
        </button>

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
        ref={mobileMenuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Menu móvel"
        aria-hidden={!isMenuOpen}
        className={`absolute top-16 right-0 left-0 border-b border-border bg-bg-deep/95 px-6 backdrop-blur-xl transition-all duration-300 md:hidden ${
          isMenuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-2 py-4" aria-label="Navegação móvel">
          <NavLink to="/" end className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/projetos"
            className={navLinkClass}
            onClick={() => setIsMenuOpen(false)}
          >
            Projetos
          </NavLink>
          <button
            type="button"
            className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-text-primary"
            aria-label={`${themeLabel}. Alterar tema`}
            onClick={toggleTheme}
          >
            <ThemeIcon theme={theme} resolvedTheme={resolvedTheme} />
            <span className="text-sm font-medium">{themeLabel}</span>
          </button>
          <a
            href={siteContent.hero.ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-3 font-semibold text-white"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
