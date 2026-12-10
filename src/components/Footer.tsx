import { siteContent } from '../data/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-text-muted md:flex-row">
        <p>© {currentYear} Gabriel Pradyumna. Todos os direitos reservados.</p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/pradyumna-001"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text-primary"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/gabriel-pradyumna-alencar-costa-8887a6201/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text-primary"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteContent.contato.email}`}
            className="transition-colors hover:text-text-primary"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
