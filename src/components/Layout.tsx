import { Outlet, Link } from 'react-router-dom'

export function Layout() {
  return (
    <div className="min-h-screen bg-bg-deep text-text-primary font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-bg-deep/85 backdrop-blur-xl border-b border-border transition-all duration-300">
        <nav className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between" aria-label="Navegação principal">
          <Link to="/" className="flex items-center gap-3 font-bold text-xl text-text-primary" aria-label="Gabriel Pradyumna - Home">
            <span className="text-blue-400">GP</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-text-secondary hover:text-text-primary transition-colors font-medium">Home</Link>
            <Link to="/projetos" className="text-text-secondary hover:text-text-primary transition-colors font-medium">Projetos</Link>
          </div>

          <a
            href="https://wa.me/5511999999999?text=Olá,%20vim%20pelo%20site.%20Quero%20conversar%20sobre%20automação."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/></svg>
            WhatsApp
          </a>
        </nav>
      </header>

      <main id="main-content" className="pt-16">
        <Outlet />
      </main>

      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-sm">
          <p>© 2026 Gabriel Pradyumna. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="https://github.com/pradyumna-001" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/gabriel-pradyumna-alencar-costa-8887a6201/" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">LinkedIn</a>
            <a href="mailto:gabriel.prady1@gmail.com" className="hover:text-text-primary transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}