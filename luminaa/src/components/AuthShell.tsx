import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="auth-page">
      <div className="auth-glow" aria-hidden="true" />
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <span className="logo-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2 L5 13.5 L10.5 13.5 L8.5 22 L19 9.5 L12.5 9.5 Z" />
            </svg>
          </span>
          Lumina
        </Link>
        <h1 className="auth-title">{title}</h1>
        <p className="auth-sub">{subtitle}</p>
        {children}
      </div>
      <Link to="/" className="auth-back">
        <ArrowLeft size={15} />
        Retour à l'accueil
      </Link>
    </div>
  )
}
