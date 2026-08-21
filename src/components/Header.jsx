import { Link } from 'react-router-dom'
import { SITE_NAME } from '../config.js'
import ThemeToggle from './ThemeToggle.jsx'

export default function Header() {
  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-xl"
      style={{
        backgroundColor: 'rgb(var(--bg) / 0.72)',
        borderBottom: '1px solid rgb(var(--border))',
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3 focus-ring rounded-lg">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-glow"
            style={{ background: 'linear-gradient(135deg,#a78bfa,#7c3aed)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path d="M4 17l5-6 3.5 4L15 12l5 5z" fill="currentColor" />
              <circle cx="8.5" cy="8" r="2" fill="currentColor" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight">{SITE_NAME}</span>
            <span className="block text-xs text-muted">Galeri publik</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <a
            href="https://sharam.id"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-[rgb(var(--text))] sm:inline-block focus-ring"
          >
            sharam.id
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
