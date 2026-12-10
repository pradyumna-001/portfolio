import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { GrainOverlay } from './GrainOverlay'
import { CursorGlow } from './CursorGlow'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-deep text-text-primary font-sans">
      <a className="skip-link" href="#main-content">Pular para o conteúdo principal</a>
      <GrainOverlay />
      <CursorGlow />
      <Navbar />
      <main id="main-content" className="flex-1 pt-16" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}