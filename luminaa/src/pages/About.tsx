import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AboutHero } from '../components/about/AboutHero'
import { LightningVsBitcoin } from '../components/about/LightningVsBitcoin'
import { UnitsSection } from '../components/about/UnitsSection'
import { ArchitectureSection } from '../components/about/ArchitectureSection'
import { ModulesSection } from '../components/about/ModulesSection'
import { SetupSection } from '../components/about/SetupSection'
import { AboutCta } from '../components/about/AboutCta'

export function About() {
  return (
    <div className="about-page">
      <div className="auth-glow" aria-hidden="true" />

      <header className="wallet-header">
        <div className="container wallet-header-inner">
          <Link to="/" className="auth-logo">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2 L5 13.5 L10.5 13.5 L8.5 22 L19 9.5 L12.5 9.5 Z" />
              </svg>
            </span>
            Lumina
          </Link>
          <div className="wallet-user">
            <a
              href="https://github.com/CHRISLeGURU/lightning-lab"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
              aria-label="Voir le projet sur GitHub"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
            <Link to="/" className="btn btn-ghost">
              <ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} />
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </header>

      <main className="container about-main">
        <AboutHero />
        <LightningVsBitcoin />
        <UnitsSection />
        <ArchitectureSection />
        <ModulesSection />
        <SetupSection />
        <AboutCta />
      </main>
    </div>
  )
}
